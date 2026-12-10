/* 量化对比：把几只股票/指数或几只基金放在一起比曲线和指标
 * 依赖 quant.js 的 window.QuantAPI 与 quant-recs.js 的 window.QuantEnhance。
 * 全部数据在浏览器本地计算，仅做展示，不构成投资建议。
 */
(function () {
  var API = window.QuantAPI;
  var ENH = window.QuantEnhance;
  if (!API) return;

  var esc = API.esc, fmt = API.fmt, pct = API.pct, num = API.num, cls = API.cls, rating = API.rating, ratingCls = API.ratingCls;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }

  var COLORS = ['#c0392b', '#2980b9', '#e67e22', '#1e8449', '#8e44ad', '#16a085'];
  var RANGES = [
    ['7', '近 7 天'], ['14', '近 14 天'], ['30', '近 30 天'], ['90', '近 90 天'],
    ['120', '近 120 天'], ['180', '近 180 天'], ['365', '近 1 年'], ['730', '近 2 年'],
  ];
  var MAX_PICK = 6;
  var state = { mode: 'stock', range: 90, picks: [], loading: false };
  /* 搜索加进来的标的（不在自选/基金清单里也能对比） */
  var extras = { stock: {}, fund: {} };

  function storeGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
  }
  function storeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function baseCandidates() {
    if (state.mode === 'stock') {
      return API.allIds().map(function (id) { return { key: id, name: API.nameOf(id) }; });
    }
    var rows = API.fundRowsSnapshot ? API.fundRowsSnapshot() : [];
    return rows.map(function (r) {
      return { key: r.FCODE, name: API.fundNameOf ? API.fundNameOf(r.FCODE, r.SHORTNAME) : r.SHORTNAME };
    });
  }
  function candidates() {
    var list = baseCandidates();
    var seen = {};
    list.forEach(function (c) { seen[c.key] = 1; });
    Object.keys(extras[state.mode] || {}).forEach(function (k) {
      if (!seen[k]) list.push({ key: k, name: extras[state.mode][k], extra: true });
    });
    return list;
  }

  function defaultPicks() {
    var c = candidates();
    return c.slice(0, Math.min(3, c.length)).map(function (x) { return x.key; });
  }

  function seriesOfStock(key, bars) {
    if (!bars || bars.length < 2) return null;
    var days = state.range;
    var cut = new Date(bars[bars.length - 1].d).getTime() - days * 86400000;
    var sel = bars.filter(function (b) { return new Date(b.d).getTime() >= cut; });
    if (sel.length < 2) sel = bars.slice(-Math.min(bars.length, 5));
    return {
      name: API.nameOf(key),
      pts: sel.map(function (b) { return { d: b.d, v: b.c }; }),
      score: API.scoreOf(API.metricOf(key)),
    };
  }

  /* 取一条序列：[{d:'2026-12-09', v:number}]，按自然日窗口切 */
  function loadSeries(key) {
    var days = state.range;
    if (state.mode === 'stock') {
      var bars = API.histSnapshot(key) || [];
      if (bars.length < 2 && API.fetchHist) {
        return API.fetchHist(key).then(function (b) { return seriesOfStock(key, b || []); });
      }
      return Promise.resolve(seriesOfStock(key, bars));
    }
    if (!ENH || !ENH.fetchFundFull) return Promise.resolve(null);
    return ENH.fetchFundFull(key).then(function (full) {
      if (!full || !full.nav || full.nav.length < 2) return null;
      var nav = full.nav;
      var cutT = nav[nav.length - 1].t - days * 86400000;
      var sel2 = nav.filter(function (p) { return p.t >= cutT; });
      if (sel2.length < 2) sel2 = nav.slice(-Math.min(nav.length, 5));
      var K = sel2[0].ac != null ? 'ac' : 'v';
      return {
        name: API.fundNameOf ? API.fundNameOf(key, full.name) : (full.name || key),
        pts: sel2.map(function (p) { return { d: p.d, v: p[K] }; }),
        score: API.fundScore ? API.fundScore(key) : null,
        rank: API.fundPeriod ? API.fundPeriod(key, '1N') : null,
      };
    }).catch(function () { return null; });
  }

  function stats(pts) {
    if (!pts || pts.length < 2) return null;
    var a = pts[0].v;
    var b = pts[pts.length - 1].v;
    var ret = (b / a - 1) * 100;
    var spanDays = (new Date(pts[pts.length - 1].d) - new Date(pts[0].d)) / 86400000;
    var ann = spanDays >= 7 ? (Math.pow(b / a, 365 / spanDays) - 1) * 100 : null;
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
      ret: ret,
      ann: ann,
      vol: vol,
      mdd: mdd * 100,
      sharpe: ann != null && vol ? (ann - 2) / vol : null,
      winRate: lr.length ? up / lr.length * 100 : null,
      spanDays: spanDays,
      points: pts.length,
    };
  }

  /* 按日期对齐后画叠加曲线（起点统一归一到 100） */
  function overlayChart(list, w, h) {
    var dates = {};
    list.forEach(function (s) { s.pts.forEach(function (p) { dates[p.d] = 1; }); });
    var keys = Object.keys(dates).sort();
    if (keys.length < 2) return '<div class="q-na">数据点太少，画不出对比曲线。</div>';
    var padL = 8, padR = 52, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    var series = list.map(function (s, si) {
      var map = {};
      s.pts.forEach(function (p) { map[p.d] = p.v; });
      var vals = [];
      var last = null;
      keys.forEach(function (k) {
        if (map[k] != null) last = map[k];
        vals.push(last);
      });
      var base = vals.find(function (v) { return v != null; }) || 1;
      var norm = vals.map(function (v) { return v == null ? null : v / base * 100; });
      return { name: s.name, color: COLORS[si % COLORS.length], norm: norm };
    });
    var all = [];
    series.forEach(function (s) { s.norm.forEach(function (v) { if (v != null) all.push(v); }); });
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    var pad = (max - min) * 0.1 || 1;
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i) { return padL + (i / (keys.length - 1)) * iw; }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var gv = min + span * g / 3;
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + gv.toFixed(0) + '</text>';
    }
    var base100 = Y(100);
    grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + base100.toFixed(1) + '" y2="' + base100.toFixed(1) + '" stroke="currentColor" opacity="0.3" stroke-dasharray="3 3"/>';
    var lines = series.map(function (s) {
      var pts = [];
      s.norm.forEach(function (v, i) { if (v != null) pts.push(X(i).toFixed(1) + ',' + Y(v).toFixed(1)); });
      return pts.length > 1
        ? '<polyline fill="none" stroke="' + s.color + '" stroke-width="1.8" points="' + pts.join(' ') + '"/>'
        : '';
    }).join('');
    var ticks = [0, Math.floor(keys.length / 2), keys.length - 1].map(function (i) {
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 5) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === keys.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') +
        '>' + esc(keys[i]) + '</text>';
    }).join('');
    var legend = '<div class="q-cmp-legend">' + series.map(function (s) {
      return '<span><i style="background:' + s.color + '"></i>' + esc(s.name) + '</span>';
    }).join('') + '</div>';
    /* 悬浮/按住提示：同一日期下每条曲线的归一化值 + 原始值 */
    var tipSeries = series.map(function (s, si) {
      var map = {};
      list[si].pts.forEach(function (p) { map[p.d] = p.v; });
      var pts = [];
      keys.forEach(function (k, i) {
        if (s.norm[i] == null) return;
        var raw = map[k];
        pts.push([Number(X(i).toFixed(1)), Number(Y(s.norm[i]).toFixed(1)), k, Number(s.norm[i].toFixed(2)),
          raw == null ? '' : '原始值 ' + fmt(raw, 4) + '（起点 100）']);
      });
      return { name: s.name, color: s.color, dec: 2, pts: pts };
    });
    return legend +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="对比曲线"' +
      (API.chartAttr ? API.chartAttr(tipSeries, w, h) : '') + '>' + grid + lines + ticks + '</svg>' +
      '<p class="q-note">起点统一归一到 100，虚线是 100；纵轴是相对涨跌，不是绝对价格。</p>';
  }

  function render() {
    var picksBox = $('[data-q-cmp-picks]');
    var chart = $('[data-q-cmp-chart]');
    var table = $('[data-q-cmp-table]');
    if (!picksBox || !chart || !table) return;

    $$('[data-q-cmp-mode]').forEach(function (b) {
      var on = b.dataset.qCmpMode === state.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-q-cmp-range]').forEach(function (b) {
      b.classList.toggle('active', Number(b.dataset.qCmpRange) === state.range);
    });

    var cands = candidates();
    var known = {};
    cands.forEach(function (c) { known[c.key] = c.name; });
    state.picks = state.picks.filter(function (k) { return known[k]; });

    picksBox.innerHTML = cands.length
      ? cands.map(function (c) {
          var on = state.picks.indexOf(c.key) >= 0;
          return '<button type="button" class="tool-chip q-cmp-chip' + (on ? ' active is-on' : '') + '" ' +
            'aria-pressed="' + (on ? 'true' : 'false') + '" data-q-cmp-pick="' + esc(c.key) + '">' +
            (on ? '<b class="q-cmp-tick">✓</b>' : '') + esc(c.name) + '</button>';
        }).join('')
      : '<span class="q-na">' + (state.mode === 'stock' ? '还没有可对比的标的，用下面的搜索框直接输入代码或名称添加。' : '基金清单还是空的，用下面的搜索框直接搜基金。') + '</span>';

    var selBox = $('[data-q-cmp-selected]');
    if (selBox) {
      selBox.innerHTML = state.picks.length
        ? '<span class="q-cmp-sel-title">已选 ' + state.picks.length + ' / ' + MAX_PICK + '</span>' +
          state.picks.map(function (k, i) {
            return '<span class="q-cmp-sel"><i style="background:' + COLORS[i % COLORS.length] + '"></i>' +
              esc(known[k] || k) + '<button type="button" data-q-cmp-unpick="' + esc(k) + '" aria-label="移除 ' + esc(known[k] || k) + '">×</button></span>';
          }).join('') +
          '<button type="button" class="tool-btn" data-q-cmp-clear>清空</button>'
        : '<span class="q-na">还没选标的：点上面的名字，或在下面搜索添加（最多 ' + MAX_PICK + ' 个）。</span>';
    }

    if (!state.picks.length) {
      chart.innerHTML = '<div class="q-na">上面点选 2–6 个标的就能开始对比。</div>';
      table.innerHTML = '<tr><td colspan="9" class="q-empty">没有选中任何标的。</td></tr>';
      return;
    }

    chart.innerHTML = '<div class="q-na">正在计算对比曲线…</div>';
    state.loading = true;
    Promise.all(state.picks.map(function (k) { return loadSeries(k); })).then(function (res) {
      state.loading = false;
      var list = res.filter(function (s) { return s && s.pts && s.pts.length >= 2; });
      if (!list.length) {
        chart.innerHTML = '<div class="q-na">选中的标的暂时没有足够的历史数据（K 线或净值接口未返回）。</div>';
        table.innerHTML = '<tr><td colspan="9" class="q-empty">没有可对比的数据。</td></tr>';
        return;
      }
      chart.innerHTML = overlayChart(list, 720, 300);
      var rows = list.map(function (s, i) {
        var st = stats(s.pts);
        var color = COLORS[i % COLORS.length];
        return '<tr>' +
          '<td><span class="q-cmp-dot" style="background:' + color + '"></span>' + esc(s.name) + '</td>' +
          '<td class="q-num ' + cls(st.ret) + '">' + pct(st.ret) + '</td>' +
          '<td class="q-num ' + cls(st.ann) + '">' + (st.ann == null ? '--' : pct(st.ann)) + '</td>' +
          '<td class="q-num">' + (st.vol == null ? '--' : st.vol.toFixed(1) + '%') + '</td>' +
          '<td class="q-num q-down">' + st.mdd.toFixed(2) + '%</td>' +
          '<td class="q-num ' + cls(st.sharpe) + '">' + (st.sharpe == null ? '--' : st.sharpe.toFixed(2)) + '</td>' +
          '<td class="q-num">' + (st.winRate == null ? '--' : st.winRate.toFixed(1) + '%') + '</td>' +
          '<td class="q-num">' + st.points + ' 个</td>' +
          '<td class="q-num q-score ' + ratingCls(s.score) + '">' + (s.score == null ? '--' : s.score + ' · ' + rating(s.score)) + '</td>' +
          '</tr>';
      }).join('');
      table.innerHTML = rows;
    });
  }

  function bind() {
    var root = $('[data-q-cmp-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var mode = e.target.closest('[data-q-cmp-mode]');
      if (mode) {
        state.mode = mode.dataset.qCmpMode;
        state.picks = [];
        storeSet('quantCmpPicks_' + state.mode, []);
        render();
        return;
      }
      var range = e.target.closest('[data-q-cmp-range]');
      if (range) {
        state.range = Number(range.dataset.qCmpRange);
        storeSet('quantCmpRange', state.range);
        render();
        return;
      }
      var pick = e.target.closest('[data-q-cmp-pick]');
      if (pick) { toggle(pick.dataset.qCmpPick); return; }
      var un = e.target.closest('[data-q-cmp-unpick]');
      if (un) { toggle(un.dataset.qCmpUnpick); return; }
      if (e.target.closest('[data-q-cmp-clear]')) {
        state.picks = [];
        storeSet('quantCmpPicks_' + state.mode, state.picks);
        render();
      }
    });
    bindSearch();
  }

  function toggle(key) {
    var i = state.picks.indexOf(key);
    if (i >= 0) state.picks.splice(i, 1);
    else {
      if (state.picks.length >= MAX_PICK) state.picks.shift();
      state.picks.push(key);
    }
    storeSet('quantCmpPicks_' + state.mode, state.picks);
    render();
  }

  /* 搜索添加：股票/指数走东财联想，基金走天天基金联想 */
  function searchSuggest(q) {
    if (state.mode === 'stock') {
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
    var input = $('[data-q-cmp-search]');
    var box = $('[data-q-cmp-suggest]');
    if (!input || !box) return;
    var timer = null;
    function close() { box.hidden = true; box.innerHTML = ''; }
    input.addEventListener('input', function () {
      var q = input.value.trim();
      clearTimeout(timer);
      if (!q) { close(); return; }
      timer = setTimeout(function () {
        searchSuggest(q).then(function (list) {
          if (!list.length) {
            box.innerHTML = '<div class="q-sug-empty">没找到「' + esc(q) + '」，换个关键词或直接输入代码。</div>';
            box.hidden = false;
            return;
          }
          box.innerHTML = list.map(function (x) {
            return '<button type="button" class="q-sug" data-q-cmp-add="' + esc(x.key) + '" data-q-cmp-addname="' + esc(x.name) + '">' +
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
      var b = e.target.closest('[data-q-cmp-add]');
      if (!b) return;
      var key = b.dataset.qCmpAdd;
      extras[state.mode][key] = b.dataset.qCmpAddname;
      storeSet('quantCmpExtra_' + state.mode, extras[state.mode]);
      if (state.picks.indexOf(key) < 0) {
        if (state.picks.length >= MAX_PICK) state.picks.shift();
        state.picks.push(key);
        storeSet('quantCmpPicks_' + state.mode, state.picks);
      }
      input.value = '';
      close();
      render();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.q-cmp-search')) close();
    });
  }

  function boot() {
    if (!$('[data-q-cmp-root]')) return;
    state.range = Number(storeGet('quantCmpRange', 90)) || 90;
    state.mode = storeGet('quantCmpMode', 'stock') === 'fund' ? 'fund' : 'stock';
    extras.stock = storeGet('quantCmpExtra_stock', {}) || {};
    extras.fund = storeGet('quantCmpExtra_fund', {}) || {};
    state.picks = storeGet('quantCmpPicks_' + state.mode, []);
    if (!Array.isArray(state.picks)) state.picks = [];
    bind();
    render();
    /* 基金清单和 K 线都是异步到的，数据到了再刷一次 */
    var n = 0;
    var timer = setInterval(function () {
      n++;
      var ready = state.mode === 'stock'
        ? (API.histSnapshot(API.allIds()[0] || '') || []).length > 1
        : (API.fundRowsSnapshot() || []).length > 0;
      if (ready || n > 12) { clearInterval(timer); render(); }
    }, 3000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
