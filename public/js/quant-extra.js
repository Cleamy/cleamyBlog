/* 量化增强：今日分时、日涨幅、技术信号、评分拆解、自选组合分析、风险预警、基金今日重仓估算
 * 依赖 quant.js 的 window.QuantAPI 与 quant-recs.js 的 window.QuantEnhance。
 * 全部在浏览器本地计算，仅做统计展示，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var ENH = window.QuantEnhance || {};
  var esc = API.esc, fmt = API.fmt, pct = API.pct, cls = API.cls, sign = API.sign;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }

  /* ————————————————— 今日分时 ————————————————— */
  var minuteCache = {};
  function fetchMinute(id) {
    var code = API.txCode(id);
    if (!code) return Promise.resolve(null);
    if (minuteCache[code] && Date.now() - minuteCache[code].t < 60000) return Promise.resolve(minuteCache[code]);
    return fetch('https://web.ifzq.gtimg.cn/appstock/app/minute/query?code=' + code)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        var node = res && res.data && res.data[code];
        if (!node || !node.data || !node.data.data || !node.data.data.length) return null;
        var rows = node.data.data.map(function (line) {
          var f = String(line).split(' ');
          return { t: f[0], v: Number(f[1]), vol: Number(f[2]), amt: Number(f[3]) };
        }).filter(function (x) { return isFinite(x.v) && x.v > 0; });
        var qt = (node.qt && node.qt[code]) || [];
        var prev = Number(qt[4]);
        var last = Number(qt[3]);
        if (!rows.length) {
          /* 美股/港股有时只给一个收盘快照，用现价补一个点，至少能显示今日涨跌 */
          if (!isFinite(last) || last <= 0) return null;
          var tm = String(qt[30] || '').slice(-6, -2) || '0000';
          rows = [{ t: tm, v: last, vol: 0, amt: 0 }];
        }
        var out = {
          t: Date.now(),
          code: code,
          date: node.data.date || '',
          rows: rows,
          prev: isFinite(prev) && prev > 0 ? prev : rows[0].v,
          last: isFinite(last) && last > 0 ? last : rows[rows.length - 1].v,
          name: qt[1] || API.nameOf(id),
        };
        minuteCache[code] = out;
        return out;
      })
      .catch(function () { return null; });
  }

  function minuteChart(m, w, h, mini) {
    if (!m) return '<div class="q-na">这只标的暂时没有分时数据（停牌、未开盘或接口不可用）。</div>';
    if (m.rows.length < 2) return '<div class="q-na">这只标的今天只有一个成交快照（美股休市或刚开盘），画不出分时曲线，下面是今日涨跌。</div>';    var rows = m.rows;
    var padL = 8, padR = 52, padT = 10, padB = mini ? 6 : 20;
    var iw = w - padL - padR, ih = h - padT - padB;
    var vals = rows.map(function (r) { return r.v; });
    /* 均价线：成交额/成交量在不同市场的单位不一样（A股成交量是「手」），
       先用第一根分钟线把单位归一化，避免均价线跑到价格区间外面去 */
    var avg = [];
    var k = 1;
    if (rows[0].vol > 0 && rows[0].v > 0) k = (rows[0].amt / rows[0].vol) / rows[0].v;
    if (!isFinite(k) || k <= 0) k = 1;
    rows.forEach(function (r) {
      avg.push(r.vol > 0 && isFinite(r.amt / r.vol) ? r.amt / r.vol / k : r.v);
    });
    var all = vals.concat(avg).concat([m.prev]);
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    var pad = (max - min) * 0.08 || 0.01;
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i) { return padL + (i / (rows.length - 1)) * iw; }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var grid = '';
    if (!mini) {
      for (var g = 0; g <= 3; g++) {
        var gv = min + span * g / 3;
        grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>' +
          '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + gv.toFixed(2) + '</text>';
      }
    }
    var prevY = Y(m.prev);
    var up = m.last >= m.prev;
    var color = up ? '#c0392b' : '#1e8449';
    var pts = rows.map(function (r, i) { return X(i).toFixed(1) + ',' + Y(r.v).toFixed(1); }).join(' ');
    var apts = avg.map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ');
    var ticks = mini ? '' : [0, Math.floor(rows.length / 2), rows.length - 1].map(function (i) {
      var t = rows[i].t;
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 4) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === rows.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') +
        '>' + esc(t.slice(0, 2) + ':' + t.slice(2)) + '</text>';
    }).join('');
    var tipAttr = '';
    if (!mini && API.chartAttr) {
      var label = function (t) { return t.slice(0, 2) + ':' + t.slice(2); };
      tipAttr = API.chartAttr([
        {
          name: '价格', color: color, dec: 2,
          pts: rows.map(function (r, i) {
            var chg = (r.v / m.prev - 1) * 100;
            return [Number(X(i).toFixed(1)), Number(Y(r.v).toFixed(1)), label(r.t), Number(r.v.toFixed(3)),
              '较昨收 ' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%　累计成交额 ' + API.amount(r.amt)];
          }),
        },
        {
          name: '均价', color: '#e67e22', dec: 2,
          pts: avg.map(function (v, i) { return [Number(X(i).toFixed(1)), Number(Y(v).toFixed(1)), label(rows[i].t), Number(v.toFixed(3)), '']; }),
        },
      ], w, h);
    }
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="今日分时"' + tipAttr + '>' + grid +
      '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + prevY.toFixed(1) + '" y2="' + prevY.toFixed(1) + '" stroke="currentColor" opacity="0.35" stroke-dasharray="3 3"/>' +
      '<polyline fill="none" stroke="' + color + '" stroke-width="1.6" points="' + pts + '"/>' +
      (mini ? '' : '<polyline fill="none" stroke="#e67e22" stroke-width="1" opacity="0.8" points="' + apts + '"/>') +
      ticks + '</svg>';
  }

  function minuteStats(m, tag) {
    if (!m) return '';
    var t = tag || '今日';
    var hi = Math.max.apply(null, m.rows.map(function (r) { return r.v; }));
    var lo = Math.min.apply(null, m.rows.map(function (r) { return r.v; }));
    var chg = (m.last / m.prev - 1) * 100;
    var amp = (hi - lo) / m.prev * 100;
    var lastRow = m.rows[m.rows.length - 1];
    var items = [
      [t + '涨跌', sign(chg) + '%', cls(chg)],
      ['前收 / 收盘', fmt(m.prev) + ' / ' + fmt(m.last), ''],
      [t + '最高', fmt(hi), ''],
      [t + '最低', fmt(lo), ''],
      ['振幅', amp.toFixed(2) + '%', ''],
      ['成交额', API.amount(lastRow.amt), ''],
      ['分时点数', m.rows.length + ' 个', ''],
    ];
    return '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>';
  }

  /* ————————————————— 多日分时（腾讯 day/query，A 股 / 港股 / 指数能回看前几个交易日） ————————————————— */
  var dayCache = {};
  function dayLabel(date) {
    var s = String(date || '');
    return s.length === 8 ? s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6) : s;
  }
  function fetchDays(id) {
    var code = API.txCode(id);
    if (!code) return Promise.resolve(null);
    if (dayCache[code] && Date.now() - dayCache[code].t < 60000) return Promise.resolve(dayCache[code]);
    return fetch('https://web.ifzq.gtimg.cn/appstock/app/day/query?code=' + code)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        var node = res && res.data && res.data[code];
        if (!node || !node.data || !node.data.length) return null;
        var qt = (node.qt && node.qt[code]) || [];
        var days = node.data.map(function (d) {
          var rows = (d.data || []).map(function (line) {
            var f = String(line).split(' ');
            return { t: f[0], v: Number(f[1]), vol: Number(f[2]), amt: Number(f[3]) };
          }).filter(function (x) { return isFinite(x.v) && x.v > 0; });
          return { date: d.date, rows: rows };
        }).filter(function (d) { return d.rows.length > 0; });
        if (!days.length) return null;
        /* 接口按日期倒序给：days[0] 是最新一天。昨收优先用行情里的昨收价，
           其余几天用「下一天（更早那天）的最后一笔」当收盘价 */
        var qtPrev = Number(qt[4]);
        days.forEach(function (d, i) {
          var older = days[i + 1];
          d.prev = i === 0 && isFinite(qtPrev) && qtPrev > 0
            ? qtPrev
            : (older ? older.rows[older.rows.length - 1].v : d.rows[0].v);
          d.last = d.rows[d.rows.length - 1].v;
        });
        var out = { t: Date.now(), code: code, days: days, name: qt[1] || API.nameOf(id) };
        dayCache[code] = out;
        return out;
      })
      .catch(function () { return null; });
  }

  var intraState = { id: null, day: 0, days: null, done: false };
  function paintIntra(box) {
    var d = intraState.days;
    if (!d) return;
    var i = Math.max(0, Math.min(d.days.length - 1, intraState.day));
    var day = d.days[i];
    var m = { rows: day.rows, prev: day.prev, last: day.last, name: d.name };
    var chips = d.days.map(function (x, k) {
      return '<button type="button" class="tool-chip' + (k === i ? ' active' : '') + '" data-q-intra-day="' + k + '">' +
        (k === 0 ? '最新 ' : '') + esc(dayLabel(x.date).slice(5)) + '</button>';
    }).join('');
    box.innerHTML = '<div class="tool-chips q-chips mb-2" role="group" aria-label="选择交易日">' + chips + '</div>' +
      '<div class="q-intra">' + minuteChart(m, 640, 220) +
      '<p class="q-note">红线是价格，橙线是当日成交均价，虚线是前收；纵轴是价格。' +
      '上面可以切到前几个交易日，看这一天的分时是怎么走的。</p>' +
      minuteStats(m, i === 0 ? '今日' : '当日') + '</div>';
  }

  function renderDetailIntraday() {
    var box = $('[data-q-d-intraday]');
    var id = API.detailIdOf ? API.detailIdOf() : null;
    if (!box || !id) return;
    if (intraState.id === id && intraState.done) return;
    intraState.id = id;
    intraState.day = 0;
    intraState.done = false;
    intraState.days = null;
    box.innerHTML = '<div class="q-na">正在加载分时…</div>';
    var cur = function () { return (API.detailIdOf ? API.detailIdOf() : null) === id; };
    fetchDays(id).then(function (d) {
      if (!cur()) return;
      if (d && d.days.length) {
        intraState.days = d;
        intraState.done = true;
        paintIntra(box);
        return null;
      }
      /* 美股没有 day/query，退回单日分时 */
      return fetchMinute(id).then(function (m) {
        if (!cur()) return;
        intraState.done = true;
        box.innerHTML = m
          ? '<div class="q-intra">' + minuteChart(m, 640, 220) +
            '<p class="q-note">红线是价格，橙线是当日成交均价，虚线是昨收；纵轴是价格。美股暂时只能看当天的分时。</p>' +
            minuteStats(m, '今日') + '</div>'
          : '<div class="q-na">这只标的暂时没有分时数据（停牌、未开盘或接口不可用）。</div>';
      });
    });
  }

  /* 指数卡片上的迷你分时 */
  function renderIndexSparks() {
    var box = $('[data-q-indices]');
    if (!box) return;
    $$('.q-idx', box).forEach(function (card) {
      var id = card.getAttribute('data-q-detail');
      if (!id || card.querySelector('.q-idx-spark')) return;
      var holder = document.createElement('div');
      holder.className = 'q-idx-spark';
      holder.innerHTML = '<div class="q-na">…</div>';
      card.appendChild(holder);
      fetchMinute(id).then(function (m) {
        holder.innerHTML = m ? minuteChart(m, 160, 46, true) : '';
      });
    });
  }

  /* ————————————————— 技术信号 ————————————————— */
  function signalsOf(m) {
    if (!m) return [];
    var out = [];
    function add(name, state, text) { out.push({ name: name, state: state, text: text }); }
    if (m.ma5 != null && m.ma20 != null && m.ma60 != null) {
      if (m.last > m.ma5 && m.ma5 > m.ma20 && m.ma20 > m.ma60) add('均线', 1, '多头排列');
      else if (m.last < m.ma5 && m.ma5 < m.ma20 && m.ma20 < m.ma60) add('均线', -1, '空头排列');
      else add('均线', 0, m.last >= m.ma20 ? '站上 MA20' : '跌破 MA20');
    }
    if (m.macdHist != null) {
      add('MACD', m.macdHist > 0 ? 1 : -1, m.macdHist > 0 ? '红柱放大' : '绿柱放大');
    }
    if (m.kdjJ != null) {
      add('KDJ', m.kdjJ > 80 ? -1 : m.kdjJ < 20 ? 1 : 0, m.kdjJ > 80 ? 'J 值超买' : m.kdjJ < 20 ? 'J 值超卖' : 'J 值 ' + m.kdjJ.toFixed(0));
    }
    if (m.rsi14 != null) {
      add('RSI', m.rsi14 > 75 ? -1 : m.rsi14 < 25 ? 1 : 0, m.rsi14 > 75 ? '超买 ' + m.rsi14.toFixed(0) : m.rsi14 < 25 ? '超卖 ' + m.rsi14.toFixed(0) : m.rsi14.toFixed(0));
    }
    if (m.bollPb != null) {
      add('BOLL', m.bollPb > 0.95 ? -1 : m.bollPb < 0.05 ? 1 : 0, m.bollPb > 0.95 ? '触及上轨' : m.bollPb < 0.05 ? '触及下轨' : '位置 ' + (m.bollPb * 100).toFixed(0) + '%');
    }
    if (m.vr != null) {
      add('量能', m.vr > 1.8 ? 1 : m.vr < 0.6 ? -1 : 0, m.vr > 1.8 ? '放量 ' + m.vr.toFixed(2) : m.vr < 0.6 ? '缩量 ' + m.vr.toFixed(2) : '量比 ' + m.vr.toFixed(2));
    }
    return out;
  }

  function signalScore(list) {
    var s = 0;
    list.forEach(function (x) { s += x.state; });
    return s;
  }
  function signalText(s, n) {
    if (!n) return '数据不足';
    if (s >= 4) return '多数指标偏多';
    if (s >= 2) return '偏多';
    if (s <= -4) return '多数指标偏空';
    if (s <= -2) return '偏空';
    return '多空分歧';
  }

  function renderDetailSignals() {
    var box = $('[data-q-d-signals]');
    var id = API.detailIdOf ? API.detailIdOf() : null;
    if (!box || !id) return;
    var m = API.metricOf(id);
    var list = signalsOf(m);
    var s = signalScore(list);
    box.innerHTML = list.length
      ? '<div class="q-sig-sum">' + esc(signalText(s, list.length)) + '<i>（' + (s > 0 ? '+' : '') + s + '）</i></div>' +
        '<div class="q-sigs">' + list.map(function (x) {
          return '<span class="q-sig ' + (x.state > 0 ? 'is-up' : x.state < 0 ? 'is-dn' : 'is-mid') + '"><b>' + esc(x.name) + '</b>' + esc(x.text) + '</span>';
        }).join('') + '</div>'
      : '<div class="q-na">历史数据不够，算不出技术信号。</div>';
  }

  function renderDetailFactors() {
    var box = $('[data-q-d-factors]');
    var id = API.detailIdOf ? API.detailIdOf() : null;
    if (!box || !id) return;
    var f = API.scoreFactors ? API.scoreFactors(API.metricOf(id)) : null;
    if (!f) { box.innerHTML = '<div class="q-na">历史数据不够，算不出评分拆解。</div>'; return; }
    box.innerHTML = '<ul class="q-fac">' + f.map(function (x) {
      var part = x.w * x.v * 100;
      return '<li><span class="q-fac-nm">' + esc(x.name) + '<i>' + esc(x.raw) + '</i></span>' +
        '<span class="q-corr-bar"><i class="' + (x.v >= 0.5 ? 'q-up' : 'q-down') + '" style="width:' + (x.v * 100).toFixed(0) + '%"></i></span>' +
        '<span class="q-corr-val">' + part.toFixed(1) + '</span>' +
        '<span class="q-corr-tag">权重 ' + (x.w * 100).toFixed(0) + '%</span></li>';
    }).join('') + '</ul>' +
      '<p class="q-note">七项加权后就是上面的评分；条越长说明这一项贡献越大。</p>';
  }

  /* ————————————————— 每日涨跌（历史涨幅明细） ————————————————— */
  var dailyState = { id: null, n: 20, sig: '' };
  function renderDetailDaily() {
    var box = $('[data-q-d-daily]');
    var id = API.detailIdOf ? API.detailIdOf() : null;
    if (!box || !id) return;
    var bars = API.histSnapshot(id) || [];
    if (bars.length < 3) { box.innerHTML = '<div class="q-na">正在加载日线数据…</div>'; return; }
    if (dailyState.id !== id) { dailyState.id = id; dailyState.n = 20; }
    var sig = id + '|' + dailyState.n + '|' + bars.length + '|' + bars[bars.length - 1].d;
    if (dailyState.sig === sig) return;
    dailyState.sig = sig;

    var rows = [];
    for (var i = bars.length - 1; i >= 1; i--) {
      var b = bars[i];
      var p = bars[i - 1];
      var chg = (b.c / p.c - 1) * 100;
      rows.push({
        d: b.d, c: b.c, chg: chg, diff: b.c - p.c,
        amp: (b.h - b.l) / p.c * 100, v: b.v,
      });
    }
    var win = rows.slice(0, Math.min(dailyState.n, rows.length));
    var up = win.filter(function (r) { return r.chg > 0; }).length;
    var dn = win.filter(function (r) { return r.chg < 0; }).length;
    var best = win.reduce(function (a, r) { return !a || r.chg > a.chg ? r : a; }, null);
    var worst = win.reduce(function (a, r) { return !a || r.chg < a.chg ? r : a; }, null);
    var streak = 0;
    var dir = 0;
    for (var k = 0; k < win.length; k++) {
      var s = win[k].chg > 0 ? 1 : win[k].chg < 0 ? -1 : 0;
      if (!s) break;
      if (!dir) dir = s;
      if (s !== dir) break;
      streak++;
    }
    var first = bars[bars.length - 1 - win.length];
    var cum = first ? (bars[bars.length - 1].c / first.c - 1) * 100 : null;
    var items = [
      ['近 ' + win.length + ' 日累计', cum == null ? '--' : sign(cum) + '%', cls(cum)],
      ['上涨 / 下跌', up + ' 天 / ' + dn + ' 天', ''],
      ['最大单日涨幅', best ? sign(best.chg) + '%（' + best.d.slice(5) + '）' : '--', 'q-up'],
      ['最大单日跌幅', worst ? sign(worst.chg) + '%（' + worst.d.slice(5) + '）' : '--', 'q-down'],
      ['当前连涨 / 连跌', streak ? (dir > 0 ? '连涨 ' : '连跌 ') + streak + ' 天' : '持平', dir > 0 ? 'q-up' : dir < 0 ? 'q-down' : ''],
      ['平均日涨跌', win.length ? sign(win.reduce(function (a, r) { return a + r.chg; }, 0) / win.length) + '%' : '--', ''],
    ];
    box.innerHTML = '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>' +
      '<div class="q-table-wrap mt-3"><table class="q-table"><thead><tr>' +
      '<th>日期</th><th>收盘</th><th>涨跌额</th><th>涨跌幅</th><th>振幅</th><th>成交量</th>' +
      '</tr></thead><tbody>' +
      win.map(function (r) {
        return '<tr><td class="q-code">' + esc(r.d) + '</td>' +
          '<td class="q-num">' + fmt(r.c, 3) + '</td>' +
          '<td class="q-num ' + cls(r.chg) + '">' + (r.diff >= 0 ? '+' : '') + r.diff.toFixed(3) + '</td>' +
          '<td class="q-num ' + cls(r.chg) + '">' + sign(r.chg) + '%</td>' +
          '<td class="q-num">' + r.amp.toFixed(2) + '%</td>' +
          '<td class="q-num">' + API.amount(r.v) + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<div class="q-controls mt-2">' +
      '<button type="button" class="tool-btn" data-q-daily-more>' + (dailyState.n >= 60 ? '只看近 20 日' : '看近 60 日') + '</button>' +
      '<span class="q-note">每天涨跌按前一个交易日收盘价计算，成交量按公开日线口径，' +
      '<strong>历史表现不代表未来，不构成任何投资建议</strong>。</span></div>';
  }

  /* ————————————————— 自选组合分析 ————————————————— */
  function portfolio() {
    var ids = API.watchSnapshot().filter(function (id) { return (API.histSnapshot(id) || []).length > 30; });
    if (!ids.length) return null;
    var series = ids.map(function (id) { return { id: id, name: API.nameOf(id), bars: API.histSnapshot(id) }; });
    /* 等权组合：每天按各成分日收益均值连乘 */
    var dates = {};
    series.forEach(function (s) { s.bars.forEach(function (b) { dates[b.d] = 1; }); });
    var keys = Object.keys(dates).sort();
    var maps = series.map(function (s) {
      var m = {};
      s.bars.forEach(function (b) { m[b.d] = b.c; });
      return m;
    });
    var bars = [];
    var level = 100;
    var prev = null;
    keys.forEach(function (d) {
      if (prev) {
        var rs = [];
        maps.forEach(function (m) { if (m[d] > 0 && m[prev] > 0) rs.push(m[d] / m[prev] - 1); });
        if (rs.length) level *= 1 + rs.reduce(function (a, b) { return a + b; }, 0) / rs.length;
      }
      bars.push({ d: d, o: level, h: level, l: level, c: level, v: 0 });
      prev = d;
    });
    var m = API.computeMetrics(bars.length > 130 ? bars.slice(-130) : bars);
    /* 相关性：平均两两相关越高，分散效果越差 */
    var rets = series.map(function (s) { return API.retSeriesOf(s.bars); });
    var pairs = [];
    var sum = 0;
    var cnt = 0;
    for (var i = 0; i < series.length; i++) {
      for (var j = i + 1; j < series.length; j++) {
        var v = API.corrAligned(rets[i], rets[j]);
        if (v != null) { pairs.push({ a: series[i].name, b: series[j].name, v: v }); sum += v; cnt++; }
      }
    }
    pairs.sort(function (x, y) { return y.v - x.v; });
    /* 今日组合涨跌：按现价涨跌等权 */
    var chgs = series.map(function (s) { var q = API.quoteOf(s.id); return q ? Number(q.f3) : null; }).filter(function (v) { return v != null; });
    var today = chgs.length ? chgs.reduce(function (a, b) { return a + b; }, 0) / chgs.length : null;
    /* 贡献：近 20 日个股收益 */
    var contrib = series.map(function (s) {
      var mm = API.computeMetrics(s.bars.length > 130 ? s.bars.slice(-130) : s.bars);
      return { name: s.name, ret: mm ? mm.ret20 : null };
    }).filter(function (x) { return x.ret != null; }).sort(function (a, b) { return b.ret - a.ret; });
    return {
      ids: ids, bars: bars, metrics: m, today: today,
      avgCorr: cnt ? sum / cnt : null,
      topPair: pairs[0] || null, lowPair: pairs[pairs.length - 1] || null,
      best: contrib[0] || null, worst: contrib[contrib.length - 1] || null,
      count: series.length,
    };
  }

  function portChart(bars, benchBars, w, h) {
    var padL = 8, padR = 52, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    function norm(b) {
      if (!b || b.length < 2) return null;
      var base = b[0].c;
      return b.map(function (x) { return x.c / base * 100; });
    }
    var a = norm(bars);
    var c = norm(benchBars);
    var all = a.concat(c || []);
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    var pad = (max - min) * 0.08 || 1;
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i, n) { return padL + (i / (n - 1)) * iw; }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var gv = min + span * g / 3;
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + gv.toFixed(0) + '</text>';
    }
    function line(arr, color) {
      if (!arr) return '';
      return '<polyline fill="none" stroke="' + color + '" stroke-width="1.8" points="' +
        arr.map(function (v, i) { return X(i, arr.length).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ') + '"/>';
    }
    var ticks = [0, Math.floor(bars.length / 2), bars.length - 1].map(function (i) {
      return '<text x="' + X(i, bars.length).toFixed(1) + '" y="' + (h - 5) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === bars.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') + '>' + esc(bars[i].d) + '</text>';
    }).join('');
    var tipSeries = [];
    if (a) {
      tipSeries.push({
        name: '自选组合', color: '#c0392b', dec: 2,
        pts: a.map(function (v, i) {
          return [Number(X(i, a.length).toFixed(1)), Number(Y(v).toFixed(1)), bars[i].d, Number(v.toFixed(2)),
            '相对起点 ' + (v - 100 >= 0 ? '+' : '') + (v - 100).toFixed(2) + '%'];
        }),
      });
    }
    if (c) {
      tipSeries.push({
        name: '沪深300', color: '#2980b9', dec: 2,
        pts: c.map(function (v, i) {
          return [Number(X(i, c.length).toFixed(1)), Number(Y(v).toFixed(1)), benchBars[i].d, Number(v.toFixed(2)),
            '相对起点 ' + (v - 100 >= 0 ? '+' : '') + (v - 100).toFixed(2) + '%'];
        }),
      });
    }
    return '<div class="q-cmp-legend"><span><i style="background:#c0392b"></i>自选等权组合</span>' +
      (c ? '<span><i style="background:#2980b9"></i>沪深300</span>' : '') + '</div>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="自选组合走势"' +
      (API.chartAttr ? API.chartAttr(tipSeries, w, h) : '') + '>' + grid +
      line(a, '#c0392b') + line(c, '#2980b9') + ticks + '</svg>';
  }

  function renderPortfolio() {
    var box = $('[data-q-port]');
    if (!box) return;
    var p = portfolio();
    if (!p) {
      box.innerHTML = '<div class="q-na">自选股里还没有足够的历史数据，先在上面加两只以上再看组合分析。</div>';
      return;
    }
    var m = p.metrics;
    var benchId = '1.000300';
    API.fetchHist(benchId).then(function (bb) {
      var bench = (bb || []).slice(-250);
      var port = p.bars.slice(-250);
      var items = [
        ['成分', p.count + ' 只（等权）', ''],
        ['今日组合', p.today == null ? '--' : sign(p.today) + '%', cls(p.today)],
        ['近 5 日', pct(m && m.ret5), cls(m && m.ret5)],
        ['近 20 日', pct(m && m.ret20), cls(m && m.ret20)],
        ['近 60 日', pct(m && m.ret60), cls(m && m.ret60)],
        ['年化收益', pct(m && m.annRet), cls(m && m.annRet)],
        ['年化波动', m && m.vol20 != null ? m.vol20.toFixed(1) + '%' : '--', ''],
        ['最大回撤', m && m.mdd != null ? m.mdd.toFixed(1) + '%' : '--', 'q-down'],
        ['夏普', m && m.sharpe != null ? m.sharpe.toFixed(2) : '--', cls(m && m.sharpe)],
        ['平均相关', p.avgCorr == null ? '--' : p.avgCorr.toFixed(2), ''],
        ['分散度', p.avgCorr == null ? '--' : (p.avgCorr < 0.3 ? '好' : p.avgCorr < 0.6 ? '一般' : '差'), ''],
        ['组合评分', m ? API.scoreOf(m) + ' · ' + API.rating(API.scoreOf(m)) : '--', ''],
      ];
      box.innerHTML = portChart(port, bench.length > 20 ? bench : null, 720, 260) +
        '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
          return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
        }).join('') + '</div>' +
        '<div class="q-port-notes">' +
        (p.topPair ? '<p>相关最高：<strong>' + esc(p.topPair.a) + ' / ' + esc(p.topPair.b) + '</strong>（' + p.topPair.v.toFixed(2) + '）——这两只走势太像，分散不了风险。</p>' : '') +
        (p.lowPair && p.lowPair !== p.topPair ? '<p>相关最低：<strong>' + esc(p.lowPair.a) + ' / ' + esc(p.lowPair.b) + '</strong>（' + p.lowPair.v.toFixed(2) + '）——这两只最能互相抵消波动。</p>' : '') +
        (p.best ? '<p>近 20 日最强：<strong class="q-up">' + esc(p.best.name) + '</strong> ' + pct(p.best.ret) + '；最弱：<strong class="q-down">' + esc(p.worst.name) + '</strong> ' + pct(p.worst.ret) + '。</p>' : '') +
        '<p class="q-note">组合按等权计算，没有考虑仓位、交易成本和分红，<strong>不构成任何投资建议</strong>。</p></div>';
    });
  }

  /* ————————————————— 风险预警 ————————————————— */
  function renderAlerts() {
    var box = $('[data-q-alerts]');
    if (!box) return;
    var ids = API.allIds();
    var rows = [];
    ids.forEach(function (id) {
      var bars = API.histSnapshot(id);
      if (!bars || bars.length < 60) return;
      var m = API.metricOf(id);
      if (!m) return;
      var last = bars[bars.length - 1].c;
      var hi60 = Math.max.apply(null, bars.slice(-60).map(function (b) { return b.c; }));
      var lo60 = Math.min.apply(null, bars.slice(-60).map(function (b) { return b.c; }));
      var name = API.nameOf(id);
      function add(level, text) { rows.push({ id: id, name: name, level: level, text: text }); }
      if (last <= lo60) add('bad', '创 60 日新低');
      if (last >= hi60) add('good', '创 60 日新高');
      if (m.ma20 != null && last < m.ma20) add('bad', '跌破 MA20');
      if (m.ma60 != null && last < m.ma60) add('bad', '跌破 MA60');
      if (m.rsi14 != null && m.rsi14 > 75) add('warn', 'RSI ' + m.rsi14.toFixed(0) + ' 超买');
      if (m.rsi14 != null && m.rsi14 < 25) add('good', 'RSI ' + m.rsi14.toFixed(0) + ' 超卖');
      if (m.mdd != null && m.mdd < -20) add('bad', '近 120 日回撤 ' + m.mdd.toFixed(0) + '%');
      if (m.vol20 != null && m.vol20 > 40) add('warn', '年化波动 ' + m.vol20.toFixed(0) + '%');
      if (m.vr != null && m.vr > 2) add('warn', '量比 ' + m.vr.toFixed(1) + ' 放量');
      var sig = signalScore(signalsOf(m));
      add(sig >= 2 ? 'good' : sig <= -2 ? 'bad' : 'mid', signalText(sig, 6));
    });
    if (!rows.length) { box.innerHTML = '<div class="q-na">暂时没有触发任何预警。</div>'; return; }
    var order = { bad: 0, warn: 1, good: 2, mid: 3 };
    rows.sort(function (a, b) { return order[a.level] - order[b.level]; });
    box.innerHTML = '<ul class="q-alerts">' + rows.map(function (r) {
      return '<li class="is-' + r.level + '"><button type="button" data-q-alert-id="' + esc(r.id) + '">' + esc(r.name) + '</button><span>' + esc(r.text) + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ————————————————— 基金今日重仓估算 ————————————————— */
  function fundEstimate(code) {
    if (!ENH.fetchFundHold) return Promise.resolve(null);
    return ENH.fetchFundHold(code).then(function (hold) {
      var stocks = (hold && hold.stocks) || [];
      if (!stocks.length) return null;
      var ids = stocks.map(function (s) { return holdId(s.GPDM); }).filter(Boolean);
      if (!ids.length) return null;
      return API.fetchQuotes(ids).then(function (q) {
        var map = {};
        (q || []).forEach(function (r) { map[r.f13 + '.' + r.f12] = r; });
        var rows = [];
        var wsum = 0;
        var vsum = 0;
        stocks.forEach(function (s) {
          var id = holdId(s.GPDM);
          var qr = id ? map[id] : null;
          var w = Number(s.JZBL);
          if (!qr || !isFinite(w) || w <= 0) return;
          var chg = Number(qr.f3);
          if (!isFinite(chg)) return;
          rows.push({ code: s.GPDM, name: s.GPJC || qr.f14, w: w, chg: chg, contrib: w * chg / 100 });
          wsum += w;
          vsum += w * chg;
        });
        if (!rows.length) return null;
        rows.sort(function (a, b) { return b.contrib - a.contrib; });
        return { rows: rows, wsum: wsum, weighted: vsum / wsum };
      }).catch(function () { return null; });
    });
  }
  function holdId(code) {
    var c = String(code || '');
    if (!/^\d{6}$/.test(c)) return '';
    if (c[0] === '6') return '1.' + c;
    if (c[0] === '0' || c[0] === '3') return '0.' + c;
    return '';
  }
  var estCache = {};
  function currentFundCode() {
    var el = $('[data-q-fd-code]');
    var m = el && /(\d{6})/.exec(el.textContent || '');
    return m ? m[1] : '';
  }
  function renderFundEst() {
    var box = $('[data-q-fd-est]');
    var code = currentFundCode();
    if (!box || !code) return;
    if (estCache[code] && Date.now() - estCache[code].t < 120000) { box.innerHTML = estHtml(estCache[code].d); return; }
    box.innerHTML = '<div class="q-na">正在按前十大重仓股估算今日涨跌…</div>';
    fundEstimate(code).then(function (d) {
      estCache[code] = { t: Date.now(), d: d };
      if (currentFundCode() === code) box.innerHTML = estHtml(d);
    });
  }
  function estHtml(d) {
    if (!d) return '<div class="q-na">这只基金没有可用的 A 股重仓股行情（货币、债券型或持仓全在港美股），估算不出来。</div>';
    return '<div class="q-est-sum"><span>重仓股今日加权涨跌</span><b class="' + cls(d.weighted) + '">' + sign(d.weighted) + '%</b>' +
      '<i>已披露仓位合计 ' + d.wsum.toFixed(1) + '%（季报口径，有滞后）</i></div>' +
      '<table class="q-table q-fd-pt"><thead><tr><th>代码</th><th>名称</th><th>占净值</th><th>今日</th><th>贡献</th></tr></thead><tbody>' +
      d.rows.map(function (r) {
        return '<tr><td class="q-code">' + esc(r.code) + '</td><td>' + esc(r.name) + '</td>' +
          '<td class="q-num">' + r.w.toFixed(2) + '%</td>' +
          '<td class="q-num ' + cls(r.chg) + '">' + sign(r.chg) + '%</td>' +
          '<td class="q-num ' + cls(r.contrib) + '">' + (r.contrib >= 0 ? '+' : '') + r.contrib.toFixed(3) + '%</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="q-note">这是把前十大重仓股今天的涨跌按占净值比加权，不代表基金实际净值，' +
      '未披露的仓位、港美股持仓和现金都会让实际值偏离，<strong>不构成任何投资建议</strong>。</p>';
  }

  /* ————————————————— 启动 ————————————————— */
  function refreshAll() {
    renderDetailIntraday();
    renderDetailSignals();
    renderDetailFactors();
    renderDetailDaily();
    renderIndexSparks();
    renderPortfolio();
    renderAlerts();
  }

  function boot() {
    if (!$('[data-q-port]') && !$('[data-q-alerts]') && !$('[data-q-d-intraday]')) return;
    refreshAll();
    renderFundEst();
    /* 行情/K 线是异步到的，隔几秒再刷一次 */
    var n = 0;
    var timer = setInterval(function () {
      n++;
      refreshAll();
      if (n > 8) clearInterval(timer);
    }, 4000);

    var modal = $('[data-q-detail-modal]');
    if (modal && window.MutationObserver) {
      new MutationObserver(function () {
        if (!modal.hidden) {
          renderDetailIntraday();
          renderDetailSignals();
          renderDetailFactors();
          renderDetailDaily();
        }
      }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
    }
    var idxBox = $('[data-q-indices]');
    if (idxBox && window.MutationObserver) {
      new MutationObserver(function () { renderIndexSparks(); }).observe(idxBox, { childList: true, subtree: true });
    }
    var fdModal = $('[data-q-fund-modal]');
    var fdCode = $('[data-q-fd-code]');
    if (fdModal && window.MutationObserver) {
      new MutationObserver(function () { renderFundEst(); })
        .observe(fdModal, { attributes: true, attributeFilter: ['hidden'] });
    }
    if (fdCode && window.MutationObserver) {
      new MutationObserver(function () { renderFundEst(); })
        .observe(fdCode, { childList: true, characterData: true, subtree: true });
    }
    var intraBox = $('[data-q-d-intraday]');
    if (intraBox) {
      intraBox.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-intra-day]');
        if (!b) return;
        intraState.day = Number(b.dataset.qIntraDay) || 0;
        paintIntra(intraBox);
      });
    }
    var dailyBox = $('[data-q-d-daily]');
    if (dailyBox) {
      dailyBox.addEventListener('click', function (e) {
        if (!e.target.closest('[data-q-daily-more]')) return;
        dailyState.n = dailyState.n >= 60 ? 20 : 60;
        dailyState.sig = '';
        renderDetailDaily();
      });
    }
    var alerts = $('[data-q-alerts]');
    if (alerts) {
      alerts.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-alert-id]');
        if (b && API.openDetail) API.openDetail(b.dataset.qAlertId);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
