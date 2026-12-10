/* 模拟与测算：回测「哪天买入、买多少、最后赚多少」，并用历史日收益重排推演未来的收益区间
 * 依赖 quant.js 的 window.QuantAPI 与 quant-recs.js 的 window.QuantEnhance。
 * 全部在浏览器本地计算，只是历史统计的机械推演，不是预测，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var ENH = window.QuantEnhance || {};
  var esc = API.esc, fmt = API.fmt, cls = API.cls, sign = API.sign;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function storeGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
  }
  function storeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var BENCH = '1.000300';
  var state = {
    mode: 'stock',
    key: '',
    name: '',
    date: '',
    amount: 10000,
    plan: 'lump',
  };

  /* ————————————————— 取数 ————————————————— */
  function loadSeries(key, mode) {
    if (!key) return Promise.resolve(null);
    if (mode === 'stock') {
      return API.fetchHist(key).then(function (bars) {
        bars = bars || [];
        if (bars.length < 2) return null;
        return { name: API.nameOf(key), pts: bars.map(function (b) { return { d: b.d, v: b.c }; }) };
      }).catch(function () { return null; });
    }
    if (!ENH.fetchFundFull) return Promise.resolve(null);
    return ENH.fetchFundFull(key).then(function (full) {
      if (!full || !full.nav || full.nav.length < 2) return null;
      /* 有分红送配的基金用累计净值算收益，才不会把分红当成亏损 */
      var K = full.nav[0].ac != null ? 'ac' : 'v';
      return {
        name: API.fundNameOf ? API.fundNameOf(key, full.name) : (full.name || key),
        pts: full.nav.map(function (p) { return { d: p.d, v: p[K] }; }),
      };
    }).catch(function () { return null; });
  }

  /* ————————————————— 回测 ————————————————— */
  function xnpv(rate, flows) {
    var t0 = flows[0].t;
    var s = 0;
    for (var i = 0; i < flows.length; i++) {
      s += flows[i].cf / Math.pow(1 + rate, (flows[i].t - t0) / 31536000000);
    }
    return s;
  }
  /* 内部收益率：定投这种多次投入的年化只能这么算 */
  function xirr(flows) {
    if (!flows || flows.length < 2) return null;
    var lo = -0.9;
    var hi = 20;
    var fLo = xnpv(lo, flows);
    var fHi = xnpv(hi, flows);
    if (!isFinite(fLo) || !isFinite(fHi) || fLo * fHi > 0) return null;
    for (var i = 0; i < 90; i++) {
      var mid = (lo + hi) / 2;
      var f = xnpv(mid, flows);
      if (!isFinite(f)) return null;
      if (f * fLo > 0) { lo = mid; fLo = f; } else { hi = mid; }
    }
    return (lo + hi) / 2;
  }

  function simulate(pts, opt) {
    var sel = pts.filter(function (p) { return p.d >= opt.date; });
    if (sel.length < 2) return null;
    var lump = opt.plan !== 'dca';
    var shares = 0;
    var invested = 0;
    var lastYm = '';
    var flows = [];
    var curve = [];
    var upDays = 0;
    var days = 0;
    sel.forEach(function (p, i) {
      var ym = p.d.slice(0, 7);
      var pay = 0;
      if (lump) { if (i === 0) pay = opt.amount; }
      else if (ym !== lastYm) { pay = opt.amount; lastYm = ym; }
      if (pay > 0) {
        shares += pay / p.v;
        invested += pay;
        flows.push({ t: new Date(p.d).getTime(), cf: -pay });
      }
      if (i > 0) {
        days++;
        if (p.v > sel[i - 1].v) upDays++;
      }
      curve.push({ d: p.d, value: shares * p.v, invested: invested, price: p.v });
    });
    if (!invested) return null;
    var last = curve[curve.length - 1];
    flows.push({ t: new Date(last.d).getTime(), cf: last.value });
    var peak = -Infinity;
    var mdd = 0;
    curve.forEach(function (c) {
      var u = c.value / c.invested;
      if (u > peak) peak = u;
      var dd = u / peak - 1;
      if (dd < mdd) mdd = dd;
    });
    var spanDays = (new Date(last.d) - new Date(sel[0].d)) / 86400000;
    return {
      curve: curve,
      invested: invested,
      value: last.value,
      profit: last.value - invested,
      ret: (last.value / invested - 1) * 100,
      irr: xirr(flows),
      mdd: mdd * 100,
      winRate: days ? upDays / days * 100 : null,
      days: days,
      spanDays: spanDays,
      buys: flows.length - 1,
      from: sel[0].d,
      to: last.d,
    };
  }

  /* ————————————————— 未来推演：把历史日收益打乱重排 ————————————————— */
  function bootstrap(pts, horizon, n) {
    var rets = [];
    for (var i = 1; i < pts.length; i++) rets.push(pts[i].v / pts[i - 1].v - 1);
    if (rets.length < 30) return null;
    var out = [];
    for (var k = 0; k < n; k++) {
      var m = 1;
      for (var j = 0; j < horizon; j++) m *= 1 + rets[(Math.random() * rets.length) | 0];
      out.push(m);
    }
    out.sort(function (a, b) { return a - b; });
    function q(p) { return out[Math.min(out.length - 1, Math.max(0, Math.round(p * (out.length - 1))))]; }
    return {
      p10: q(0.1), p25: q(0.25), p50: q(0.5), p75: q(0.75), p90: q(0.9),
      win: out.filter(function (x) { return x > 1; }).length / out.length * 100,
      sample: rets.length,
    };
  }

  function statsOf(pts) {
    if (!pts || pts.length < 30) return null;
    var a = pts[0].v;
    var b = pts[pts.length - 1].v;
    var spanDays = (new Date(pts[pts.length - 1].d) - new Date(pts[0].d)) / 86400000;
    var ann = spanDays >= 30 ? (Math.pow(b / a, 365 / spanDays) - 1) * 100 : null;
    var lr = [];
    for (var i = 1; i < pts.length; i++) lr.push(Math.log(pts[i].v / pts[i - 1].v));
    var mean = lr.reduce(function (p, q) { return p + q; }, 0) / (lr.length || 1);
    var sd = lr.length > 5
      ? Math.sqrt(lr.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0) / (lr.length - 1))
      : null;
    var vol = sd == null ? null : sd * Math.sqrt(244) * 100;
    var peak = -Infinity;
    var mdd = 0;
    pts.forEach(function (p) {
      if (p.v > peak) peak = p.v;
      var d = p.v / peak - 1;
      if (d < mdd) mdd = d;
    });
    var up = lr.filter(function (x) { return x > 0; }).length;
    return {
      ret: (b / a - 1) * 100,
      ann: ann,
      vol: vol,
      mdd: mdd * 100,
      sharpe: ann != null && vol ? (ann - 2) / vol : null,
      winRate: lr.length ? up / lr.length * 100 : null,
    };
  }

  /* ————————————————— 图 ————————————————— */
  function simChart(rows, hasBench, w, h) {
    var padL = 8, padR = 62, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    var all = [];
    rows.forEach(function (r) {
      all.push(r.value, r.invested);
      if (hasBench && r.bench != null) all.push(r.bench);
    });
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    var pad = (max - min) * 0.08 || 1;
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i) { return padL + (i / (rows.length - 1)) * iw; }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var gv = min + span * g / 3;
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + API.amount(gv) + '</text>';
    }
    function line(key, color, dash) {
      var pts = [];
      rows.forEach(function (r, i) { if (r[key] != null) pts.push(X(i).toFixed(1) + ',' + Y(r[key]).toFixed(1)); });
      return pts.length > 1
        ? '<polyline fill="none" stroke="' + color + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="4 4"' : '') +
          ' points="' + pts.join(' ') + '"/>'
        : '';
    }
    var ticks = [0, Math.floor(rows.length / 2), rows.length - 1].map(function (i) {
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 5) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === rows.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') +
        '>' + esc(rows[i].d) + '</text>';
    }).join('');
    function tip(key, name, color) {
      var pts = [];
      rows.forEach(function (r, i) {
        if (r[key] == null) return;
        var extra = key === 'value'
          ? '盈亏 ' + (r.value - r.invested >= 0 ? '+' : '') + (r.value - r.invested).toFixed(0) + ' 元'
          : key === 'invested' ? '累计投入' : '同样金额买沪深300';
        pts.push([Number(X(i).toFixed(1)), Number(Y(r[key]).toFixed(1)), r.d, Number(r[key].toFixed(2)), extra]);
      });
      return { name: name, color: color, dec: 2, pre: '¥', pts: pts };
    }
    var series = [tip('value', '你的市值', '#c0392b'), tip('invested', '累计投入', '#8e6c3f')];
    if (hasBench) series.push(tip('bench', '沪深300', '#2980b9'));
    return '<div class="q-cmp-legend"><span><i style="background:#c0392b"></i>你的市值</span>' +
      '<span><i style="background:#8e6c3f"></i>累计投入</span>' +
      (hasBench ? '<span><i style="background:#2980b9"></i>沪深300（同方案）</span>' : '') + '</div>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="模拟市值曲线"' +
      (API.chartAttr ? API.chartAttr(series, w, h) : '') + '>' + grid +
      line('invested', '#8e6c3f', true) + line('bench', '#2980b9') + line('value', '#c0392b') + ticks + '</svg>';
  }

  /* ————————————————— 主流程 ————————————————— */
  function defaultDate(pts) {
    if (!pts.length) return '';
    var last = new Date(pts[pts.length - 1].d).getTime();
    var want = new Date(last - 365 * 86400000);
    var y = want.getFullYear() + '-' + String(want.getMonth() + 1).padStart(2, '0') + '-' + String(want.getDate()).padStart(2, '0');
    return y < pts[0].d ? pts[0].d : y;
  }

  function save() {
    storeSet('quantSim', { mode: state.mode, key: state.key, name: state.name, date: state.date, amount: state.amount, plan: state.plan });
  }

  function renderTarget() {
    var box = $('[data-q-sim-target]');
    if (!box) return;
    box.innerHTML = state.key
      ? '<span class="q-cmp-sel-title">已选标的</span><span class="q-cmp-sel"><i style="background:#c0392b"></i>' +
        esc(state.name || state.key) + '　<span class="q-code">' + esc(state.key.split('.').pop()) + '</span></span>'
      : '<span class="q-na">还没选标的：在上面搜索框里输入名称或代码，或者直接点「用自选第一只」。</span>';
  }

  function syncControls() {
    $$('[data-q-sim-mode]').forEach(function (b) {
      var on = b.dataset.qSimMode === state.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-q-sim-plan]').forEach(function (b) { b.classList.toggle('active', b.dataset.qSimPlan === state.plan); });
    var amt = $('[data-q-sim-amount]');
    if (amt) amt.value = state.amount;
    var amtLabel = $('[data-q-sim-amount-label]');
    if (amtLabel) amtLabel.textContent = state.plan === 'dca' ? '每月定投（元）' : '买入金额（元）';
    var dt = $('[data-q-sim-date]');
    if (dt && state.date) dt.value = state.date;
    var search = $('[data-q-sim-search]');
    if (search) search.placeholder = state.mode === 'stock' ? '搜股票 / 指数名称或代码' : '搜基金名称或代码';
  }

  function run() {
    var box = $('[data-q-sim-result]');
    if (!box) return;
    renderTarget();
    if (!state.key) {
      box.innerHTML = '<div class="q-na">先选一个标的再测算。</div>';
      return;
    }
    box.innerHTML = '<div class="q-na">正在回测…</div>';
    var keep = state.key + '|' + state.mode;
    Promise.all([loadSeries(state.key, state.mode), loadSeries(BENCH, 'stock')]).then(function (res) {
      if (keep !== state.key + '|' + state.mode) return;
      var s = res[0];
      var bench = res[1];
      if (!s) {
        box.innerHTML = '<div class="q-na">这只标的暂时拿不到历史数据（接口不可用或代码不对），换一个试试。</div>';
        return;
      }
      if (!state.date || state.date < s.pts[0].d) {
        state.date = defaultDate(s.pts);
        var dt = $('[data-q-sim-date]');
        if (dt) dt.value = state.date;
        save();
      }
      var opt = { date: state.date, amount: state.amount, plan: state.plan };
      var mine = simulate(s.pts, opt);
      if (!mine) {
        box.innerHTML = '<div class="q-na">买入日期之后的数据点太少（至少要两个交易日），把日期往前挪一点。</div>';
        return;
      }
      var bm = bench ? simulate(bench.pts, opt) : null;
      /* 基准按日期对齐到同一条时间轴 */
      var bmap = {};
      if (bm) bm.curve.forEach(function (c) { bmap[c.d] = c.value; });
      var lastB = null;
      var rows = mine.curve.map(function (c) {
        if (bmap[c.d] != null) lastB = bmap[c.d];
        return { d: c.d, value: c.value, invested: c.invested, bench: lastB };
      });
      var hasBench = !!bm && rows.some(function (r) { return r.bench != null; });

      var items = [
        ['期末市值', '¥' + fmt(mine.value, 2), ''],
        ['累计投入', '¥' + fmt(mine.invested, 2) + '（' + mine.buys + ' 笔）', ''],
        ['盈亏', (mine.profit >= 0 ? '+' : '') + '¥' + fmt(mine.profit, 2), cls(mine.profit)],
        ['总收益率', sign(mine.ret) + '%', cls(mine.ret)],
        ['年化收益（IRR）', mine.irr == null ? '--' : sign(mine.irr * 100) + '%', mine.irr == null ? '' : cls(mine.irr)],
        ['最大回撤', mine.mdd.toFixed(2) + '%', 'q-down'],
        ['上涨天数占比', mine.winRate == null ? '--' : mine.winRate.toFixed(1) + '%', ''],
        ['持有天数', Math.round(mine.spanDays) + ' 天', ''],
      ];
      if (bm) {
        var beat = mine.ret - bm.ret;
        items.push(['同期沪深300', sign(bm.ret) + '%', cls(bm.ret)]);
        items.push(['跑赢 / 跑输', (beat >= 0 ? '跑赢 ' : '跑输 ') + Math.abs(beat).toFixed(2) + ' 个点', cls(beat)]);
      }

      /* 未来推演：用最近 250 个交易日的日收益重排 */
      var recent = s.pts.slice(-250);
      var f1 = bootstrap(recent, 244, 400);
      var f3 = bootstrap(recent, 732, 400);
      function fore(f, label) {
        if (!f) return '<div class="q-na">' + label + '：历史数据不够，推演不出来。</div>';
        return '<div class="q-fore-card"><h5>' + label + '</h5>' +
          '<div class="q-d-grid">' +
          '<div class="q-d-item"><span class="q-d-label">悲观（10%）</span><span class="q-d-val ' + cls(f.p10 - 1) + '">' + sign((f.p10 - 1) * 100) + '%</span></div>' +
          '<div class="q-d-item"><span class="q-d-label">中位（50%）</span><span class="q-d-val ' + cls(f.p50 - 1) + '">' + sign((f.p50 - 1) * 100) + '%</span></div>' +
          '<div class="q-d-item"><span class="q-d-label">乐观（90%）</span><span class="q-d-val ' + cls(f.p90 - 1) + '">' + sign((f.p90 - 1) * 100) + '%</span></div>' +
          '</div>' +
          '<p class="q-note">盈利概率 <b>' + f.win.toFixed(0) + '%</b>；按 ' + f.sample + ' 个历史交易日重排模拟 400 次。</p></div>';
      }

      box.innerHTML =
        '<div class="q-sim-sum">' +
        '<span class="q-sim-tag">' + (state.plan === 'dca' ? '每月定投' : '一次性买入') + '</span>' +
        '<b>' + esc(s.name) + '</b>　' + esc(mine.from) + ' → ' + esc(mine.to) +
        '</div>' +
        '<div class="q-d-grid q-d-grid-6 mt-2">' + items.map(function (it) {
          return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
        }).join('') + '</div>' +
        '<div class="mt-3">' + simChart(rows, hasBench, 720, 280) + '</div>' +
        '<h4 class="q-fd-h mt-4">按历史波动推演未来（不是预测）</h4>' +
        '<div class="q-fore">' + fore(f1, '未来 1 年') + fore(f3, '未来 3 年') + '</div>' +
        '<p class="q-note mt-2">做法：把最近 250 个交易日的日涨跌幅打乱重排，随机拼出 400 条未来路径，' +
        '再取 10% / 50% / 90% 分位。它只说明「按过去的波动，收益大概落在这个区间」，' +
        '假设未来和过去分布一样——这个假设经常不成立。<strong>这不是预测，也不构成任何投资建议</strong>。</p>' +
        '<p class="q-note">回测按收盘价成交，没有算手续费、印花税、申赎费和分红除权；' +
        '基金用累计净值，股票用日线收盘价。<strong>历史回测不代表未来收益</strong>。</p>';
    });
  }

  /* ————————————————— 性价比榜：把自选股和基金清单拉出来统一打分 ————————————————— */
  var RANK_SORTS = [
    ['value', '性价比'], ['med', '未来 1 年中位'], ['ann', '年化收益'],
    ['mdd', '回撤更小'], ['win', '盈利概率'], ['ret', '近 250 日'],
  ];
  var RANK_KINDS = [['all', '全部'], ['stock', '股票 / 指数'], ['fund', '基金']];
  var rankState = { sort: 'value', kind: 'all', rows: [], done: false };

  function rankVisible() {
    var rows = rankState.rows.filter(function (r) {
      if (rankState.kind === 'fund') return r.kind === '基金';
      if (rankState.kind === 'stock') return r.kind !== '基金';
      return true;
    });
    var k = rankState.sort;
    rows.sort(function (a, b) {
      var av = a[k];
      var bv = b[k];
      if (av == null) return 1;
      if (bv == null) return -1;
      return bv - av;
    });
    return rows;
  }

  function paintRank() {
    var box = $('[data-q-sim-rank]');
    if (!box) return;
    if (!rankState.done) return;
    var rows = rankVisible();
    var vals = rows.map(function (r) { return r.value; }).filter(function (v) { return v != null; });
    var lo = vals.length ? Math.min.apply(null, vals) : 0;
    var hi = vals.length ? Math.max.apply(null, vals) : 1;
    var span = (hi - lo) || 1;
    var head = '<div class="q-rank-tools">' +
      '<div class="tool-chips q-chips" role="group" aria-label="筛选类型">' +
      RANK_KINDS.map(function (k) {
        return '<button type="button" class="tool-chip' + (k[0] === rankState.kind ? ' active' : '') + '" data-q-rank-kind="' + k[0] + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="tool-chips q-chips" role="group" aria-label="排序依据">' +
      RANK_SORTS.map(function (k) {
        return '<button type="button" class="tool-chip' + (k[0] === rankState.sort ? ' active' : '') + '" data-q-rank-sort="' + k[0] + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<span class="q-note q-rank-count">共 ' + rows.length + ' 只，点任意一行带入上面的模拟器</span>' +
      '</div>';
    if (!rows.length) {
      box.innerHTML = head + '<div class="q-na">这个筛选下没有标的。</div>';
      return;
    }
    box.innerHTML = head +
      '<div class="q-table-wrap"><table class="q-table q-rank-tb"><thead><tr>' +
      '<th>名称</th><th>近 250 日</th><th class="q-hide-sm">年化</th><th class="q-hide-sm">年化波动</th>' +
      '<th>最大回撤</th><th class="q-hide-sm">夏普</th><th>未来 1 年中位</th>' +
      '<th class="q-hide-sm">盈利概率</th><th>性价比</th>' +
      '</tr></thead><tbody>' +
      rows.map(function (r) {
        var w = r.value == null ? 0 : Math.round((r.value - lo) / span * 100);
        return '<tr data-q-sim-pick="' + esc(r.key) + '" data-q-sim-kind="' + (r.kind === '基金' ? 'fund' : 'stock') + '">' +
          '<td class="q-rank-name"><span class="q-rank-nm">' + esc(r.name) + '</span>' +
          '<span class="q-rank-meta"><span class="q-code">' + esc(r.key.split('.').pop()) + '</span>' +
          '<i class="q-rank-kind">' + esc(r.kind) + '</i></span></td>' +
          '<td class="q-num ' + cls(r.ret) + '">' + sign(r.ret) + '%</td>' +
          '<td class="q-num q-hide-sm ' + cls(r.ann) + '">' + (r.ann == null ? '--' : sign(r.ann) + '%') + '</td>' +
          '<td class="q-num q-hide-sm">' + (r.vol == null ? '--' : r.vol.toFixed(1) + '%') + '</td>' +
          '<td class="q-num q-down">' + r.mdd.toFixed(1) + '%</td>' +
          '<td class="q-num q-hide-sm ' + cls(r.sharpe) + '">' + (r.sharpe == null ? '--' : r.sharpe.toFixed(2)) + '</td>' +
          '<td class="q-num ' + cls(r.med) + '">' + sign(r.med) + '%</td>' +
          '<td class="q-num q-hide-sm">' + r.win.toFixed(0) + '%</td>' +
          '<td class="q-num q-rank-val"><b class="' + cls(r.value) + '">' + (r.value == null ? '--' : r.value.toFixed(2)) + '</b>' +
          '<span class="q-rank-bar"><i class="' + (r.value >= 0 ? 'q-up' : 'q-down') + '" style="width:' + w + '%"></i></span></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="q-note mt-2">性价比 = 推演出来的未来 1 年中位年化 ÷ 年化波动，越高说明「同样的波动换来的收益越多」；' +
      '条形是当前榜单里的相对位置。它完全来自历史数据，<strong>不代表推荐买入，也不构成任何投资建议</strong>。</p>';
  }

  function renderRank() {
    var box = $('[data-q-sim-rank]');
    if (!box) return;
    box.innerHTML = '<div class="q-na">正在给自选股和基金清单算性价比…</div>';
    rankState.done = false;
    var jobs = [];
    API.allIds().forEach(function (id) {
      jobs.push(loadSeries(id, 'stock').then(function (s) {
        return s ? { key: id, name: s.name, kind: '股票/指数', pts: s.pts } : null;
      }));
    });
    (API.fundRowsSnapshot ? API.fundRowsSnapshot() : []).slice(0, 12).forEach(function (r) {
      jobs.push(loadSeries(r.FCODE, 'fund').then(function (s) {
        return s ? { key: r.FCODE, name: s.name, kind: '基金', pts: s.pts } : null;
      }));
    });
    Promise.all(jobs).then(function (list) {
      var rows = [];
      list.filter(Boolean).forEach(function (it) {
        var win = it.pts.slice(-250);
        var st = statsOf(win);
        if (!st) return;
        var f = bootstrap(win, 244, 200);
        if (!f) return;
        var med = (f.p50 - 1) * 100;
        var value = st.vol ? med / Math.max(st.vol, 5) : null;
        rows.push({
          key: it.key, name: it.name, kind: it.kind,
          ret: st.ret, ann: st.ann, vol: st.vol, mdd: st.mdd, sharpe: st.sharpe,
          med: med, win: f.win, value: value,
        });
      });
      rankState.rows = rows;
      rankState.done = true;
      if (!rows.length) {
        box.innerHTML = '<div class="q-na">自选股和基金清单里还没有足够的历史数据，先在上面加几只再看。</div>';
        return;
      }
      paintRank();
    });
  }

  /* ————————————————— 搜索 ————————————————— */
  function searchSuggest(q, mode) {
    if (mode === 'stock') {
      var u = 'https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q);
      return API.jsonp(u, 'cb', 12000).then(function (r) {
        var d = (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || [];
        return d.filter(function (x) { return x.QuoteID && x.Name; }).map(function (x) {
          return { key: x.QuoteID, name: x.Name, tip: x.SecurityTypeName || '' };
        });
      });
    }
    var f = 'https://fundsuggest.eastmoney.com/FundSearch/api/FundSearchAPI.ashx?m=1&key=' + encodeURIComponent(q);
    return API.jsonp(f, 'callback', 12000).then(function (r) {
      var d = (r && r.Datas) || [];
      return d.filter(function (x) { return x.CODE && x.NAME; }).slice(0, 8).map(function (x) {
        return { key: x.CODE, name: x.NAME, tip: (x.FundBaseInfo && x.FundBaseInfo.FTYPE) || '' };
      });
    });
  }

  function bindSearch() {
    var input = $('[data-q-sim-search]');
    var box = $('[data-q-sim-suggest]');
    if (!input || !box) return;
    var timer = null;
    function close() { box.hidden = true; box.innerHTML = ''; }
    input.addEventListener('input', function () {
      var q = input.value.trim();
      clearTimeout(timer);
      if (!q) { close(); return; }
      timer = setTimeout(function () {
        searchSuggest(q, state.mode).then(function (list) {
          if (!list.length) {
            box.innerHTML = '<div class="q-sug-empty">没找到「' + esc(q) + '」，换个关键词或直接输入代码。</div>';
            box.hidden = false;
            return;
          }
          box.innerHTML = list.map(function (x) {
            return '<button type="button" class="q-sug" data-q-sim-add="' + esc(x.key) + '" data-q-sim-addname="' + esc(x.name) + '">' +
              '<span class="q-code">' + esc(x.key.split('.').pop()) + '</span>' + esc(x.name) +
              (x.tip ? '<i>' + esc(x.tip) + '</i>' : '') + '</button>';
          }).join('');
          box.hidden = false;
        }).catch(function () {
          box.innerHTML = '<div class="q-sug-empty">搜索接口暂时不可用，稍后再试。</div>';
          box.hidden = false;
        });
      }, 350);
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-sim-add]');
      if (!b) return;
      state.key = b.dataset.qSimAdd;
      state.name = b.dataset.qSimAddname;
      state.date = '';
      input.value = '';
      close();
      save();
      run();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-q-sim-root] .q-search-wrap')) close();
    });
  }

  function pickDefault() {
    if (state.mode === 'stock') {
      var w = API.watchSnapshot ? API.watchSnapshot() : [];
      var ids = API.allIds ? API.allIds() : [];
      var id = w[0] || ids[0] || '';
      state.key = id;
      state.name = id ? API.nameOf(id) : '';
    } else {
      var rows = API.fundRowsSnapshot ? API.fundRowsSnapshot() : [];
      state.key = rows.length ? rows[0].FCODE : '';
      state.name = rows.length ? (API.fundNameOf ? API.fundNameOf(rows[0].FCODE, rows[0].SHORTNAME) : rows[0].SHORTNAME) : '';
    }
    state.date = '';
  }

  function bind() {
    var root = $('[data-q-sim-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var mode = e.target.closest('[data-q-sim-mode]');
      if (mode) {
        state.mode = mode.dataset.qSimMode;
        pickDefault();
        save();
        syncControls();
        run();
        return;
      }
      var plan = e.target.closest('[data-q-sim-plan]');
      if (plan) {
        state.plan = plan.dataset.qSimPlan;
        save();
        syncControls();
        run();
        return;
      }
      if (e.target.closest('[data-q-sim-run]')) { run(); return; }
      if (e.target.closest('[data-q-sim-first]')) { pickDefault(); save(); run(); return; }
      if (e.target.closest('[data-q-sim-rank-btn]')) { renderRank(); return; }
      var rs = e.target.closest('[data-q-rank-sort]');
      if (rs) { rankState.sort = rs.dataset.qRankSort; paintRank(); return; }
      var rk = e.target.closest('[data-q-rank-kind]');
      if (rk) { rankState.kind = rk.dataset.qRankKind; paintRank(); return; }
      var pick = e.target.closest('[data-q-sim-pick]');
      if (pick) {
        state.mode = pick.dataset.qSimKind === 'fund' ? 'fund' : 'stock';
        state.key = pick.dataset.qSimPick;
        state.name = state.mode === 'fund'
          ? (API.fundNameOf ? API.fundNameOf(state.key, '') : state.key)
          : API.nameOf(state.key);
        state.date = '';
        save();
        syncControls();
        run();
        var res = $('[data-q-sim-result]');
        if (res && res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    var amt = $('[data-q-sim-amount]');
    if (amt) {
      amt.addEventListener('change', function () {
        var v = Number(amt.value);
        state.amount = isFinite(v) && v > 0 ? v : 10000;
        amt.value = state.amount;
        save();
        run();
      });
    }
    var dt = $('[data-q-sim-date]');
    if (dt) {
      dt.addEventListener('change', function () {
        if (dt.value) { state.date = dt.value; save(); run(); }
      });
    }
    bindSearch();
  }

  function boot() {
    if (!$('[data-q-sim-root]')) return;
    var saved = storeGet('quantSim', null);
    if (saved && typeof saved === 'object') {
      state.mode = saved.mode === 'fund' ? 'fund' : 'stock';
      state.key = saved.key || '';
      state.name = saved.name || '';
      state.date = saved.date || '';
      state.amount = Number(saved.amount) > 0 ? Number(saved.amount) : 10000;
      state.plan = saved.plan === 'dca' ? 'dca' : 'lump';
    }
    if (!state.key) pickDefault();
    bind();
    syncControls();
    renderTarget();
    run();
    /* 行情和净值是异步到的，晚一点再刷一次 */
    setTimeout(function () { if (!state.key) { pickDefault(); syncControls(); run(); } }, 5000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
