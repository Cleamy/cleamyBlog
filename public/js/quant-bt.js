/* 策略回测：把「双均线 / 突破 / RSI / 动量」这几条公开规则放到历史数据上跑一遍，
 * 和买入持有对比。依赖 quant.js 的 window.QuantAPI 与 quant-recs.js 的 window.QuantEnhance。
 * 全部在浏览器本地计算，回测结果不代表未来收益，不构成任何投资建议。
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

  var STRATS = [
    ['ma', '双均线金叉', '快线上穿慢线买入，下穿卖出'],
    ['breakout', '突破新高', '收盘创 N 日新高买入，跌破 M 日均线卖出'],
    ['rsi', 'RSI 超卖超买', 'RSI 低于下限买入，高于上限卖出'],
    ['mom', '动量轮动', '近 N 日收益为正就持有，为负就空仓'],
    ['hold', '买入持有', '一直满仓不动，作为对照'],
  ];
  var RANGES = [['250', '近 250 日'], ['500', '近 500 日'], ['0', '全部历史']];

  var state = {
    mode: 'stock',
    key: '',
    name: '',
    strat: 'ma',
    a: 5,
    b: 20,
    fee: 0.0003,
    cash: 100000,
    range: '250',
  };

  function loadSeries(key, mode) {
    if (!key) return Promise.resolve(null);
    if (mode === 'stock') {
      return API.fetchHist(key).then(function (bars) {
        bars = bars || [];
        if (bars.length < 30) return null;
        return { name: API.nameOf(key), pts: bars.map(function (b) { return { d: b.d, v: b.c }; }) };
      }).catch(function () { return null; });
    }
    if (!ENH.fetchFundFull) return Promise.resolve(null);
    return ENH.fetchFundFull(key).then(function (full) {
      if (!full || !full.nav || full.nav.length < 30) return null;
      var K = full.nav[0].ac != null ? 'ac' : 'v';
      return {
        name: API.fundNameOf ? API.fundNameOf(key, full.name) : (full.name || key),
        pts: full.nav.map(function (p) { return { d: p.d, v: p[K] }; }),
      };
    }).catch(function () { return null; });
  }

  /* ————————————————— 指标 ————————————————— */
  function smaAt(vals, i, win) {
    if (i + 1 < win) return null;
    var s = 0;
    for (var j = i - win + 1; j <= i; j++) s += vals[j];
    return s / win;
  }
  function rsiAt(vals, i, period) {
    if (i < period) return null;
    var up = 0;
    var dn = 0;
    for (var j = i - period + 1; j <= i; j++) {
      var d = vals[j] - vals[j - 1];
      if (d > 0) up += d; else dn -= d;
    }
    if (dn === 0) return 100;
    var rs = (up / period) / (dn / period);
    return 100 - 100 / (1 + rs);
  }
  function highAt(vals, i, win) {
    if (i + 1 < win) return null;
    var m = -Infinity;
    for (var j = i - win + 1; j <= i; j++) if (vals[j] > m) m = vals[j];
    return m;
  }

  /* 每根 K 线给出 1 买入 / -1 卖出 / 0 不动 */
  function signals(pts, opt) {
    var vals = pts.map(function (p) { return p.v; });
    var out = [];
    var a = Math.max(2, Math.round(opt.a));
    var b = Math.max(2, Math.round(opt.b));
    if (opt.strat === 'ma') b = Math.max(a + 1, b);
    for (var i = 0; i < pts.length; i++) {
      var s = 0;
      if (opt.strat === 'ma') {
        var f = smaAt(vals, i, a);
        var sl = smaAt(vals, i, b);
        var pf = smaAt(vals, i - 1, a);
        var psl = smaAt(vals, i - 1, b);
        if (f != null && sl != null && pf != null && psl != null) {
          if (pf <= psl && f > sl) s = 1;
          else if (pf >= psl && f < sl) s = -1;
        }
      } else if (opt.strat === 'breakout') {
        var hi = highAt(vals, i - 1, a);
        var ma = smaAt(vals, i, b);
        if (hi != null && vals[i] > hi) s = 1;
        else if (ma != null && vals[i] < ma) s = -1;
      } else if (opt.strat === 'rsi') {
        var r = rsiAt(vals, i, 14);
        if (r != null) {
          if (r < a) s = 1;
          else if (r > b) s = -1;
        }
      } else if (opt.strat === 'mom') {
        if (i >= a) s = vals[i] / vals[i - a] - 1 > 0 ? 1 : -1;
      } else if (opt.strat === 'hold') {
        s = i === 0 ? 1 : 0;
      }
      out.push(s);
    }
    return out;
  }

  /* opt.from / opt.to 可以只回测其中一段；指标都是只看过去的，
     所以信号在整段上算好再切段不会泄露未来，样本内外的对比才公平。 */
  function backtest(pts, opt) {
    var from = Math.max(0, opt.from || 0);
    var to = Math.min(pts.length, opt.to || pts.length);
    var sig = signals(pts, opt);
    if (opt.strat === 'hold') sig[from] = 1;
    var cash = opt.cash;
    var shares = 0;
    var cost = 0;
    var buyD = '';
    var trades = [];
    var equity = [];
    var holdShares = opt.cash / pts[from].v;
    for (var i = from; i < to; i++) {
      var p = pts[i];
      if (sig[i] === 1 && !shares) {
        var spend = cash * (1 - opt.fee);
        shares = spend / p.v;
        cost = cash;
        cash = 0;
        buyD = p.d;
        trades.push({ type: 'buy', d: p.d, v: p.v, amount: cost, pnl: null, hold: 0 });
      } else if (sig[i] === -1 && shares) {
        var got = shares * p.v * (1 - opt.fee);
        var pnl = got - cost;
        var holdDays = Math.round((new Date(p.d) - new Date(buyD)) / 86400000);
        trades.push({ type: 'sell', d: p.d, v: p.v, amount: got, pnl: pnl, hold: holdDays });
        cash = got;
        shares = 0;
      }
      equity.push({ d: p.d, strat: cash + shares * p.v, hold: holdShares * p.v });
    }
    var lastEq = equity[equity.length - 1];
    var lastBar = pts[to - 1];
    /* 收盘还持仓的话，按最后一天的价格记一笔浮动盈亏 */
    var openPnl = null;
    if (shares) {
      openPnl = shares * lastBar.v * (1 - opt.fee) - cost;
      var lb = trades[trades.length - 1];
      if (lb && lb.type === 'buy') {
        lb.pnl = openPnl;
        lb.hold = Math.round((new Date(lastBar.d) - new Date(buyD)) / 86400000);
      }
    }
    var sells = trades.filter(function (t) { return t.type === 'sell'; });
    var wins = sells.filter(function (t) { return t.pnl > 0; }).length;
    var peak = -Infinity;
    var mdd = 0;
    equity.forEach(function (e) {
      if (e.strat > peak) peak = e.strat;
      var dd = e.strat / peak - 1;
      if (dd < mdd) mdd = dd;
    });
    var rets = [];
    for (var k = 1; k < equity.length; k++) rets.push(equity[k].strat / equity[k - 1].strat - 1);
    var mean = rets.reduce(function (p, q) { return p + q; }, 0) / (rets.length || 1);
    var sd = rets.length > 5
      ? Math.sqrt(rets.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0) / (rets.length - 1))
      : null;
    var spanDays = (new Date(lastBar.d) - new Date(pts[from].d)) / 86400000;
    var total = lastEq.strat / opt.cash - 1;
    var holdTotal = lastEq.hold / opt.cash - 1;
    return {
      equity: equity,
      trades: trades,
      final: lastEq.strat,
      total: total * 100,
      ann: spanDays >= 30 ? (Math.pow(1 + total, 365 / spanDays) - 1) * 100 : null,
      holdTotal: holdTotal * 100,
      holdAnn: spanDays >= 30 ? (Math.pow(1 + holdTotal, 365 / spanDays) - 1) * 100 : null,
      mdd: mdd * 100,
      vol: sd == null ? null : sd * Math.sqrt(244) * 100,
      sharpe: sd && sd > 0 ? (mean * 244 - 0.02) / (sd * Math.sqrt(244)) : null,
      tradeCount: sells.length,
      winRate: sells.length ? wins / sells.length * 100 : null,
      open: !!shares,
      openPnl: openPnl,
      spanDays: spanDays,
      from: pts[from].d,
      to: lastBar.d,
    };
  }

  /* ————————————————— 图 ————————————————— */
  function chart(rows, w, h) {
    var padL = 8, padR = 60, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    var all = [];
    rows.forEach(function (r) { all.push(r.strat, r.hold); });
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
      return '<polyline fill="none" stroke="' + color + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="4 4"' : '') +
        ' points="' + rows.map(function (r, i) { return X(i).toFixed(1) + ',' + Y(r[key]).toFixed(1); }).join(' ') + '"/>';
    }
    var ticks = [0, Math.floor(rows.length / 2), rows.length - 1].map(function (i) {
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 5) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === rows.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') +
        '>' + esc(rows[i].d) + '</text>';
    }).join('');
    function tip(key, name, color) {
      return {
        name: name, color: color, dec: 2, pre: '¥',
        pts: rows.map(function (r, i) {
          return [Number(X(i).toFixed(1)), Number(Y(r[key]).toFixed(1)), r.d, Number(r[key].toFixed(2)),
            '相对本金 ' + ((r[key] / rows[0][key] - 1) * 100 >= 0 ? '+' : '') + ((r[key] / rows[0][key] - 1) * 100).toFixed(2) + '%'];
        }),
      };
    }
    var series = [tip('strat', '策略', '#c0392b'), tip('hold', '买入持有', '#2980b9')];
    return '<div class="q-cmp-legend"><span><i style="background:#c0392b"></i>策略</span>' +
      '<span><i style="background:#2980b9"></i>买入持有</span></div>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="策略回测净值曲线"' +
      (API.chartAttr ? API.chartAttr(series, w, h) : '') + '>' + grid +
      line('hold', '#2980b9', true) + line('strat', '#c0392b') + ticks + '</svg>';
  }

  /* ————————————————— 稳健性检验 ————————————————— */
  var GRIDS = {
    ma: { rowLabel: '快线', colLabel: '慢线', rows: [3, 5, 8, 10, 15, 20], cols: [20, 30, 40, 60, 80, 120] },
    breakout: { rowLabel: '新高窗口', colLabel: '跌破均线', rows: [10, 20, 30, 40, 60], cols: [5, 10, 20, 30, 60] },
    rsi: { rowLabel: '低于买入', colLabel: '高于卖出', rows: [20, 25, 30, 35, 40], cols: [60, 65, 70, 75, 80] },
    mom: { rowLabel: '动量窗口', colLabel: '', rows: [5, 10, 20, 40, 60, 120], cols: null },
  };

  function heatTd(v, cls2) {
    if (v == null) return '<td class="q-num q-na">--</td>';
    var a = Math.min(1, Math.abs(v) / 25);
    var bg = v >= 0 ? 'rgba(192,57,43,' + (0.08 + a * 0.5).toFixed(2) + ')' : 'rgba(30,132,73,' + (0.08 + a * 0.5).toFixed(2) + ')';
    return '<td class="q-num ' + (cls2 || '') + '" style="background:' + bg + '">' + (v >= 0 ? '+' : '') + v.toFixed(1) + '</td>';
  }

  function runOpt(pts, opt, over) {
    var o = { strat: opt.strat, a: opt.a, b: opt.b, fee: opt.fee, cash: opt.cash, from: 0, to: pts.length };
    Object.keys(over || {}).forEach(function (k) { o[k] = over[k]; });
    return backtest(pts, o);
  }

  function robustHtml(pts, opt) {
    var html = '<h4 class="q-fd-h mt-4">稳健性检验</h4>';
    var cut = Math.floor(pts.length * 0.7);
    if (cut >= 40 && pts.length - cut >= 40) {
      var a = runOpt(pts, opt, { from: 0, to: cut });
      var b = runOpt(pts, opt, { from: cut, to: pts.length });
      html += '<p class="q-note">同一套参数先在前 70% 的行情里跑（样本内），再在后 30% 里跑（样本外）。' +
        '样本外还能跑赢，才说明这套参数不是对着历史调出来的。</p>' +
        '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
        '<th>区间</th><th>策略收益</th><th>买入持有</th><th>超额</th><th>最大回撤</th><th>交易次数</th></tr></thead><tbody>' +
        [['样本内（前 70%）', a], ['样本外（后 30%）', b]].map(function (row) {
          var r = row[1];
          var exc = r.total - r.holdTotal;
          return '<tr><td>' + row[0] + '<i class="q-ev-w">' + esc(r.from) + ' → ' + esc(r.to) + '</i></td>' +
            '<td class="q-num ' + cls(r.total) + '">' + sign(r.total) + '%</td>' +
            '<td class="q-num ' + cls(r.holdTotal) + '">' + sign(r.holdTotal) + '%</td>' +
            '<td class="q-num ' + cls(exc) + '">' + sign(exc) + ' 个点</td>' +
            '<td class="q-num q-down">' + r.mdd.toFixed(1) + '%</td>' +
            '<td class="q-num">' + r.tradeCount + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    var g = GRIDS[opt.strat];
    if (g) {
      var cells = [];
      var beat = 0;
      var total = 0;
      var best = null;
      var worst = null;
      g.rows.forEach(function (ra) {
        var row = [];
        (g.cols || [null]).forEach(function (cb) {
          if (opt.strat === 'ma' && cb != null && cb <= ra) { row.push(null); return; }
          if (opt.strat === 'rsi' && cb != null && cb <= ra) { row.push(null); return; }
          var r = runOpt(pts, opt, { a: ra, b: cb == null ? opt.b : cb });
          var exc = r.total - r.holdTotal;
          total++;
          if (exc > 0) beat++;
          if (!best || exc > best.exc) best = { a: ra, b: cb, exc: exc };
          if (!worst || exc < worst.exc) worst = { a: ra, b: cb, exc: exc };
          row.push({ exc: exc, cur: ra === opt.a && (cb == null || cb === opt.b) });
        });
        cells.push({ ra: ra, row: row });
      });
      html += '<p class="q-note mt-3">参数敏感性：把两个参数换成各种常见取值各跑一遍，格子里是<strong>相对买入持有的超额收益</strong>（红正绿负）。' +
        '看的是「有多少比例的组合能跑赢」，而不是最好的那一格——最好那一格往往只是运气。</p>' +
        '<div class="q-table-wrap"><table class="q-table q-month"><thead><tr><th>' + esc(g.rowLabel) + ' ＼ ' + esc(g.colLabel || '—') + '</th>' +
        (g.cols || ['']).map(function (c) { return '<th>' + (c == null ? '结果' : c) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
        cells.map(function (c) {
          return '<tr><td class="q-code">' + c.ra + '</td>' + c.row.map(function (x) {
            return heatTd(x ? x.exc : null, x && x.cur ? 'q-bt-cur' : '');
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>' +
        '<div class="q-d-grid q-d-grid-6 mt-2">' + [
          ['跑赢买入持有', beat + ' / ' + total + ' 组（' + (total ? (beat / total * 100).toFixed(0) : '--') + '%）', beat * 2 >= total ? 'q-up' : 'q-down'],
          ['最好的一组', best ? g.rowLabel + ' ' + best.a + (best.b != null ? ' / ' + g.colLabel + ' ' + best.b : '') + '：' + sign(best.exc) + ' 个点' : '--', 'q-up'],
          ['最差的一组', worst ? g.rowLabel + ' ' + worst.a + (worst.b != null ? ' / ' + g.colLabel + ' ' + worst.b : '') + '：' + sign(worst.exc) + ' 个点' : '--', 'q-down'],
        ].map(function (it) {
          return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
        }).join('') + '</div>';
    }

    var fees = [0, 0.001, 0.002, 0.003, 0.005];
    html += '<p class="q-note mt-3">手续费敏感性：同一套参数只改手续费。交易越频繁，这一栏掉得越快。</p>' +
      '<div class="q-table-wrap"><table class="q-table"><thead><tr><th>每次手续费</th><th>策略收益</th><th>超额</th><th>交易次数</th></tr></thead><tbody>' +
      fees.map(function (f) {
        var r = runOpt(pts, opt, { fee: f });
        var exc = r.total - r.holdTotal;
        return '<tr' + (f === opt.fee ? ' class="q-bt-cur"' : '') + '><td class="q-num">' + (f * 100).toFixed(2) + '%' +
          (f === opt.fee ? '（当前）' : '') + '</td>' +
          '<td class="q-num ' + cls(r.total) + '">' + sign(r.total) + '%</td>' +
          '<td class="q-num ' + cls(exc) + '">' + sign(exc) + ' 个点</td>' +
          '<td class="q-num">' + r.tradeCount + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="q-note mt-2"><strong>历史回测不代表未来收益，参数只是常见设置而不是推荐参数，也不构成任何投资建议</strong>。</p>';
    return html;
  }

  /* ————————————————— 界面 ————————————————— */
  function save() { storeSet('quantBt', state); }

  function syncControls() {
    $$('[data-q-bt-mode]').forEach(function (b) {
      var on = b.dataset.qBtMode === state.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var st = $('[data-q-bt-strat]');
    if (st) st.value = state.strat;
    var a = $('[data-q-bt-a]');
    if (a) a.value = state.a;
    var b = $('[data-q-bt-b]');
    if (b) b.value = state.b;
    var fee = $('[data-q-bt-fee]');
    if (fee) fee.value = state.fee;
    var cash = $('[data-q-bt-cash]');
    if (cash) cash.value = state.cash;
    var rg = $('[data-q-bt-range]');
    if (rg) rg.value = state.range;
    var search = $('[data-q-bt-search]');
    if (search) search.placeholder = state.mode === 'stock' ? '搜股票 / 指数名称或代码' : '搜基金名称或代码';
    var la = $('[data-q-bt-a-label]');
    var lb = $('[data-q-bt-b-label]');
    var hint = $('[data-q-bt-strat-hint]');
    var meta = STRATS.filter(function (s) { return s[0] === state.strat; })[0];
    if (hint && meta) hint.textContent = meta[2];
    if (state.strat === 'ma') { if (la) la.textContent = '快线（日）'; if (lb) lb.textContent = '慢线（日）'; }
    else if (state.strat === 'breakout') { if (la) la.textContent = '新高窗口（日）'; if (lb) lb.textContent = '跌破均线（日）'; }
    else if (state.strat === 'rsi') { if (la) la.textContent = '低于买入'; if (lb) lb.textContent = '高于卖出'; }
    else if (state.strat === 'mom') { if (la) la.textContent = '动量窗口（日）'; if (lb) lb.textContent = '（不用）'; }
    else { if (la) la.textContent = '（不用）'; if (lb) lb.textContent = '（不用）'; }
  }

  function renderTarget() {
    var box = $('[data-q-bt-target]');
    if (!box) return;
    box.innerHTML = state.key
      ? '<span class="q-cmp-sel-title">已选标的</span><span class="q-cmp-sel"><i style="background:#c0392b"></i>' +
        esc(state.name || state.key) + '　<span class="q-code">' + esc(state.key.split('.').pop()) + '</span></span>'
      : '<span class="q-na">还没选标的：在上面搜索框里输入名称或代码，或者点「用自选第一只」。</span>';
  }

  function run() {
    var box = $('[data-q-bt-result]');
    if (!box) return;
    renderTarget();
    if (!state.key) { box.innerHTML = '<div class="q-na">先选一个标的再回测。</div>'; return; }
    box.innerHTML = '<div class="q-na">正在回测…</div>';
    var keep = state.key + '|' + state.mode;
    loadSeries(state.key, state.mode).then(function (s) {
      if (keep !== state.key + '|' + state.mode) return;
      if (!s) { box.innerHTML = '<div class="q-na">这只标的的历史数据不够（至少要 30 个交易日），换一个试试。</div>'; return; }
      var n = Number(state.range);
      var pts = n > 0 ? s.pts.slice(-n) : s.pts.slice();
      if (pts.length < 30) { box.innerHTML = '<div class="q-na">这个区间里的数据点太少，把区间放宽一点。</div>'; return; }
      var opt = { strat: state.strat, a: state.a, b: state.b, fee: state.fee, cash: state.cash };
      var r = backtest(pts, opt);
      var items = [
        ['策略期末', '¥' + fmt(r.final, 2), ''],
        ['策略总收益', sign(r.total) + '%', cls(r.total)],
        ['策略年化', r.ann == null ? '--' : sign(r.ann) + '%', r.ann == null ? '' : cls(r.ann)],
        ['买入持有', sign(r.holdTotal) + '%', cls(r.holdTotal)],
        ['超额收益', sign(r.total - r.holdTotal) + ' 个点', cls(r.total - r.holdTotal)],
        ['最大回撤', r.mdd.toFixed(2) + '%', 'q-down'],
        ['年化波动', r.vol == null ? '--' : r.vol.toFixed(1) + '%', ''],
        ['夏普', r.sharpe == null ? '--' : r.sharpe.toFixed(2), cls(r.sharpe)],
        ['完整交易', r.tradeCount + ' 次', ''],
        ['胜率', r.winRate == null ? '--' : r.winRate.toFixed(0) + '%', ''],
      ];
      var tradeRows = r.trades;
      box.innerHTML =
        '<div class="q-sim-sum"><span class="q-sim-tag">' + esc((STRATS.filter(function (x) { return x[0] === state.strat; })[0] || [])[1] || '') + '</span>' +
        '<b>' + esc(s.name) + '</b>　' + esc(r.from) + ' → ' + esc(r.to) + '（' + Math.round(r.spanDays) + ' 天，本金 ¥' + fmt(state.cash, 0) + '）</div>' +
        '<div class="q-d-grid q-d-grid-6 mt-2">' + items.map(function (it) {
          return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
        }).join('') + '</div>' +
        '<div class="mt-3">' + chart(r.equity, 720, 280) + '</div>' +
        '<h4 class="q-fd-h mt-4">交易明细</h4>' +
        (tradeRows.length
          ? '<div class="q-table-wrap"><table class="q-table"><thead><tr><th>方向</th><th>日期</th><th>价格</th><th>金额</th><th>盈亏</th><th>持有天数</th></tr></thead><tbody>' +
            tradeRows.slice().reverse().slice(0, 60).map(function (t, i) {
              var openRow = r.open && i === 0 && t.type === 'buy';
              return '<tr><td class="' + (t.type === 'buy' ? 'q-up' : 'q-down') + '">' +
                (t.type === 'buy' ? (openRow ? '买入·持有中' : '买入') : '卖出') + '</td>' +
                '<td class="q-code">' + esc(t.d) + '</td>' +
                '<td class="q-num">' + fmt(t.v, 3) + '</td>' +
                '<td class="q-num">¥' + fmt(t.amount, 0) + '</td>' +
                '<td class="q-num ' + (t.pnl == null ? '' : cls(t.pnl)) + '">' + (t.pnl == null ? '--' : (t.pnl >= 0 ? '+' : '') + '¥' + fmt(t.pnl, 0)) + '</td>' +
                '<td class="q-num">' + (t.hold || '--') + '</td></tr>';
            }).join('') + '</tbody></table></div>'
          : '<div class="q-na">这个区间里一次交易都没有触发，策略等于一直空仓。</div>') +
        robustHtml(pts, opt) +
        '<p class="q-note mt-2">回测按收盘价成交，每次买卖扣 ' + (state.fee * 100).toFixed(2) + '% 手续费，' +
        '没有算滑点、涨跌停和分红除权；参数是公开的常见设置，不是推荐参数。' +
        '<strong>历史回测不代表未来收益，也不构成任何投资建议</strong>。</p>';
    });
  }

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
    var input = $('[data-q-bt-search]');
    var box = $('[data-q-bt-suggest]');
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
            return '<button type="button" class="q-sug" data-q-bt-add="' + esc(x.key) + '" data-q-bt-addname="' + esc(x.name) + '">' +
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
      var b = e.target.closest('[data-q-bt-add]');
      if (!b) return;
      state.key = b.dataset.qBtAdd;
      state.name = b.dataset.qBtAddname;
      input.value = '';
      close();
      save();
      run();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-q-bt-root] .q-search-wrap')) close();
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
  }

  function bind() {
    var root = $('[data-q-bt-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var mode = e.target.closest('[data-q-bt-mode]');
      if (mode) {
        state.mode = mode.dataset.qBtMode;
        pickDefault();
        save();
        syncControls();
        run();
        return;
      }
      if (e.target.closest('[data-q-bt-run]')) { run(); return; }
      if (e.target.closest('[data-q-bt-first]')) { pickDefault(); save(); run(); return; }
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-q-bt-strat]')) {
        state.strat = t.value;
        if (state.strat === 'rsi') { state.a = 30; state.b = 70; }
        else if (state.strat === 'ma') { state.a = 5; state.b = 20; }
        else if (state.strat === 'breakout') { state.a = 20; state.b = 10; }
        else if (state.strat === 'mom') { state.a = 20; state.b = 20; }
      } else if (t.matches('[data-q-bt-a]')) { state.a = Number(t.value) || 5; }
      else if (t.matches('[data-q-bt-b]')) { state.b = Number(t.value) || 20; }
      else if (t.matches('[data-q-bt-fee]')) { state.fee = Math.max(0, Number(t.value) || 0); }
      else if (t.matches('[data-q-bt-cash]')) { state.cash = Math.max(1000, Number(t.value) || 100000); }
      else if (t.matches('[data-q-bt-range]')) { state.range = t.value; }
      else return;
      save();
      syncControls();
      run();
    });
    bindSearch();
  }

  function boot() {
    if (!$('[data-q-bt-root]')) return;
    var saved = storeGet('quantBt', null);
    if (saved && typeof saved === 'object') {
      state.mode = saved.mode === 'fund' ? 'fund' : 'stock';
      state.key = saved.key || '';
      state.name = saved.name || '';
      state.strat = STRATS.some(function (s) { return s[0] === saved.strat; }) ? saved.strat : 'ma';
      state.a = Number(saved.a) > 0 ? Number(saved.a) : 5;
      state.b = Number(saved.b) > 0 ? Number(saved.b) : 20;
      state.fee = Number(saved.fee) >= 0 ? Number(saved.fee) : 0.0003;
      state.cash = Number(saved.cash) > 0 ? Number(saved.cash) : 100000;
      state.range = saved.range || '250';
    }
    var st = $('[data-q-bt-strat]');
    if (st) st.innerHTML = STRATS.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('');
    var rg = $('[data-q-bt-range]');
    if (rg) rg.innerHTML = RANGES.map(function (r) { return '<option value="' + r[0] + '">' + r[1] + '</option>'; }).join('');
    if (!state.key) pickDefault();
    bind();
    syncControls();
    renderTarget();
    run();
    setTimeout(function () { if (!state.key) { pickDefault(); syncControls(); run(); } }, 5000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
