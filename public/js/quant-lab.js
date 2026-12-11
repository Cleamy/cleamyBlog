/* 深度分析：月度收益矩阵、长期风险指标、信号历史验证（事件研究）
 * 依赖 quant.js 的 window.QuantAPI；长历史用 API.fetchLongHist（约五年日线，只放内存）。
 * 全部在浏览器本地计算，只是历史统计，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, fmt = API.fmt, cls = API.cls, sign = API.sign;
  var RF = 0.02; /* 无风险利率假设 2% */
  var BENCH = '1.000300';
  var COOLDOWN = 5; /* 同一信号至少间隔 5 个交易日，避免一次行情里的重复触发把统计撑大 */

  function $(s, el) { return (el || document).querySelector(s); }

  var state = { id: null, done: false };

  function longBars(id) {
    if (API.fetchLongHist) {
      return API.fetchLongHist(id, 1200).then(function (b) {
        return b && b.length ? b : (API.histSnapshot(id) || []);
      }).catch(function () { return API.histSnapshot(id) || []; });
    }
    return Promise.resolve(API.histSnapshot(id) || []);
  }

  function avg(a) { return a.length ? a.reduce(function (p, q) { return p + q; }, 0) / a.length : null; }
  function stdev(a) {
    if (!a || a.length < 5) return null;
    var m = avg(a);
    return Math.sqrt(a.reduce(function (p, q) { return p + (q - m) * (q - m); }, 0) / (a.length - 1));
  }
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; });
    var mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }

  /* ————————————————— 月度收益矩阵 ————————————————— */
  function monthlyRows(bars) {
    var first = {};
    var last = {};
    bars.forEach(function (b) {
      var m = b.d.slice(0, 7);
      if (!first[m]) first[m] = b.c;
      last[m] = b.c;
    });
    var keys = Object.keys(last).sort();
    var rows = [];
    var prev = null;
    keys.forEach(function (m) {
      var base = prev != null ? prev : first[m];
      rows.push({
        m: m, y: m.slice(0, 4), mo: Number(m.slice(5, 7)),
        base: base, close: last[m],
        ret: base > 0 ? (last[m] / base - 1) * 100 : null,
      });
      prev = last[m];
    });
    return rows;
  }

  function heatCell(v) {
    if (v == null) return '<td class="q-num q-na">--</td>';
    var a = Math.min(1, Math.abs(v) / 12);
    var bg = v >= 0 ? 'rgba(192,57,43,' + (0.08 + a * 0.5).toFixed(2) + ')' : 'rgba(30,132,73,' + (0.08 + a * 0.5).toFixed(2) + ')';
    return '<td class="q-num" style="background:' + bg + '" title="' + v.toFixed(2) + '%">' + (v >= 0 ? '+' : '') + v.toFixed(1) + '</td>';
  }

  function renderMonth(box, bars) {
    if (bars.length < 30) { box.innerHTML = '<div class="q-na">历史数据不够，画不出月度收益。</div>'; return; }
    var rows = monthlyRows(bars);
    var years = {};
    var order = [];
    rows.forEach(function (r) {
      if (!years[r.y]) { years[r.y] = { y: r.y, months: [], first: r.base }; order.push(r.y); }
      years[r.y].months[r.mo - 1] = r;
      years[r.y].last = r.close;
    });
    var html = '<div class="q-table-wrap"><table class="q-table q-month"><thead><tr><th>年份</th>';
    for (var m = 1; m <= 12; m++) html += '<th>' + m + ' 月</th>';
    html += '<th>全年</th></tr></thead><tbody>';
    order.slice().reverse().forEach(function (y) {
      var yr = years[y];
      var total = yr.first > 0 ? (yr.last / yr.first - 1) * 100 : null;
      html += '<tr><td class="q-code">' + esc(y) + '</td>';
      for (var k = 0; k < 12; k++) html += heatCell(yr.months[k] ? yr.months[k].ret : null);
      html += heatCell(total) + '</tr>';
    });
    html += '</tbody></table></div>';

    var vals = rows.filter(function (r) { return r.ret != null; });
    var best = vals.reduce(function (a, r) { return !a || r.ret > a.ret ? r : a; }, null);
    var worst = vals.reduce(function (a, r) { return !a || r.ret < a.ret ? r : a; }, null);
    var ups = vals.filter(function (r) { return r.ret > 0; }).length;
    var items = [
      ['月份数', vals.length + ' 个月', ''],
      ['上涨月份', ups + ' 个（' + (vals.length ? (ups / vals.length * 100).toFixed(0) : '--') + '%）', ''],
      ['平均月收益', vals.length ? sign(avg(vals.map(function (r) { return r.ret; }))) + '%' : '--', ''],
      ['最好月份', best ? best.m + ' ' + sign(best.ret) + '%' : '--', 'q-up'],
      ['最差月份', worst ? worst.m + ' ' + sign(worst.ret) + '%' : '--', 'q-down'],
      ['覆盖区间', bars[0].d + ' 起', ''],
    ];
    html += '<div class="q-d-grid q-d-grid-6 mt-2">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>' +
      '<p class="q-note mt-2">按每月最后一个交易日的收盘价计算，颜色越深涨跌越大。' +
      '用的是公开日线的原始价格，<strong>没有做分红送配复权</strong>，除权除息日会看起来像一次下跌，' +
      '所以跨年度的数字只能当参考，<strong>不构成任何投资建议</strong>。</p>';
    box.innerHTML = html;
  }

  /* ————————————————— 长期风险指标 ————————————————— */
  function riskStats(bars, benchBars) {
    var n = bars.length;
    if (n < 60) return null;
    var c = bars.map(function (b) { return b.c; });
    var rets = [];
    for (var i = 1; i < n; i++) rets.push(c[i] / c[i - 1] - 1);
    var span = (new Date(bars[n - 1].d) - new Date(bars[0].d)) / 86400000;
    var total = c[n - 1] / c[0] - 1;
    var ann = span > 30 ? Math.pow(1 + total, 365 / span) - 1 : null;
    var sd = stdev(rets);
    var vol = sd == null ? null : sd * Math.sqrt(244);
    var down = Math.sqrt(rets.reduce(function (a, r) { return a + (r < 0 ? r * r : 0); }, 0) / rets.length) * Math.sqrt(244);
    var peak = c[0];
    var peakIdx = 0;
    var mdd = 0;
    var maxRec = 0;
    for (var j = 1; j < n; j++) {
      if (c[j] >= peak) { peak = c[j]; peakIdx = j; } else {
        var dd = c[j] / peak - 1;
        if (dd < mdd) mdd = dd;
        if (j - peakIdx > maxRec) maxRec = j - peakIdx;
      }
    }
    var sorted = rets.slice().sort(function (a, b) { return a - b; });
    var var95 = sorted[Math.floor(sorted.length * 0.05)];
    var tail = rets.filter(function (r) { return r <= var95; });
    var streak = 0;
    var cur = 0;
    rets.forEach(function (r) {
      if (r < 0) { cur++; if (cur > streak) streak = cur; } else cur = 0;
    });
    /* Beta / Alpha：按日期对齐沪深300 的日收益 */
    var beta = null;
    var alpha = null;
    var r2 = null;
    if (benchBars && benchBars.length > 60) {
      var bm = {};
      for (var k = 1; k < benchBars.length; k++) bm[benchBars[k].d] = benchBars[k].c / benchBars[k - 1].c - 1;
      var xs = [];
      var ys = [];
      for (var p = 1; p < n; p++) {
        var x = bm[bars[p].d];
        if (x == null) continue;
        xs.push(x);
        ys.push(c[p] / c[p - 1] - 1);
      }
      if (xs.length > 60) {
        var mx = avg(xs);
        var my = avg(ys);
        var sxy = 0, sxx = 0, syy = 0;
        for (var q = 0; q < xs.length; q++) {
          sxy += (xs[q] - mx) * (ys[q] - my);
          sxx += (xs[q] - mx) * (xs[q] - mx);
          syy += (ys[q] - my) * (ys[q] - my);
        }
        if (sxx > 0) {
          beta = sxy / sxx;
          alpha = (my - beta * mx) * 244 * 100;
          if (syy > 0) r2 = sxy * sxy / (sxx * syy);
        }
      }
    }
    return {
      n: n, from: bars[0].d, to: bars[n - 1].d, spanDays: Math.round(span),
      total: total * 100, ann: ann == null ? null : ann * 100,
      vol: vol == null ? null : vol * 100,
      mdd: mdd * 100, recovery: maxRec,
      sharpe: vol && vol > 0 && ann != null ? (ann - RF) / vol : null,
      sortino: down > 0 && ann != null ? (ann - RF) / down : null,
      calmar: mdd < 0 && ann != null ? ann / Math.abs(mdd) : null,
      var95: var95 * 100,
      cvar95: tail.length ? avg(tail) * 100 : null,
      win: rets.filter(function (r) { return r > 0; }).length / rets.length * 100,
      streak: streak,
      beta: beta, alpha: alpha, r2: r2,
    };
  }

  function renderRisk(box, bars, bench) {
    var r = riskStats(bars, bench);
    if (!r) { box.innerHTML = '<div class="q-na">历史数据不够，算不出长期风险指标。</div>'; return; }
    function p(v, d) { return v == null ? '--' : v.toFixed(d == null ? 2 : d); }
    var items = [
      ['区间', r.from + ' → ' + r.to, ''],
      ['累计收益', sign(r.total) + '%', cls(r.total)],
      ['年化收益', r.ann == null ? '--' : sign(r.ann) + '%', cls(r.ann)],
      ['年化波动', p(r.vol, 1) + '%', ''],
      ['最大回撤', p(r.mdd, 1) + '%', 'q-down'],
      ['最长回撤未修复', r.recovery + ' 个交易日', ''],
      ['夏普', p(r.sharpe), cls(r.sharpe)],
      ['索提诺', p(r.sortino), cls(r.sortino)],
      ['卡玛', p(r.calmar), cls(r.calmar)],
      ['日 VaR(95%)', p(r.var95) + '%', 'q-down'],
      ['日 CVaR(95%)', p(r.cvar95) + '%', 'q-down'],
      ['上涨天数占比', p(r.win, 1) + '%', ''],
      ['最长连跌', r.streak + ' 天', 'q-down'],
      ['Beta（沪深300）', p(r.beta), ''],
      ['年化 Alpha', r.alpha == null ? '--' : sign(r.alpha) + '%', cls(r.alpha)],
      ['解释度 R²', r.r2 == null ? '--' : p(r.r2), ''],
    ];
    box.innerHTML = '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>' +
      '<p class="q-note mt-2">区间取长历史里的全部交易日。VaR/CVaR 是「最差 5% 的日子平均跌多少」，' +
      'Beta 和 Alpha 按日收益对沪深300 回归得到，R² 越高说明它越像大盘。' +
      '这些都是事后统计，<strong>未来不一定重复，不构成任何投资建议</strong>。</p>';
  }

  /* ————————————————— 价格位置（近五年区间） ————————————————— */
  function renderPosition(box, bars) {
    if (!bars || bars.length < 60) { box.innerHTML = '<div class="q-na">历史数据不够，算不出价格位置。</div>'; return; }
    var c = bars.map(function (b) { return b.c; });
    var last = c[c.length - 1];
    var hi = Math.max.apply(null, c);
    var lo = Math.min.apply(null, c);
    var hiD = bars[c.indexOf(hi)].d;
    var loD = bars[c.indexOf(lo)].d;
    var pos = hi > lo ? (last - lo) / (hi - lo) * 100 : 50;
    var fromHi = (last / hi - 1) * 100;
    var fromLo = (last / lo - 1) * 100;
    var items = [
      ['最新收盘', fmt(last, 3), ''],
      ['区间最高', fmt(hi, 3) + '（' + hiD + '）', ''],
      ['区间最低', fmt(lo, 3) + '（' + loD + '）', ''],
      ['在区间里的位置', pos.toFixed(1) + '%', ''],
      ['距最高', sign(fromHi) + '%', cls(fromHi)],
      ['距最低', '+' + fromLo.toFixed(1) + '%', 'q-up'],
    ];
    box.innerHTML = '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>' +
      '<div class="q-posbar mt-2"><i style="left:' + pos.toFixed(1) + '%"></i></div>' +
      '<div class="q-posbar-ax"><span>最低 ' + fmt(lo, 2) + '</span><span>最高 ' + fmt(hi, 2) + '</span></div>' +
      '<p class="q-note mt-2">位置 =（现价 − 区间最低）÷（区间最高 − 区间最低）。' +
      '接近 100% 说明它在近五年的高位，接近 0% 说明在低位——<strong>位置高低本身不是买卖理由</strong>，' +
      '强势股可以长期趴在高位，弱势股也可以一直创新低。区间用的是未复权收盘价，' +
      '<strong>不构成任何投资建议</strong>。</p>';
  }

  /* ————————————————— 信号历史验证（事件研究） ————————————————— */
  function indicators(bars) {
    var n = bars.length;
    var c = bars.map(function (b) { return b.c; });
    function ma(win) {
      var out = [];
      var s = 0;
      for (var i = 0; i < n; i++) {
        s += c[i];
        if (i >= win) s -= c[i - win];
        out.push(i >= win - 1 ? s / win : null);
      }
      return out;
    }
    function rsi(i, p) {
      if (i < p) return null;
      var g = 0;
      var l = 0;
      for (var j = i - p + 1; j <= i; j++) {
        var d = c[j] - c[j - 1];
        if (d >= 0) g += d; else l -= d;
      }
      if (l === 0) return 100;
      return 100 - 100 / (1 + (g / p) / (l / p));
    }
    var ma5 = ma(5);
    var ma20 = ma(20);
    var ma60 = ma(60);
    var rs = [];
    var hi = [];
    var lo = [];
    for (var i = 0; i < n; i++) {
      rs.push(rsi(i, 14));
      if (i >= 20) {
        var mh = -Infinity;
        var ml = Infinity;
        for (var k = i - 20; k < i; k++) {
          if (c[k] > mh) mh = c[k];
          if (c[k] < ml) ml = c[k];
        }
        hi.push(mh);
        lo.push(ml);
      } else { hi.push(null); lo.push(null); }
    }
    return { c: c, ma5: ma5, ma20: ma20, ma60: ma60, rsi: rs, hi: hi, lo: lo };
  }

  function signalDefs() {
    return [
      ['MA5 上穿 MA20', function (d, i) {
        return i > 0 && d.ma5[i] != null && d.ma20[i] != null && d.ma5[i - 1] != null && d.ma20[i - 1] != null &&
          d.ma5[i - 1] <= d.ma20[i - 1] && d.ma5[i] > d.ma20[i];
      }],
      ['MA5 下穿 MA20', function (d, i) {
        return i > 0 && d.ma5[i] != null && d.ma20[i] != null && d.ma5[i - 1] != null && d.ma20[i - 1] != null &&
          d.ma5[i - 1] >= d.ma20[i - 1] && d.ma5[i] < d.ma20[i];
      }],
      ['收盘站上 MA60', function (d, i) {
        return i > 0 && d.ma60[i] != null && d.ma60[i - 1] != null && d.c[i - 1] < d.ma60[i - 1] && d.c[i] >= d.ma60[i];
      }],
      ['收盘跌破 MA60', function (d, i) {
        return i > 0 && d.ma60[i] != null && d.ma60[i - 1] != null && d.c[i - 1] >= d.ma60[i - 1] && d.c[i] < d.ma60[i];
      }],
      ['创 20 日新高', function (d, i) { return d.hi[i] != null && d.c[i] > d.hi[i]; }],
      ['创 20 日新低', function (d, i) { return d.lo[i] != null && d.c[i] < d.lo[i]; }],
      ['RSI 跌破 30（超卖）', function (d, i) {
        return i > 0 && d.rsi[i] != null && d.rsi[i - 1] != null && d.rsi[i - 1] >= 30 && d.rsi[i] < 30;
      }],
      ['RSI 突破 70（超买）', function (d, i) {
        return i > 0 && d.rsi[i] != null && d.rsi[i - 1] != null && d.rsi[i - 1] <= 70 && d.rsi[i] > 70;
      }],
    ];
  }

  var HORIZONS = [5, 10, 20, 60];

  function eventStudy(bars) {
    var n = bars.length;
    if (n < 120) return null;
    var d = indicators(bars);
    var c = d.c;
    function fwd(i, h) { return i + h < n ? (c[i + h] / c[i] - 1) * 100 : null; }

    /* 基准：随便挑一天买入，之后 h 日的平均涨跌 */
    var base = {};
    HORIZONS.forEach(function (h) {
      var arr = [];
      for (var i = 0; i < n; i++) {
        var v = fwd(i, h);
        if (v != null) arr.push(v);
      }
      base[h] = { n: arr.length, mean: avg(arr), med: median(arr), win: arr.filter(function (x) { return x > 0; }).length / arr.length * 100 };
    });

    var rows = signalDefs().map(function (def) {
      var idx = [];
      var last = -999;
      for (var i = 60; i < n; i++) {
        if (!def[1](d, i)) continue;
        if (i - last < COOLDOWN) continue;
        last = i;
        idx.push(i);
      }
      var hs = {};
      HORIZONS.forEach(function (h) {
        var arr = idx.map(function (i) { return fwd(i, h); }).filter(function (v) { return v != null; });
        hs[h] = {
          n: arr.length,
          mean: arr.length ? avg(arr) : null,
          med: arr.length ? median(arr) : null,
          win: arr.length ? arr.filter(function (x) { return x > 0; }).length / arr.length * 100 : null,
        };
      });
      var li = idx.length ? idx[idx.length - 1] : -1;
      return {
        name: def[0], count: idx.length, hs: hs,
        lastDate: li >= 0 ? bars[li].d : '',
        lastToNow: li >= 0 ? (c[n - 1] / c[li] - 1) * 100 : null,
        exc20: hs[20].mean != null && base[20].mean != null ? hs[20].mean - base[20].mean : null,
      };
    });
    return { rows: rows, base: base, n: n };
  }

  function renderEvent(box, bars) {
    var st = eventStudy(bars);
    if (!st) { box.innerHTML = '<div class="q-na">历史数据不够（至少要半年），做不了信号验证。</div>'; return; }
    function cell(o, hide) {
      var extra = hide ? ' q-hide-sm' : '';
      if (!o || o.n < 3) return '<td class="q-num q-na' + extra + '">样本少</td>';
      return '<td class="q-num ' + cls(o.mean) + extra + '">' + sign(o.mean) + '%<i class="q-ev-w">' + o.win.toFixed(0) + '%</i></td>';
    }
    var html = '<div class="q-table-wrap"><table class="q-table q-ev"><thead><tr>' +
      '<th>信号</th><th>次数</th><th>5 日后</th><th class="q-hide-sm">10 日后</th><th>20 日后</th>' +
      '<th class="q-hide-sm">60 日后</th><th>20 日超额</th><th class="q-hide-sm">最近一次</th>' +
      '</tr></thead><tbody>';
    st.rows.forEach(function (r) {
      html += '<tr><td>' + esc(r.name) + '</td>' +
        '<td class="q-num">' + r.count + '</td>' +
        cell(r.hs[5]) + cell(r.hs[10], true) + cell(r.hs[20]) + cell(r.hs[60], true) +
        '<td class="q-num ' + cls(r.exc20) + '">' + (r.exc20 == null ? '--' : sign(r.exc20) + ' 个点') + '</td>' +
        '<td class="q-num q-hide-sm">' + (r.lastDate ? esc(r.lastDate.slice(5)) + ' 起 ' + sign(r.lastToNow) + '%' : '--') + '</td></tr>';
    });
    html += '<tr class="q-ev-base"><td>基准：任意一天买入</td><td class="q-num">' + st.base[20].n + '</td>' +
      cell(st.base[5]) + cell(st.base[10], true) + cell(st.base[20]) + cell(st.base[60], true) +
      '<td class="q-num">--</td><td class="q-num q-hide-sm">--</td></tr>';
    html += '</tbody></table></div>' +
      '<p class="q-note mt-2">每格上排是信号出现后 N 个交易日的<strong>平均涨跌</strong>，下排小字是<strong>上涨比例</strong>。' +
      '「20 日超额」是减去基准（随便哪天买入都一样）的平均收益，正数说明历史上这个信号之后比平时强。' +
      '同一信号至少间隔 ' + COOLDOWN + ' 个交易日才重复计数，避免一次行情里连着触发把统计撑大；' +
      '样本少的格子直接标「样本少」。<strong>历史统计不代表未来，不构成任何投资建议</strong>。</p>';
    box.innerHTML = html;
  }

  /* ————————————————— 启动 ————————————————— */
  function render() {
    var id = API.detailIdOf ? API.detailIdOf() : null;
    var mBox = $('[data-q-d-month]');
    var rBox = $('[data-q-d-risk]');
    var eBox = $('[data-q-d-event]');
    var pBox = $('[data-q-d-pos]');
    if (!id || !mBox || !rBox || !eBox || !pBox) return;
    if (state.id === id && state.done) return;
    state.id = id;
    state.done = false;
    mBox.innerHTML = rBox.innerHTML = eBox.innerHTML = pBox.innerHTML = '<div class="q-na">正在加载长历史（约五年）…</div>';
    Promise.all([longBars(id), longBars(BENCH)]).then(function (res) {
      if ((API.detailIdOf ? API.detailIdOf() : null) !== id) return;
      state.done = true;
      renderPosition(pBox, res[0]);
      renderMonth(mBox, res[0]);
      renderRisk(rBox, res[0], res[1]);
      renderEvent(eBox, res[0]);
    });
  }

  function boot() {
    if (!$('[data-q-d-month]') || !$('[data-q-d-pos]')) return;
    var modal = $('[data-q-detail-modal]');
    if (modal && window.MutationObserver) {
      new MutationObserver(function () { if (!modal.hidden) render(); })
        .observe(modal, { attributes: true, attributeFilter: ['hidden'] });
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
