/* 持仓风险体检：按当前持仓权重回溯历史，看组合的波动、Beta、风险贡献和极端行情下的表现
 * 依赖 quant.js 的 window.QuantAPI；长历史用 API.fetchLongHist（约五年日线，只放内存）。
 * 全部在浏览器本地计算，只是历史统计，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, cls = API.cls, sign = API.sign;
  var BENCH = '1.000300';
  var RF = 0.02;
  var ANN = 244;

  /* 从沪深300 的历史里挑出最惨的几段回撤（互不重叠），再把持仓按当前权重重演一遍。
     行情源只给到约五年日线，所以窗口是算出来的而不是写死的年代。 */
  function worstWindows(bars, k) {
    var n = bars.length;
    var c = bars.map(function (b) { return b.c; });
    var d = bars.map(function (b) { return b.d; });
    var blocked = [];
    for (var z = 0; z < n; z++) blocked.push(false);
    var out = [];
    for (var r = 0; r < k; r++) {
      var best = null;
      var peak = -Infinity;
      var peakI = 0;
      for (var i = 0; i < n; i++) {
        if (blocked[i]) { peak = -Infinity; continue; }
        if (c[i] > peak) { peak = c[i]; peakI = i; }
        if (peak <= 0) continue;
        var dd = c[i] / peak - 1;
        if (!best || dd < best.dd) best = { dd: dd, a: peakI, b: i };
      }
      if (!best || best.dd > -0.05) break;
      for (var j = best.a; j <= best.b; j++) blocked[j] = true;
      out.push({ from: d[best.a], to: d[best.b], dd: best.dd * 100 });
    }
    return out;
  }

  function $(s) { return document.querySelector(s); }

  function readPos() {
    try {
      var raw = JSON.parse(localStorage.getItem('quantPos'));
      if (!Array.isArray(raw)) return [];
      return raw.filter(function (x) { return x && x.id; }).map(function (x) {
        return { id: String(x.id), name: x.name || '', cost: Number(x.cost) || 0, qty: Number(x.qty) || 0 };
      });
    } catch (e) { return []; }
  }

  function longBars(id) {
    if (!API.fetchLongHist) return Promise.resolve(API.histSnapshot(id) || []);
    return API.fetchLongHist(id, 1200).then(function (b) {
      return b && b.length ? b : (API.histSnapshot(id) || []);
    }).catch(function () { return API.histSnapshot(id) || []; });
  }

  function avg(a) { return a.length ? a.reduce(function (p, q) { return p + q; }, 0) / a.length : null; }

  /* 权重：优先用现价 × 数量算出来的市值占比，行情拿不到就退回等权 */
  function weightsOf(pos, quotes) {
    var mv = pos.map(function (p) {
      var q = quotes && quotes[p.id];
      var price = q && Number(q.f2) > 0 ? Number(q.f2) : null;
      return price != null && p.qty > 0 ? price * p.qty : null;
    });
    var total = 0;
    var ok = mv.every(function (v) { if (v != null) { total += v; return true; } return false; });
    if (ok && total > 0) return { w: mv.map(function (v) { return v / total; }), by: '市值' };
    return { w: pos.map(function () { return 1 / pos.length; }), by: '等权' };
  }

  function aligned(ids, series) {
    /* series: { id: bars }，返回所有标的都有收盘价的公共交易日 */
    var maps = ids.map(function (id) {
      var m = {};
      (series[id] || []).forEach(function (b) { m[b.d] = b.c; });
      return m;
    });
    var base = Object.keys(maps[0]).sort();
    var dates = base.filter(function (d) {
      for (var i = 1; i < maps.length; i++) if (maps[i][d] == null) return false;
      return true;
    });
    return { dates: dates, maps: maps };
  }

  function statsOf(rets, eq) {
    var n = rets.length;
    if (n < 30) return null;
    var mean = avg(rets);
    var sd = Math.sqrt(rets.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0) / (n - 1));
    var peak = -Infinity;
    var mdd = 0;
    eq.forEach(function (v) {
      if (v > peak) peak = v;
      var dd = v / peak - 1;
      if (dd < mdd) mdd = dd;
    });
    var sorted = rets.slice().sort(function (a, b) { return a - b; });
    var var95 = sorted[Math.floor(sorted.length * 0.05)];
    var tail = rets.filter(function (r) { return r <= var95; });
    var ann = Math.pow(eq[eq.length - 1], ANN / n) - 1;
    return {
      ann: ann * 100,
      vol: sd * Math.sqrt(ANN) * 100,
      mdd: mdd * 100,
      var95: var95 * 100,
      cvar95: tail.length ? avg(tail) * 100 : null,
      sharpe: sd > 0 ? (ann - RF) / (sd * Math.sqrt(ANN)) : null,
    };
  }

  function windowRet(bars, from, to) {
    if (!bars || !bars.length) return null;
    if (bars[0].d > from || bars[bars.length - 1].d < to) return null;
    var a = null;
    var b = null;
    for (var i = 0; i < bars.length; i++) {
      if (bars[i].d >= from) { a = bars[i].c; break; }
    }
    for (var j = bars.length - 1; j >= 0; j--) {
      if (bars[j].d <= to) { b = bars[j].c; break; }
    }
    if (a == null || b == null || a <= 0) return null;
    return (b / a - 1) * 100;
  }

  function render(box, pos, quotes, series) {
    var benchBars = series[BENCH] || [];
    var ids = pos.map(function (p) { return p.id; });
    var wres = weightsOf(pos, quotes);
    var w = wres.w;
    var al = aligned(ids.concat([BENCH]), series);
    var dates = al.dates;
    if (dates.length < 120) {
      box.innerHTML = '<div class="q-na">这些持仓的共同历史太短（至少要半年公共交易日），算不出组合风险。' +
        '常见原因是其中有最近才上市的新股，或者行情接口没返回长历史。</div>';
      return;
    }
    var T = dates.length;
    var R = ids.map(function (id, k) {
      var m = al.maps[k];
      var out = [];
      for (var t = 1; t < T; t++) out.push(m[dates[t]] / m[dates[t - 1]] - 1);
      return out;
    });
    var bm = al.maps[ids.length];
    var BR = [];
    for (var t2 = 1; t2 < T; t2++) BR.push(bm[dates[t2]] / bm[dates[t2 - 1]] - 1);
    var n = T - 1;

    /* 组合日收益：假设每天维持当前权重 */
    var PR = [];
    for (var t3 = 0; t3 < n; t3++) {
      var s = 0;
      for (var k2 = 0; k2 < ids.length; k2++) s += w[k2] * R[k2][t3];
      PR.push(s);
    }
    var eq = [1];
    PR.forEach(function (r) { eq.push(eq[eq.length - 1] * (1 + r)); });
    var st = statsOf(PR, eq);

    /* Beta / Alpha / R² */
    var mx = avg(BR);
    var my = avg(PR);
    var sxy = 0, sxx = 0, syy = 0;
    for (var q = 0; q < n; q++) {
      sxy += (BR[q] - mx) * (PR[q] - my);
      sxx += (BR[q] - mx) * (BR[q] - mx);
      syy += (PR[q] - my) * (PR[q] - my);
    }
    var beta = sxx > 0 ? sxy / sxx : null;
    var r2 = sxx > 0 && syy > 0 ? sxy * sxy / (sxx * syy) : null;
    var alpha = beta == null ? null : (my - beta * mx) * ANN * 100;

    /* 协方差矩阵与风险贡献 */
    var means = R.map(function (r) { return avg(r); });
    var cov = [];
    for (var i = 0; i < ids.length; i++) {
      cov.push([]);
      for (var j = 0; j < ids.length; j++) {
        var c = 0;
        for (var t4 = 0; t4 < n; t4++) c += (R[i][t4] - means[i]) * (R[j][t4] - means[j]);
        cov[i].push(c / (n - 1));
      }
    }
    var sigmaW = [];
    for (var i2 = 0; i2 < ids.length; i2++) {
      var s2 = 0;
      for (var j2 = 0; j2 < ids.length; j2++) s2 += cov[i2][j2] * w[j2];
      sigmaW.push(s2);
    }
    var pvar = 0;
    for (var i3 = 0; i3 < ids.length; i3++) pvar += w[i3] * sigmaW[i3];
    var pvol = Math.sqrt(Math.max(pvar, 0));
    var rc = sigmaW.map(function (sw, i4) {
      return pvar > 0 ? w[i4] * sw / pvar * 100 : null;
    });
    var volI = cov.map(function (row, i5) { return Math.sqrt(Math.max(row[i5], 0)); });
    var corrP = sigmaW.map(function (sw, i6) {
      return pvol > 0 && volI[i6] > 0 ? sw / (pvol * volI[i6]) : null;
    });
    var pair = [];
    for (var a = 0; a < ids.length; a++) {
      for (var b2 = a + 1; b2 < ids.length; b2++) {
        if (volI[a] > 0 && volI[b2] > 0) pair.push(cov[a][b2] / (volI[a] * volI[b2]));
      }
    }
    var effN = w.reduce(function (p, q2) { return p + q2 * q2; }, 0);

    /* 近一年收益贡献 */
    var y = Math.min(n, ANN);
    var contrib = R.map(function (r, i7) {
      var acc = 1;
      for (var t5 = n - y; t5 < n; t5++) acc *= 1 + r[t5];
      return { ret: (acc - 1) * 100, c: w[i7] * (acc - 1) * 100 };
    });

    var items = [
      ['回溯区间', dates[0] + ' → ' + dates[T - 1], ''],
      ['组合年化收益', sign(st.ann) + '%', cls(st.ann)],
      ['组合年化波动', st.vol.toFixed(1) + '%', ''],
      ['最大回撤', st.mdd.toFixed(1) + '%', 'q-down'],
      ['夏普', st.sharpe == null ? '--' : st.sharpe.toFixed(2), cls(st.sharpe)],
      ['日 VaR(95%)', st.var95.toFixed(2) + '%', 'q-down'],
      ['日 CVaR(95%)', st.cvar95 == null ? '--' : st.cvar95.toFixed(2) + '%', 'q-down'],
      ['组合 Beta', beta == null ? '--' : beta.toFixed(2), ''],
      ['年化 Alpha', alpha == null ? '--' : sign(alpha) + '%', cls(alpha)],
      ['解释度 R²', r2 == null ? '--' : r2.toFixed(2), ''],
      ['大盘跌 10% 估计', beta == null ? '--' : sign(beta * -10) + '%', cls(beta * -10)],
      ['平均两两相关', pair.length ? (pair.reduce(function (p, q3) { return p + q3; }, 0) / pair.length).toFixed(2) : '--', ''],
      ['有效持仓数', effN > 0 ? (1 / effN).toFixed(1) + ' / ' + ids.length : '--', ''],
      ['权重口径', wres.by, ''],
    ];

    var html = '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('') + '</div>';

    html += '<h4 class="q-fd-h mt-4">谁在贡献风险（按当前权重）</h4>' +
      '<div class="q-table-wrap"><table class="q-table q-pos-tb"><thead><tr>' +
      '<th>名称</th><th>权重</th><th>年化波动</th><th class="q-hide-sm">与组合相关</th><th>风险贡献</th>' +
      '<th class="q-hide-sm">风险占比 − 权重</th><th>近一年涨跌</th><th class="q-hide-sm">近一年收益贡献</th>' +
      '</tr></thead><tbody>';
    ids.forEach(function (id, i8) {
      var p = pos[i8];
      var gap = rc[i8] == null ? null : rc[i8] - w[i8] * 100;
      html += '<tr><td class="q-pos-nm">' + esc(p.name || (API.nameOf ? API.nameOf(id) : id)) +
        '<i class="q-ev-w">' + esc(id.split('.').pop()) + '</i></td>' +
        '<td class="q-num">' + (w[i8] * 100).toFixed(1) + '%</td>' +
        '<td class="q-num">' + (volI[i8] * Math.sqrt(ANN) * 100).toFixed(1) + '%</td>' +
        '<td class="q-num q-hide-sm">' + (corrP[i8] == null ? '--' : corrP[i8].toFixed(2)) + '</td>' +
        '<td class="q-num ' + (rc[i8] != null && rc[i8] > w[i8] * 100 + 5 ? 'q-warn' : '') + '">' +
        (rc[i8] == null ? '--' : rc[i8].toFixed(1) + '%') + '</td>' +
        '<td class="q-num q-hide-sm ' + cls(gap) + '">' + (gap == null ? '--' : sign(gap) + ' 个点') + '</td>' +
        '<td class="q-num ' + cls(contrib[i8].ret) + '">' + sign(contrib[i8].ret) + '%</td>' +
        '<td class="q-num q-hide-sm ' + cls(contrib[i8].c) + '">' + sign(contrib[i8].c) + ' 个点</td></tr>';
    });
    html += '</tbody></table></div>' +
      '<p class="q-note mt-2">「风险贡献」是每只股票在组合总波动里占的份额，加起来是 100%。' +
      '它比权重更能说明问题：权重只占两成、风险贡献却占五成的股票，才是真正在左右你账户起伏的那只。' +
      '「风险占比 − 权重」为正说明这只股票比它的仓位更「闹腾」。</p>';

    var wins = worstWindows(benchBars, 3);
    if (wins.length) {
      html += '<h4 class="q-fd-h mt-4">沪深300 最惨的几段，按你现在的权重重演</h4>' +
        '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
        '<th>沪深300 回撤</th><th>区间</th><th>按当前权重</th><th>沪深300</th><th>相对</th></tr></thead><tbody>';
      wins.forEach(function (s, wi) {
        var have = 0;
        var acc = 0;
        ids.forEach(function (id, i9) {
          var r = windowRet(series[id], s.from, s.to);
          if (r == null) return;
          have++;
          acc += w[i9] * r;
        });
        var ok = have === ids.length;
        html += '<tr><td>第 ' + (wi + 1) + ' 大' + (ok ? '' : '<i class="q-ev-w">缺 ' + (ids.length - have) + ' 只（当时未上市或无数据）</i>') + '</td>' +
          '<td class="q-code">' + s.from + ' → ' + s.to + '</td>' +
          '<td class="q-num ' + cls(acc) + '">' + (have ? sign(acc) + '%' : '--') + '</td>' +
          '<td class="q-num ' + cls(s.dd) + '">' + sign(s.dd) + '%</td>' +
          '<td class="q-num ' + cls(!have ? null : acc - s.dd) + '">' +
          (!have ? '--' : sign(acc - s.dd) + ' 个点') + '</td></tr>';
      });
      html += '</tbody></table></div>' +
        '<p class="q-note mt-2">这几段是<strong>事后从沪深300 的历史里挑出来的最差区间</strong>（从高点到低点、互不重叠），' +
        '所以它天然偏向最坏情况，不代表「接下来会这样」。它回答的是：<strong>这种级别的下跌再来一次，你的组合大概会怎样</strong>。' +
        '区间取的是沪深300 的高点和低点，不是你的持仓的高点和低点。</p>';
    }
      '<p class="q-note mt-2">组合日收益按「每天维持当前权重」回溯，没有算手续费、分红和拆股；' +
      '长历史来自公开日线且<strong>未复权</strong>，除权除息会让个别股票的历史收益偏低。' +
      '<strong>以上都是事后统计，不代表未来，也不构成任何投资建议</strong>。</p>';
    box.innerHTML = html;
  }

  var busy = null;

  function draw() {
    var box = $('[data-q-pos-risk]');
    if (!box) return;
    var pos = readPos();
    if (!pos.length) {
      box.innerHTML = '<div class="q-na">上面先记一笔持仓，这里就会算组合的波动、Beta、风险贡献和极端行情下的表现。</div>';
      return;
    }
    box.innerHTML = '<div class="q-na">正在加载每只持仓的长历史（约五年）和沪深300，算组合风险…</div>';
    var ids = pos.map(function (p) { return p.id; });
    var token = {};
    busy = token;
    Promise.all([API.fetchQuotes(ids).catch(function () { return null; })].concat(ids.map(longBars), [longBars(BENCH)]))
      .then(function (res) {
        if (busy !== token) return;
        var quotes = {};
        (res[0] || []).forEach(function (r) { quotes[r.f13 + '.' + r.f12] = r; });
        var series = {};
        ids.forEach(function (id, i) { series[id] = res[1 + i] || []; });
        series[BENCH] = res[res.length - 1] || [];
        render(box, pos, quotes, series);
      })
      .catch(function () {
        if (busy !== token) return;
        box.innerHTML = '<div class="q-na">行情接口暂时不可用，组合风险算不出来，稍后再试。</div>';
      });
  }

  function boot() {
    if (!$('[data-q-pos-risk]')) return;
    var timer = null;
    document.addEventListener('quant-pos-change', function () {
      clearTimeout(timer);
      timer = setTimeout(draw, 400);
    });
    draw();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
