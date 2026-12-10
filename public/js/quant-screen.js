/* 条件选股：从公开行情榜单里拉一批股票，按估值、市值、涨跌、换手本地筛选排序
 * 依赖 quant.js 的 window.QuantAPI。全部在浏览器本地计算，仅做数据筛选，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, fmt = API.fmt, cls = API.cls, sign = API.sign;

  function $(s, el) { return (el || document).querySelector(s); }

  var BOARDS = [
    ['hs_a', '全 A 股'], ['sh_a', '沪市'], ['sz_a', '深市'], ['cyb', '创业板'], ['kcb', '科创板'],
  ];
  /* 拉取基准：决定先看到哪一批股票；后两位是这一批默认的结果排序 */
  var BASES = [
    ['mktcap', '市值从大到小', 0, 'mcap', 0],
    ['amount', '成交额从大到小', 0, 'amount', 0],
    ['changepercent', '涨幅从高到低', 0, 'chg', 0],
    ['changepercent', '跌幅从大到小', 1, 'chg', 1],
    ['turnoverratio', '换手率从高到低', 0, 'turn', 0],
    ['per', '市盈率从低到高（剔除亏损）', 1, 'pe', 1],
  ];
  var SORTS = [
    ['chg', '涨跌幅', 0], ['chg', '涨跌幅', 1], ['pe', '市盈率', 1], ['pb', '市净率', 1],
    ['mcap', '总市值', 0], ['turn', '换手率', 0], ['amount', '成交额', 0],
    ['trade', '现价', 0],
  ];
  var PRESETS = [
    ['低估值', { pe: [0, 15], pb: [0, 2] }],
    ['大盘蓝筹', { mcap: [1000, null] }],
    ['小盘活跃', { mcap: [null, 100], turn: [3, null] }],
    ['今天大涨', { chg: [5, null] }],
    ['今天大跌', { chg: [null, -5] }],
    ['高换手', { turn: [10, null] }],
  ];
  var FIELDS = [
    ['pe', '市盈率'], ['pb', '市净率'], ['mcap', '总市值（亿）'],
    ['chg', '涨跌幅 %'], ['turn', '换手率 %'],
  ];

  var state = {
    board: 'hs_a',
    base: 0,
    depth: 200,
    sort: 'chg',
    asc: 0,
    kw: '',
    f: { pe: [null, null], pb: [null, null], mcap: [null, null], chg: [null, null], turn: [null, null] },
    rows: [],
    loading: false,
    err: '',
  };
  var cache = {};

  function decodeGbk(buf) {
    try { return new TextDecoder('gbk').decode(buf); } catch (e) { return new TextDecoder('utf-8').decode(buf); }
  }
  function sinaId(sym) {
    if (!sym || sym.indexOf('bj') === 0) return '';
    var m = sym.slice(0, 2);
    var code = sym.slice(2);
    if (m === 'sh') return '1.' + code;
    if (m === 'sz') return '0.' + code;
    return '';
  }
  function num(v) { var x = parseFloat(v); return isFinite(x) ? x : null; }

  function fetchPage(board, sort, asc, page) {
    var url = 'https://vip.stock.finance.sina.com.cn/quotes_service/api/json_v2.php/Market_Center.getHQNodeData' +
      '?page=' + page + '&num=100&sort=' + sort + '&asc=' + asc + '&node=' + board + '&symbol=&_s_r_a=init';
    return fetch(url).then(function (r) { return r.arrayBuffer(); }).then(decodeGbk).then(function (txt) {
      var list = JSON.parse(txt) || [];
      return list.map(function (it) {
        return {
          id: sinaId(it.symbol), symbol: it.code, name: it.name,
          trade: num(it.trade), chg: num(it.changepercent), chgAmt: num(it.pricechange),
          pe: num(it.per), pb: num(it.pb), mcap: num(it.mktcap) == null ? null : num(it.mktcap) / 1e4,
          turn: num(it.turnoverratio), amount: num(it.amount),
        };
      }).filter(function (x) { return x.id && x.trade != null; });
    }).catch(function () { return []; });
  }

  /* 新浪按市盈率升序会把亏损股排在最前面（要翻到二十多页之后才出现正数），
   * 所以先粗扫找到第一页有正市盈率的，再从那一页附近取数，剔掉亏损股重新排。 */
  function fetchLowPe(depth) {
    var probes = [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100];
    var found = 0;
    var chain = Promise.resolve();
    probes.forEach(function (pg) {
      chain = chain.then(function () {
        if (found) return null;
        return fetchPage(state.board, 'per', 1, pg).then(function (list) {
          if (!list.length || list.some(function (r) { return r.pe != null && r.pe > 0; })) found = pg;
          return null;
        });
      });
    });
    return chain.then(function () {
      if (!found) return [];
      var start = Math.max(1, found - 1);
      var need = Math.ceil(depth / 100) + 2;
      var jobs = [];
      for (var i = 0; i < need; i++) jobs.push(fetchPage(state.board, 'per', 1, start + i));
      return Promise.all(jobs).then(function (parts) {
        var seen = {};
        var rows = [];
        parts.forEach(function (list) {
          list.forEach(function (r) {
            if (seen[r.id]) return;
            seen[r.id] = 1;
            rows.push(r);
          });
        });
        return rows.filter(function (r) { return r.pe != null && r.pe > 0; })
          .sort(function (x, y) { return x.pe - y.pe; })
          .slice(0, depth);
      });
    });
  }

  function load() {
    var b = BASES[state.base] || BASES[0];
    var key = state.board + '|' + state.base + '|' + state.depth;
    if (cache[key]) return Promise.resolve(cache[key]);
    var isPer = b[0] === 'per';
    var job = isPer
      ? fetchLowPe(state.depth)
      : Promise.all((function () {
        var pages = Math.max(1, Math.round(state.depth / 100));
        var jobs = [];
        for (var i = 1; i <= pages; i++) jobs.push(fetchPage(state.board, b[0], b[2], i));
        return jobs;
      })()).then(function (parts) {
        var seen = {};
        var rows = [];
        parts.forEach(function (list) {
          list.forEach(function (r) {
            if (seen[r.id]) return;
            seen[r.id] = 1;
            rows.push(r);
          });
        });
        return rows;
      });
    return job.then(function (rows) {
      cache[key] = rows;
      return rows;
    });
  }

  function inRange(v, range) {
    var lo = range[0];
    var hi = range[1];
    if (lo != null && (v == null || v < lo)) return false;
    if (hi != null && (v == null || v > hi)) return false;
    return true;
  }

  function filtered() {
    var kw = state.kw.trim();
    var rows = state.rows.filter(function (r) {
      if (kw && r.name.indexOf(kw) < 0 && String(r.symbol).indexOf(kw) < 0) return false;
      if (!inRange(r.pe, state.f.pe)) return false;
      if (!inRange(r.pb, state.f.pb)) return false;
      if (!inRange(r.mcap, state.f.mcap)) return false;
      if (!inRange(r.chg, state.f.chg)) return false;
      if (!inRange(r.turn, state.f.turn)) return false;
      return true;
    });
    var k = state.sort;
    rows.sort(function (a, b) {
      var av = a[k];
      var bv = b[k];
      if (av == null) return 1;
      if (bv == null) return -1;
      return state.asc ? av - bv : bv - av;
    });
    return rows;
  }

  function big(v) {
    if (v == null || !isFinite(v)) return '--';
    var a = Math.abs(v);
    if (a >= 1e12) return (v / 1e12).toFixed(2) + ' 万亿';
    if (a >= 1e8) return (v / 1e8).toFixed(1) + ' 亿';
    if (a >= 1e4) return (v / 1e4).toFixed(1) + ' 万';
    return String(v);
  }
  function watched(id) { return (API.watchSnapshot ? API.watchSnapshot() : []).indexOf(id) >= 0; }

  function renderFilters() {
    var box = $('[data-q-scr-filters]');
    if (!box) return;
    box.innerHTML = FIELDS.map(function (f) {
      var r = state.f[f[0]];
      return '<div class="q-scr-f"><span>' + f[1] + '</span>' +
        '<input type="number" class="tool-input" data-q-scr-min="' + f[0] + '" placeholder="最小" value="' + (r[0] == null ? '' : r[0]) + '" />' +
        '<i>~</i>' +
        '<input type="number" class="tool-input" data-q-scr-max="' + f[0] + '" placeholder="最大" value="' + (r[1] == null ? '' : r[1]) + '" />' +
        '</div>';
    }).join('') +
      '<div class="q-scr-f"><span>名称 / 代码</span>' +
      '<input type="search" class="tool-input" data-q-scr-kw placeholder="包含关键词" value="' + esc(state.kw) + '" /></div>';
  }

  function renderPresets() {
    var box = $('[data-q-scr-presets]');
    if (!box) return;
    box.innerHTML = '<button type="button" class="tool-chip" data-q-scr-preset="-1">全部条件清空</button>' +
      PRESETS.map(function (p, i) {
        return '<button type="button" class="tool-chip" data-q-scr-preset="' + i + '">' + p[0] + '</button>';
      }).join('');
  }

  function renderTable() {
    var body = $('[data-q-scr-rows]');
    var hint = $('[data-q-scr-hint]');
    if (!body) return;
    if (state.loading) {
      body.innerHTML = '<tr><td colspan="10" class="q-empty">正在拉取行情…</td></tr>';
      if (hint) hint.textContent = '正在拉取 ' + state.depth + ' 只…';
      return;
    }
    if (state.err) {
      body.innerHTML = '<tr><td colspan="10" class="q-empty">' + esc(state.err) + '</td></tr>';
      if (hint) hint.textContent = state.err;
      return;
    }
    var rows = filtered();
    if (hint) {
      hint.textContent = '拉了 ' + state.rows.length + ' 只，筛出 ' + rows.length + ' 只' +
        (rows.length > 200 ? '，只显示前 200 只' : '');
    }
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="10" class="q-empty">没有符合条件的股票，放宽一点条件试试。</td></tr>';
      return;
    }
    body.innerHTML = rows.slice(0, 200).map(function (r) {
      var on = watched(r.id);
      return '<tr data-q-scr-code="' + esc(r.id) + '" data-q-scr-name="' + esc(r.name) + '">' +
        '<td class="q-code">' + esc(r.symbol) + '</td>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td class="q-num">' + fmt(r.trade, 2) + '</td>' +
        '<td class="q-num ' + cls(r.chg) + '">' + sign(r.chg) + '%</td>' +
        '<td class="q-num">' + (r.pe == null || r.pe <= 0 ? '亏损' : r.pe.toFixed(1)) + '</td>' +
        '<td class="q-num q-hide-sm">' + (r.pb == null || r.pb <= 0 ? '--' : r.pb.toFixed(2)) + '</td>' +
        '<td class="q-num">' + (r.mcap == null ? '--' : r.mcap.toFixed(0) + ' 亿') + '</td>' +
        '<td class="q-num q-hide-sm">' + (r.turn == null ? '--' : r.turn.toFixed(2) + '%') + '</td>' +
        '<td class="q-num q-hide-sm">' + big(r.amount) + '</td>' +
        '<td><button type="button" class="q-add ' + (on ? 'is-in' : '') + '" data-q-scr-add="' + esc(r.id) + '" ' +
        'title="' + (on ? '已在自选' : '加入自选股') + '">' + (on ? '✓' : '+') + '</button></td></tr>';
    }).join('');
  }

  function run() {
    state.loading = true;
    state.err = '';
    renderTable();
    load().then(function (rows) {
      state.rows = rows;
      state.loading = false;
      if (!rows.length) state.err = '行情接口暂时没有返回数据，点「拉取并筛选」重试。';
      renderTable();
    });
  }

  function applyBaseSort() {
    var b = BASES[state.base] || BASES[0];
    state.sort = b[3];
    state.asc = b[4];
  }

  function syncControls() {
    var b = $('[data-q-scr-board]');
    if (b) b.value = state.board;
    var bs = $('[data-q-scr-base]');
    if (bs) bs.value = String(state.base);
    var dp = $('[data-q-scr-depth]');
    if (dp) dp.value = String(state.depth);
    var st = $('[data-q-scr-sort]');
    if (st) st.value = state.sort + '|' + state.asc;
  }

  function bind() {
    var root = $('[data-q-scr-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var preset = e.target.closest('[data-q-scr-preset]');
      if (preset) {
        var i = Number(preset.dataset.qScrPreset);
        state.f = { pe: [null, null], pb: [null, null], mcap: [null, null], chg: [null, null], turn: [null, null] };
        if (i >= 0 && PRESETS[i]) {
          var p = PRESETS[i][1];
          Object.keys(p).forEach(function (k) { state.f[k] = p[k].slice(); });
        }
        renderFilters();
        renderTable();
        return;
      }
      if (e.target.closest('[data-q-scr-run]')) { run(); return; }
      var add = e.target.closest('[data-q-scr-add]');
      if (add) {
        e.stopPropagation();
        var id = add.dataset.qScrAdd;
        var row = add.closest('tr');
        if (API.toggleWatch && API.toggleWatch(id, row ? row.dataset.qScrName : '')) {
          var on = watched(id);
          add.classList.toggle('is-in', on);
          add.textContent = on ? '✓' : '+';
          add.title = on ? '已在自选' : '加入自选股';
        }
        return;
      }
      var tr = e.target.closest('tr[data-q-scr-code]');
      if (tr && API.openDetail) API.openDetail(tr.dataset.qScrCode);
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-q-scr-board]')) { state.board = t.value; run(); return; }
      if (t.matches('[data-q-scr-base]')) { state.base = Number(t.value); applyBaseSort(); syncControls(); run(); return; }
      if (t.matches('[data-q-scr-depth]')) { state.depth = Number(t.value); run(); return; }
      if (t.matches('[data-q-scr-sort]')) {
        var p = t.value.split('|');
        state.sort = p[0];
        state.asc = Number(p[1]);
        renderTable();
        return;
      }
      if (t.matches('[data-q-scr-min]')) {
        var k = t.dataset.qScrMin;
        state.f[k][0] = t.value === '' ? null : Number(t.value);
        renderTable();
        return;
      }
      if (t.matches('[data-q-scr-max]')) {
        var k2 = t.dataset.qScrMax;
        state.f[k2][1] = t.value === '' ? null : Number(t.value);
        renderTable();
      }
    });
    root.addEventListener('input', function (e) {
      var t = e.target;
      if (!t.matches('[data-q-scr-kw]')) return;
      state.kw = t.value;
      renderTable();
    });
  }

  function boot() {
    if (!$('[data-q-scr-root]')) return;
    var board = $('[data-q-scr-board]');
    if (board) {
      board.innerHTML = BOARDS.map(function (b) { return '<option value="' + b[0] + '">' + b[1] + '</option>'; }).join('');
    }
    var base = $('[data-q-scr-base]');
    if (base) {
      base.innerHTML = BASES.map(function (b, i) { return '<option value="' + i + '">' + b[1] + '</option>'; }).join('');
    }
    var sort = $('[data-q-scr-sort]');
    if (sort) {
      sort.innerHTML = SORTS.map(function (s) {
        return '<option value="' + s[0] + '|' + s[2] + '">' + s[1] + (s[2] ? ' 从低到高' : ' 从高到低') + '</option>';
      }).join('');
    }
    var depth = $('[data-q-scr-depth]');
    if (depth) {
      depth.innerHTML = [200, 500, 1000].map(function (n) { return '<option value="' + n + '">拉 ' + n + ' 只</option>'; }).join('');
    }
    applyBaseSort();
    syncControls();
    renderFilters();
    renderPresets();
    renderTable();
    bind();
    run();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
