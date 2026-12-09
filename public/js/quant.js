(function () {
  var root = document.getElementById('quant-root');
  if (!root) return;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var INDICES = [
    ['1.000001', '上证指数'], ['0.399001', '深证成指'], ['0.399006', '创业板指'], ['1.000688', '科创50'],
    ['100.HSI', '恒生指数'], ['100.DJIA', '道琼斯'], ['100.NDX', '纳斯达克'], ['100.SPX', '标普500'],
  ];
  var DEFAULT_WATCH = ['1.600519', '0.300750', '0.002594', '1.600036'];
  var FUND_TYPES = JSON.parse($('#quant-funds').textContent);
  var QUOTE_FIELDS = 'f2,f3,f4,f5,f6,f12,f13,f14,f15,f16,f17,f18';

  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  var watch = store.get('quantWatch', DEFAULT_WATCH);
  var names = store.get('quantNames', {});
  var extraFunds = store.get('quantFunds', []);
  var fundRows = [];
  var newsItems = [];
  var quoteRows = [];
  var quoteLoading = false;
  var quoteQueued = false;
  var fundType = '';
  var fundSort = 'chg-desc';
  var timer = null;
  var lastFund = 0;
  var lastNews = 0;

  /* ——— JSONP：这些公开接口靠 <script> 跨域调用 ——— */
  var seq = 0;
  function jsonp(url, param) {
    return new Promise(function (resolve, reject) {
      var name = 'qcb' + (++seq) + '_' + Date.now();
      var s = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () { fail('timeout'); }, 12000);
      function cleanup() { clearTimeout(timer); try { delete window[name]; } catch (e) { window[name] = undefined; } s.remove(); }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      window[name] = function (data) { if (done) return; done = true; cleanup(); resolve(data); };
      s.onerror = function () { fail('network'); };
      s.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + param + '=' + name;
      document.head.appendChild(s);
    });
  }

  function fmt(v, digits) {
    if (v === null || v === undefined || v === '' || v === '-') return '--';
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    return n.toFixed(digits == null ? 2 : digits);
  }
  function sign(v, digits) {
    var n = Number(v);
    if (!isFinite(n)) return '--';
    return (n > 0 ? '+' : '') + n.toFixed(digits == null ? 2 : digits);
  }
  function cls(v) {
    var n = Number(v);
    if (!isFinite(n) || n === 0) return 'q-flat';
    return n > 0 ? 'q-up' : 'q-down';
  }
  function amount(v) {
    if (v === null || v === undefined || v === '' || v === '-') return '--';
    var n = Number(v);
    if (!isFinite(n)) return '--';
    if (n >= 1e8) return (n / 1e8).toFixed(2) + ' 亿';
    if (n >= 1e4) return (n / 1e4).toFixed(2) + ' 万';
    return n.toFixed(0);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function stripTags(s) { return String(s || '').replace(/<[^>]*>/g, ''); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* 接口没返回时，至少用本地缓存的名字兜底，避免显示成 1.600519 这种内部 id */
  var NAME_CACHE = {
    '1.600519': '贵州茅台', '0.300750': '宁德时代', '0.002594': '比亚迪', '1.600036': '招商银行',
    '1.000001': '上证指数', '0.399001': '深证成指', '0.399006': '创业板指', '1.000688': '科创50',
    '100.HSI': '恒生指数', '100.DJIA': '道琼斯', '100.NDX': '纳斯达克', '100.SPX': '标普500',
  };
  function nameOf(id) { return names[id] || NAME_CACHE[id] || id.split('.')[1]; }
  function rememberName(id, name) {
    if (!id || !name || names[id] === name) return;
    names[id] = name;
    store.set('quantNames', names);
  }

  function marketStatus() {
    var now = new Date();
    var bj = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
    var day = bj.getDay();
    var m = bj.getHours() * 60 + bj.getMinutes();
    var open = day >= 1 && day <= 5 && ((m >= 570 && m <= 690) || (m >= 780 && m <= 900));
    return { open: open, time: bj };
  }

  function setStatus(text, isError) {
    var el = $('[data-q-status]');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-error', !!isError);
  }

  /* ——— 指数 ——— */
  function renderIndices(rows) {
    var box = $('[data-q-indices]');
    var map = {};
    rows.forEach(function (r) { map[r.f13 + '.' + r.f12] = r; });
    box.innerHTML = INDICES.map(function (it) {
      var r = map[it[0]];
      if (!r) return '<div class="q-idx"><div class="q-idx-name">' + esc(it[1]) + '</div><div class="q-idx-price">--</div></div>';
      return '<div class="q-idx">' +
        '<div class="q-idx-name">' + esc(r.f14 || it[1]) + '</div>' +
        '<div class="q-idx-price ' + cls(r.f3) + '">' + fmt(r.f2) + '</div>' +
        '<div class="q-idx-chg ' + cls(r.f3) + '">' + sign(r.f4) + '　' + sign(r.f3) + '%</div>' +
        '</div>';
    }).join('');
  }

  /* ——— 自选股 ——— */
  function renderWatch(rows) {
    var body = $('[data-q-watch]');
    if (!watch.length) {
      body.innerHTML = '<tr><td colspan="8" class="q-empty">还没有自选股，上面搜索代码或名称添加。</td></tr>';
      return;
    }
    var map = {};
    rows.forEach(function (r) { map[r.f13 + '.' + r.f12] = r; });
    var tip = quoteLoading ? '加载中…' : '暂无数据';
    body.innerHTML = watch.map(function (id) {
      var r = map[id];
      var code = id.split('.')[1];
      if (!r) {
        return '<tr><td class="q-code">' + esc(code) + '</td><td>' + esc(nameOf(id)) + '</td>' +
          '<td colspan="5" class="q-empty">' + tip + '</td>' +
          '<td><button type="button" class="q-del" data-del="' + esc(id) + '" aria-label="删除">×</button></td></tr>';
      }
      return '<tr>' +
        '<td class="q-code">' + esc(code) + '</td>' +
        '<td>' + esc(r.f14 || nameOf(id)) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + fmt(r.f2) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + sign(r.f4) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + sign(r.f3) + '%</td>' +
        '<td class="q-num q-hide-sm">' + fmt(r.f15) + ' / ' + fmt(r.f16) + '</td>' +
        '<td class="q-num q-hide-sm">' + amount(r.f6) + '</td>' +
        '<td><button type="button" class="q-del" data-del="' + esc(id) + '" aria-label="删除">×</button></td>' +
        '</tr>';
    }).join('');
  }

  function fetchEastmoney(ids) {
    var url = 'https://push2.eastmoney.com/api/qt/ulist.np/get?fltt=2&invt=2&fields=' + QUOTE_FIELDS + '&secids=' + ids.join(',');
    var attempt = function (n) {
      return jsonp(url, 'cb').then(function (r) {
        var rows = (r && r.data && r.data.diff) || [];
        if (!rows.length) throw new Error('empty');
        return rows;
      }).catch(function (err) {
        if (n >= 1) throw err;
        return sleep(700).then(function () { return attempt(n + 1); });
      });
    };
    return attempt(0);
  }

  /* 备用行情源：腾讯财经。东方财富的 push2 经常抽风，主源失败就走这里 */
  var TX_INDEX = {
    '1.000001': 'sh000001', '0.399001': 'sz399001', '0.399006': 'sz399006', '1.000688': 'sh000688',
    '100.HSI': 'hkHSI', '100.DJIA': 'usDJI', '100.NDX': 'usNDX', '100.SPX': 'usINX',
  };
  function txCode(id) {
    if (TX_INDEX[id]) return TX_INDEX[id];
    var p = id.split('.');
    var m = p[0];
    var c = p[1];
    if (!c) return '';
    if (m === '1') return 'sh' + c;
    if (m === '0') return 'sz' + c;
    if (m === '116') return 'hk' + c;
    if (m === '105' || m === '106' || m === '107') return 'us' + c;
    return '';
  }
  function fetchTencent(ids) {
    var byCode = {};
    var codes = [];
    ids.forEach(function (id) {
      var c = txCode(id);
      if (!c) return;
      byCode[c] = id;
      codes.push(c);
    });
    if (!codes.length) return Promise.reject(new Error('no codes'));
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () { fail('timeout'); }, 12000);
      function cleanup() { clearTimeout(timer); s.remove(); }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      s.onerror = function () { fail('network'); };
      s.onload = function () {
        if (done) return;
        done = true;
        cleanup();
        var rows = [];
        codes.forEach(function (c) {
          var raw = window['v_' + c];
          var id = byCode[c];
          if (!raw || !id) return;
          var f = String(raw).split('~');
          if (f.length < 35) return;
          var p = id.split('.');
          var isAShare = c.indexOf('sh') === 0 || c.indexOf('sz') === 0;
          rows.push({
            f13: Number(p[0]), f12: p[1], f14: f[1],
            f2: Number(f[3]), f18: Number(f[4]), f17: Number(f[5]),
            f4: Number(f[31]), f3: Number(f[32]), f15: Number(f[33]), f16: Number(f[34]),
            f6: isAShare && f[37] !== '' ? Number(f[37]) * 1e4 : null,
          });
        });
        if (!rows.length) { reject(new Error('empty')); return; }
        resolve(rows);
      };
      s.charset = 'gbk';
      s.src = 'https://qt.gtimg.cn/q=' + codes.join(',');
      document.head.appendChild(s);
    });
  }

  /* 同一时间只跑一个行情请求，期间又有改动就排队再跑一次，避免并发请求被接口掐掉 */
  function loadQuotes() {
    if (quoteLoading) { quoteQueued = true; return; }
    quoteLoading = true;
    renderWatch(quoteRows);
    var ids = INDICES.map(function (i) { return i[0]; }).concat(watch);
    return fetchEastmoney(ids).then(function (rows) {
      return { rows: rows, src: '东方财富' };
    }).catch(function () {
      return fetchTencent(ids).then(function (rows) { return { rows: rows, src: '腾讯财经' }; });
    }).then(function (res) {
      quoteRows = res.rows;
      res.rows.forEach(function (r) { rememberName(r.f13 + '.' + r.f12, r.f14); });
      renderIndices(res.rows);
      renderWatch(res.rows);
      var st = marketStatus();
      setStatus('行情已更新 ' + st.time.toTimeString().slice(0, 8) + '（' + (st.open ? 'A股交易中' : 'A股休市') + '，数据源：' + res.src + '）');
    }).catch(function () {
      setStatus('行情接口暂时不可用，稍后自动重试', true);
      renderWatch(quoteRows);
    }).then(function () {
      quoteLoading = false;
      if (quoteQueued) { quoteQueued = false; loadQuotes(); }
    });
  }

  /* ——— 搜索添加自选 ——— */
  var searchTimer = null;
  function bindSearch() {
    var input = $('[data-q-search]');
    var box = $('[data-q-suggest]');
    input.addEventListener('input', function () {
      clearTimeout(searchTimer);
      var q = input.value.trim();
      if (!q) { box.innerHTML = ''; box.hidden = true; return; }
      searchTimer = setTimeout(async function () {
        try {
          var r = await jsonp('https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q), 'cb');
          var list = (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || [];
          if (!list.length) { box.innerHTML = '<div class="q-sug-empty">没有找到匹配的标的</div>'; box.hidden = false; return; }
          box.innerHTML = list.map(function (it) {
            var id = it.QuoteID || ((it.MarketType === '1' ? '1' : '0') + '.' + it.Code);
            return '<button type="button" class="q-sug" data-add="' + esc(id) + '" data-name="' + esc(it.Name || '') + '">' +
              '<span>' + esc(it.Name) + '</span><span class="q-code">' + esc(it.Code) + '</span>' +
              '<span class="q-sug-type">' + esc(it.SecurityTypeName || '') + '</span></button>';
          }).join('');
          box.hidden = false;
        } catch (err) {
          box.innerHTML = '<div class="q-sug-empty">搜索接口暂时不可用</div>';
          box.hidden = false;
        }
      }, 300);
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      var id = b.dataset.add;
      rememberName(id, b.dataset.name);
      if (watch.indexOf(id) < 0) { watch.push(id); store.set('quantWatch', watch); }
      box.hidden = true;
      input.value = '';
      renderWatch(quoteRows);
      loadQuotes();
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.q-search-wrap')) box.hidden = true;
    });
  }

  /* ——— 基金 ——— */
  function allFundCodes() {
    return FUND_TYPES.map(function (f) { return f.code; }).concat(extraFunds);
  }
  function fundTypeOf(code) {
    var hit = FUND_TYPES.filter(function (f) { return f.code === code; })[0];
    return hit ? hit.type : '自选';
  }
  function renderFunds() {
    var body = $('[data-q-funds]');
    var rows = fundRows.slice();
    if (fundType) rows = rows.filter(function (r) { return fundTypeOf(r.FCODE) === fundType; });
    var val = function (r) { var n = Number(r.NAVCHGRT); return isFinite(n) ? n : null; };
    rows.sort(function (a, b) {
      var x = val(a); var y = val(b);
      if (fundSort === 'chg-asc') return (x == null ? 999 : x) - (y == null ? 999 : y);
      if (fundSort === 'nav-desc') return Number(b.NAV || 0) - Number(a.NAV || 0);
      if (fundSort === 'code') return a.FCODE < b.FCODE ? -1 : 1;
      return (y == null ? -999 : y) - (x == null ? -999 : x);
    });
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="8" class="q-empty">这个分类下还没有基金。</td></tr>';
      return;
    }
    body.innerHTML = rows.map(function (r) {
      var chg = r.NAVCHGRT;
      var hasChg = chg != null && chg !== '--' && chg !== '';
      var custom = extraFunds.indexOf(r.FCODE) >= 0;
      return '<tr>' +
        '<td class="q-code">' + esc(r.FCODE) + '</td>' +
        '<td>' + esc(r.SHORTNAME) + '</td>' +
        '<td><span class="q-type">' + esc(fundTypeOf(r.FCODE)) + '</span></td>' +
        '<td class="q-num">' + fmt(r.NAV, 4) + '</td>' +
        '<td class="q-num ' + (hasChg ? cls(chg) : 'q-flat') + '">' + (hasChg ? sign(chg) + '%' : '--') + '</td>' +
        '<td class="q-num q-hide-sm">' + fmt(r.ACCNAV, 4) + '</td>' +
        '<td class="q-num q-hide-sm">' + esc(r.PDATE || '--') + '</td>' +
        '<td>' + (custom ? '<button type="button" class="q-del" data-fund-del="' + esc(r.FCODE) + '" aria-label="删除">×</button>' : '') + '</td>' +
        '</tr>';
    }).join('');
  }

  async function loadFunds(force) {
    var now = Date.now();
    if (!force && now - lastFund < 5 * 60000) return;
    var codes = allFundCodes();
    if (!codes.length) { fundRows = []; renderFunds(); return; }
    try {
      var r = await jsonp('https://fundmobapi.eastmoney.com/FundMNewApi/FundMNFInfo?pageIndex=1&pageSize=80&plat=Android&appType=ttjj&product=EFund&Version=1&deviceid=1&Fcodes=' + codes.join(','), 'callback');
      fundRows = (r && r.Datas) || [];
      lastFund = now;
      renderFunds();
    } catch (err) {
      $('[data-q-funds]').innerHTML = '<tr><td colspan="8" class="q-empty">基金接口暂时不可用，稍后重试。</td></tr>';
    }
  }

  function bindFunds() {
    $$('[data-q-ftype]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        fundType = chip.dataset.qFtype || '';
        $$('[data-q-ftype]').forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('active', on);
          c.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderFunds();
      });
    });
    var sort = $('[data-q-fsort]');
    sort.addEventListener('change', function () { fundSort = sort.value; renderFunds(); });
    var add = $('[data-q-fund-add]');
    add.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var code = add.value.trim();
      if (!/^\d{6}$/.test(code)) { add.value = ''; add.placeholder = '请输入 6 位基金代码'; return; }
      if (allFundCodes().indexOf(code) < 0) { extraFunds.push(code); store.set('quantFunds', extraFunds); }
      add.value = '';
      loadFunds(true);
    });
    $('[data-q-funds]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-fund-del]');
      if (!b) return;
      var code = b.dataset.fundDel;
      extraFunds = extraFunds.filter(function (c) { return c !== code; });
      store.set('quantFunds', extraFunds);
      fundRows = fundRows.filter(function (r) { return r.FCODE !== code; });
      renderFunds();
    });
  }

  /* ——— 新闻 ——— */
  function renderNews() {
    var box = $('[data-q-news]');
    var kw = ($('[data-q-news-kw]').value || '').trim().toLowerCase();
    var rows = newsItems.filter(function (n) { return !kw || n.text.toLowerCase().indexOf(kw) >= 0; });
    if (!rows.length) {
      box.innerHTML = '<li class="q-empty">没有匹配的新闻。</li>';
      return;
    }
    box.innerHTML = rows.map(function (n) {
      return '<li class="q-news-item">' +
        '<time class="q-news-time">' + esc(n.time.slice(11, 16)) + '</time>' +
        '<div class="q-news-body">' + esc(n.text) +
        (n.tag ? '<span class="q-type">' + esc(n.tag) + '</span>' : '') +
        (n.url ? '<a class="q-news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">原文 ↗</a>' : '') +
        '</div></li>';
    }).join('');
  }

  async function loadNews(force) {
    var now = Date.now();
    if (!force && now - lastNews < 5 * 60000) return;
    try {
      var r = await jsonp('https://zhibo.sina.com.cn/api/zhibo/feed?page=1&page_size=30&zhibo_id=152&dire=f&dpc=1', 'callback');
      var list = (r && r.result && r.result.data && r.result.data.feed && r.result.data.feed.list) || [];
      newsItems = list.map(function (it) {
        var tag = '';
        try { var ext = JSON.parse(it.ext || '{}'); tag = (ext.stocks || []).length ? '相关标的' : ''; } catch (e) {}
        var rawTag = typeof it.tag === 'string' ? it.tag : '';
        return { time: it.create_time || '', text: stripTags(it.rich_text || ''), url: it.docurl || '', tag: rawTag || tag };
      });
      lastNews = now;
      renderNews();
    } catch (err) {
      $('[data-q-news]').innerHTML = '<li class="q-empty">新闻接口暂时不可用，稍后重试。</li>';
    }
  }

  /* ——— 刷新控制 ——— */
  function tick() {
    loadQuotes();
    loadFunds(false);
    loadNews(false);
  }
  function setIntervalSec(sec) {
    if (timer) { clearInterval(timer); timer = null; }
    if (sec > 0) timer = setInterval(function () { if (!document.hidden) loadQuotes(); }, sec * 1000);
  }
  function bindControls() {
    var sel = $('[data-q-interval]');
    var saved = Number(store.get('quantInterval', 30));
    sel.value = String([0, 15, 30, 60, 300].indexOf(saved) >= 0 ? saved : 30);
    setIntervalSec(Number(sel.value));
    sel.addEventListener('change', function () {
      store.set('quantInterval', Number(sel.value));
      setIntervalSec(Number(sel.value));
    });
    $('[data-q-refresh]').addEventListener('click', function () { loadQuotes(); loadFunds(true); loadNews(true); });
    $('[data-q-news-kw]').addEventListener('input', renderNews);
    $('[data-q-watch]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]');
      if (!b) return;
      watch = watch.filter(function (id) { return id !== b.dataset.del; });
      store.set('quantWatch', watch);
      renderWatch(quoteRows);
      loadQuotes();
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) loadQuotes(); });
  }

  bindSearch();
  bindFunds();
  bindControls();
  tick();
})();
