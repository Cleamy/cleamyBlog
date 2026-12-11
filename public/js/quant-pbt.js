/* 组合回测：把几只标的按等权放在一起，按月/季/半年/年再平衡，和「买了就不动」以及沪深300 对比
 * 依赖 quant.js 的 window.QuantAPI；长历史用 API.fetchLongHist（约五年日线，只放内存）。
 * 全部在浏览器本地计算，回测结果不代表未来收益，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, fmt = API.fmt, cls = API.cls, sign = API.sign;
  var BENCH = '1.000300';
  var ANN = 244;
  var RF = 0.02;
  var MAX = 6;
  var KEY = 'quantPbt';
  var FREQS = [['none', '不再平衡（买了不动）'], ['m', '每月'], ['q', '每季'], ['h', '每半年'], ['y', '每年']];
  var RANGES = [['250', '近 1 年'], ['750', '近 3 年'], ['0', '全部长历史']];

  function $(s, el) { return (el || document).querySelector(s); }
  function storeGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
  }
  function storeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var state = { picks: [], freq: 'q', fee: 0.0003, cash: 100000, range: '750' };

  function longBars(id) {
    if (!API.fetchLongHist) return Promise.resolve(API.histSnapshot(id) || []);
    return API.fetchLongHist(id, 1200).then(function (b) {
      return b && b.length ? b : (API.histSnapshot(id) || []);
    }).catch(function () { return API.histSnapshot(id) || []; });
  }

  function periodKey(d, freq) {
    var y = d.slice(0, 4);
    var m = Number(d.slice(5, 7));
    if (freq === 'm') return d.slice(0, 7);
    if (freq === 'q') return y + 'Q' + Math.ceil(m / 3);
    if (freq === 'h') return y + (m <= 6 ? 'H1' : 'H2');
    if (freq === 'y') return y;
    return '';
  }

  /* 组合模拟：初始等权买入，之后每到新的周期首日按收盘价再平衡回等权 */
  function simulate(dates, C, ids, opt) {
    var n = dates.length;
    var k = ids.length;
    var fee = opt.fee;
    var per = opt.cash / k;
    var sh = {};
    var bh = {};
    var cash = 0;
    var fees = opt.cash * fee;
    ids.forEach(function (id) {
      sh[id] = per * (1 - fee) / C[id][0];
      bh[id] = per * (1 - fee) / C[id][0];
    });
    var equity = [];
    var rebs = [];
    var prev = periodKey(dates[0], opt.freq);
    for (var t = 0; t < n; t++) {
      if (t > 0 && opt.freq !== 'none') {
        var key = periodKey(dates[t], opt.freq);
        if (key !== prev) {
          prev = key;
          var value = cash;
          ids.forEach(function (id) { value += sh[id] * C[id][t]; });
          var tgt = value / k;
          var turn = 0;
          ids.forEach(function (id) {
            var px = C[id][t];
            var cur = sh[id] * px;
            var diff = tgt - cur;
            if (diff > 0) {
              sh[id] += diff * (1 - fee) / px;
              cash -= diff;
              turn += diff;
              fees += diff * fee;
            } else if (diff < 0) {
              var sell = -diff;
              sh[id] -= sell / px;
              cash += sell * (1 - fee);
              turn += sell;
              fees += sell * fee;
            }
          });
          rebs.push({ d: dates[t], value: value, turn: value > 0 ? turn / value * 100 : 0 });
        }
      }
      var v = cash;
      var b = 0;
      ids.forEach(function (id) {
        v += sh[id] * C[id][t];
        b += bh[id] * C[id][t];
      });
      equity.push({ d: dates[t], rb: v, bh: b });
    }
    return { equity: equity, rebs: rebs, fees: fees, sh: sh };
  }

  function metrics(vals) {
    var n = vals.length;
    if (n < 30) return null;
    var rets = [];
    for (var i = 1; i < n; i++) rets.push(vals[i] / vals[i - 1] - 1);
    var mean = rets.reduce(function (p, q) { return p + q; }, 0) / rets.length;
    var sd = Math.sqrt(rets.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0) / (rets.length - 1));
    var peak = -Infinity;
    var mdd = 0;
    vals.forEach(function (v) {
      if (v > peak) peak = v;
      var dd = v / peak - 1;
      if (dd < mdd) mdd = dd;
    });
    var total = vals[n - 1] / vals[0] - 1;
    var ann = Math.pow(1 + total, ANN / rets.length) - 1;
    return {
      total: total * 100,
      ann: ann * 100,
      mdd: mdd * 100,
      vol: sd * Math.sqrt(ANN) * 100,
      sharpe: sd > 0 ? (ann - RF) / (sd * Math.sqrt(ANN)) : null,
    };
  }

  /* ————————————————— 图 ————————————————— */
  function chart(rows, w, h) {
    var padL = 8, padR = 60, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    var all = [];
    rows.forEach(function (r) { all.push(r.rb, r.bh, r.bench); });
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
          var rel = (r[key] / rows[0][key] - 1) * 100;
          return [Number(X(i).toFixed(1)), Number(Y(r[key]).toFixed(1)), r.d, Number(r[key].toFixed(2)),
            '相对本金 ' + (rel >= 0 ? '+' : '') + rel.toFixed(2) + '%'];
        }),
      };
    }
    var series = [tip('rb', '再平衡组合', '#c0392b'), tip('bh', '买了不动', '#2980b9'), tip('bench', '沪深300', '#7f8c8d')];
    return '<div class="q-cmp-legend"><span><i style="background:#c0392b"></i>再平衡组合</span>' +
      '<span><i style="background:#2980b9"></i>买了不动</span>' +
      '<span><i style="background:#7f8c8d"></i>沪深300</span></div>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="组合回测净值曲线"' +
      (API.chartAttr ? API.chartAttr(series, w, h) : '') + '>' + grid +
      line('bench', '#7f8c8d', true) + line('bh', '#2980b9', true) + line('rb', '#c0392b') + ticks + '</svg>';
  }

  /* ————————————————— 界面 ————————————————— */
  function save() { storeSet(KEY, state); }

  function nameOf(p) { return p.name || (API.nameOf ? API.nameOf(p.id) : p.id) || p.id; }

  function renderPicks() {
    var box = $('[data-q-pbt-picks]');
    if (!box) return;
    if (!state.picks.length) {
      box.innerHTML = '<span class="q-na">还没选标的：搜名称或代码加进来（最多 ' + MAX + ' 只），或者点「用自选股」/「用我的持仓」。</span>';
      return;
    }
    box.innerHTML = '<span class="q-cmp-sel-title">已选 ' + state.picks.length + ' / ' + MAX + '</span>' +
      state.picks.map(function (p, i) {
        return '<span class="q-cmp-sel"><i style="background:#c0392b"></i>' + esc(nameOf(p)) +
          '　<span class="q-code">' + esc(p.id.split('.').pop()) + '</span>' +
          '<button type="button" class="q-add" data-q-pbt-del="' + i + '" title="移出">×</button></span>';
      }).join('');
  }

  function syncControls() {
    var f = $('[data-q-pbt-freq]');
    if (f) f.value = state.freq;
    var fee = $('[data-q-pbt-fee]');
    if (fee) fee.value = state.fee;
    var cash = $('[data-q-pbt-cash]');
    if (cash) cash.value = state.cash;
    var rg = $('[data-q-pbt-range]');
    if (rg) rg.value = state.range;
  }

  var busy = null;

  function run() {
    var box = $('[data-q-pbt-result]');
    if (!box) return;
    renderPicks();
    if (state.picks.length < 2) {
      box.innerHTML = '<div class="q-na">至少选 2 只标的才叫组合。</div>';
      return;
    }
    box.innerHTML = '<div class="q-na">正在加载每只标的的长历史（约五年）和沪深300…</div>';
    var ids = state.picks.map(function (p) { return p.id; });
    var token = {};
    busy = token;
    Promise.all(ids.map(longBars).concat([longBars(BENCH)])).then(function (res) {
      if (busy !== token) return;
      var series = {};
      ids.forEach(function (id, i) { series[id] = res[i] || []; });
      series[BENCH] = res[res.length - 1] || [];
      var maps = ids.concat([BENCH]).map(function (id) {
        var m = {};
        (series[id] || []).forEach(function (b) { m[b.d] = b.c; });
        return m;
      });
      var dates = Object.keys(maps[0]).sort().filter(function (d) {
        for (var i = 1; i < maps.length; i++) if (maps[i][d] == null) return false;
        return true;
      });
      if (dates.length < 120) {
        box.innerHTML = '<div class="q-na">这些标的的共同历史太短（至少要半年公共交易日），算不出组合回测。' +
          '常见原因是其中有最近才上市的新股，或者行情接口没返回长历史。</div>';
        return;
      }
      var rn = Number(state.range);
      if (rn > 0 && dates.length > rn) dates = dates.slice(-rn);
      var C = {};
      ids.forEach(function (id, i) { C[id] = dates.map(function (d) { return maps[i][d]; }); });
      var B = dates.map(function (d) { return maps[maps.length - 1][d]; });
      var sim = simulate(dates, C, ids, { freq: state.freq, fee: state.fee, cash: state.cash });
      var benchShares = state.cash / B[0];
      sim.equity.forEach(function (e, i) { e.bench = benchShares * B[i]; });
      var mRb = metrics(sim.equity.map(function (e) { return e.rb; }));
      var mBh = metrics(sim.equity.map(function (e) { return e.bh; }));
      var mBe = metrics(sim.equity.map(function (e) { return e.bench; }));
      var last = sim.equity[sim.equity.length - 1];
      var freqName = (FREQS.filter(function (f) { return f[0] === state.freq; })[0] || [])[1] || '';
      var spanDays = Math.round((new Date(dates[dates.length - 1]) - new Date(dates[0])) / 86400000);
      var avgTurn = sim.rebs.length ? sim.rebs.reduce(function (p, r) { return p + r.turn; }, 0) / sim.rebs.length : null;

      function row(label, m) {
        if (!m) return '<tr><td>' + label + '</td><td class="q-num q-na" colspan="5">数据不够</td></tr>';
        return '<tr><td>' + label + '</td>' +
          '<td class="q-num ' + cls(m.total) + '">' + sign(m.total) + '%</td>' +
          '<td class="q-num ' + cls(m.ann) + '">' + sign(m.ann) + '%</td>' +
          '<td class="q-num q-down">' + m.mdd.toFixed(1) + '%</td>' +
          '<td class="q-num">' + m.vol.toFixed(1) + '%</td>' +
          '<td class="q-num ' + cls(m.sharpe) + '">' + (m.sharpe == null ? '--' : m.sharpe.toFixed(2)) + '</td>' +
          '</tr>';
      }

      var items = [
        ['期末市值', '¥' + fmt(last.rb, 0), ''],
        ['再平衡次数', sim.rebs.length + ' 次', ''],
        ['平均换手', avgTurn == null ? '--' : avgTurn.toFixed(1) + '%', ''],
        ['累计手续费', '¥' + fmt(sim.fees, 0), ''],
        ['再平衡 vs 不动', mRb && mBh ? sign(mRb.total - mBh.total) + ' 个点' : '--', mRb && mBh ? cls(mRb.total - mBh.total) : ''],
        ['再平衡 vs 沪深300', mRb && mBe ? sign(mRb.total - mBe.total) + ' 个点' : '--', mRb && mBe ? cls(mRb.total - mBe.total) : ''],
      ];

      var html = '<div class="q-sim-sum"><span class="q-sim-tag">等权 · ' + esc(freqName) + '</span>' +
        '<b>' + state.picks.length + ' 只</b>　' + esc(dates[0]) + ' → ' + esc(dates[dates.length - 1]) +
        '（' + spanDays + ' 天，本金 ¥' + fmt(state.cash, 0) + '）</div>' +
        '<div class="q-d-grid q-d-grid-6 mt-2">' + items.map(function (it) {
          return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
        }).join('') + '</div>' +
        '<div class="mt-3">' + chart(sim.equity, 720, 280) + '</div>' +
        '<h4 class="q-fd-h mt-4">三种做法对比</h4>' +
        '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
        '<th>做法</th><th>总收益</th><th>年化</th><th>最大回撤</th><th>年化波动</th><th>夏普</th></tr></thead><tbody>' +
        row('等权再平衡（' + esc(freqName) + '）', mRb) +
        row('等权买了不动', mBh) +
        row('沪深300', mBe) +
        '</tbody></table></div>' +
        '<p class="q-note mt-2">三条线用的是同一笔本金、同一段区间。再平衡本身不创造收益，它的作用是「涨多了卖掉、跌多了补回来」，' +
        '所以在来回震荡的行情里它通常更稳，在单边上涨里它反而会跑输不动的那条。' +
        '换手越高，手续费吃掉的越多。</p>';

      html += '<h4 class="q-fd-h mt-4">单只表现（同一区间）</h4>' +
        '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
        '<th>名称</th><th>区间涨跌</th><th>期末权重</th><th class="q-hide-sm">相对组合</th></tr></thead><tbody>';
      ids.forEach(function (id, i) {
        var r = (C[id][C[id].length - 1] / C[id][0] - 1) * 100;
        var wgt = last.rb > 0 ? sim.sh[id] * C[id][C[id].length - 1] / last.rb * 100 : null;
        html += '<tr><td>' + esc(nameOf(state.picks[i])) + '<i class="q-ev-w">' + esc(id.split('.').pop()) + '</i></td>' +
          '<td class="q-num ' + cls(r) + '">' + sign(r) + '%</td>' +
          '<td class="q-num">' + (wgt == null ? '--' : wgt.toFixed(1) + '%') + '</td>' +
          '<td class="q-num q-hide-sm ' + cls(mRb ? r - mRb.total : null) + '">' +
          (mRb ? sign(r - mRb.total) + ' 个点' : '--') + '</td></tr>';
      });
      html += '</tbody></table></div>';

      if (sim.rebs.length) {
        html += '<h4 class="q-fd-h mt-4">再平衡明细（最近 ' + Math.min(24, sim.rebs.length) + ' 次）</h4>' +
          '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
          '<th>日期</th><th>组合市值</th><th>换手率</th></tr></thead><tbody>' +
          sim.rebs.slice(-24).reverse().map(function (r) {
            return '<tr><td class="q-code">' + esc(r.d) + '</td>' +
              '<td class="q-num">¥' + fmt(r.value, 0) + '</td>' +
              '<td class="q-num">' + r.turn.toFixed(1) + '%</td></tr>';
          }).join('') + '</tbody></table></div>';
      }

      html += '<p class="q-note mt-2">按收盘价成交，买卖都扣 ' + (state.fee * 100).toFixed(2) + '% 手续费，' +
        '没有算滑点、涨跌停、分红和拆股；长历史来自公开日线且未复权。' +
        '<strong>历史回测不代表未来收益，也不构成任何投资建议</strong>。</p>';
      box.innerHTML = html;
    }).catch(function () {
      if (busy !== token) return;
      box.innerHTML = '<div class="q-na">行情接口暂时不可用，组合回测跑不起来，稍后再试。</div>';
    });
  }

  function addPick(id, name) {
    if (!id) return;
    if (state.picks.some(function (p) { return p.id === id; })) return;
    if (state.picks.length >= MAX) return;
    state.picks.push({ id: id, name: name || (API.nameOf ? API.nameOf(id) : id) });
    save();
    run();
  }

  function suggest(q) {
    var u = 'https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q);
    return API.jsonp(u, 'cb', 12000).then(function (r) {
      var d = (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || [];
      return d.filter(function (x) { return x.QuoteID && x.Name; }).map(function (x) {
        return { key: x.QuoteID, name: x.Name, tip: x.SecurityTypeName || '' };
      });
    });
  }

  function bindSearch() {
    var input = $('[data-q-pbt-search]');
    var box = $('[data-q-pbt-suggest]');
    if (!input || !box) return;
    var timer = null;
    function close() { box.hidden = true; box.innerHTML = ''; }
    input.addEventListener('input', function () {
      var q = input.value.trim();
      clearTimeout(timer);
      if (!q) { close(); return; }
      timer = setTimeout(function () {
        suggest(q).then(function (list) {
          if (!list.length) {
            box.innerHTML = '<div class="q-sug-empty">没找到「' + esc(q) + '」，换个关键词或直接输入代码。</div>';
            box.hidden = false;
            return;
          }
          box.innerHTML = list.map(function (x) {
            return '<button type="button" class="q-sug" data-q-pbt-add="' + esc(x.key) + '" data-q-pbt-addname="' + esc(x.name) + '">' +
              '<span>' + esc(x.name) + '</span><span class="q-code">' + esc(x.key.split('.').pop()) + '</span>' +
              '<span class="q-sug-type">' + esc(x.tip) + '</span></button>';
          }).join('');
          box.hidden = false;
        }).catch(function () {
          box.innerHTML = '<div class="q-sug-empty">搜索接口暂时不可用，稍后再试。</div>';
          box.hidden = false;
        });
      }, 350);
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-pbt-add]');
      if (!b) return;
      input.value = '';
      close();
      addPick(b.dataset.qPbtAdd, b.dataset.qPbtAddname);
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-q-pbt-root] .q-search-wrap')) close();
    });
  }

  function bind() {
    var root = $('[data-q-pbt-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var del = e.target.closest('[data-q-pbt-del]');
      if (del) {
        state.picks.splice(Number(del.dataset.qPbtDel), 1);
        save();
        run();
        return;
      }
      if (e.target.closest('[data-q-pbt-run]')) { run(); return; }
      if (e.target.closest('[data-q-pbt-watch]')) {
        var w = API.watchSnapshot ? API.watchSnapshot() : [];
        state.picks = w.slice(0, MAX).map(function (id) { return { id: id, name: API.nameOf ? API.nameOf(id) : id }; });
        save();
        run();
        return;
      }
      if (e.target.closest('[data-q-pbt-pos]')) {
        var raw = storeGet('quantPos', []);
        state.picks = (Array.isArray(raw) ? raw : []).filter(function (x) { return x && x.id; }).slice(0, MAX)
          .map(function (x) { return { id: String(x.id), name: x.name || '' }; });
        save();
        run();
      }
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-q-pbt-freq]')) state.freq = t.value;
      else if (t.matches('[data-q-pbt-fee]')) state.fee = Math.max(0, Number(t.value) || 0);
      else if (t.matches('[data-q-pbt-cash]')) state.cash = Math.max(1000, Number(t.value) || 100000);
      else if (t.matches('[data-q-pbt-range]')) state.range = t.value;
      else return;
      save();
      syncControls();
      run();
    });
    bindSearch();
  }

  function boot() {
    if (!$('[data-q-pbt-root]')) return;
    var saved = storeGet(KEY, null);
    if (saved && typeof saved === 'object') {
      state.picks = (Array.isArray(saved.picks) ? saved.picks : []).filter(function (p) { return p && p.id; })
        .slice(0, MAX).map(function (p) { return { id: String(p.id), name: p.name || '' }; });
      state.freq = FREQS.some(function (f) { return f[0] === saved.freq; }) ? saved.freq : 'q';
      state.fee = Number(saved.fee) >= 0 ? Number(saved.fee) : 0.0003;
      state.cash = Number(saved.cash) > 0 ? Number(saved.cash) : 100000;
      state.range = RANGES.some(function (r) { return r[0] === saved.range; }) ? saved.range : '750';
    }
    var f = $('[data-q-pbt-freq]');
    if (f) f.innerHTML = FREQS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
    var rg = $('[data-q-pbt-range]');
    if (rg) rg.innerHTML = RANGES.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
    bind();
    syncControls();
    run();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
