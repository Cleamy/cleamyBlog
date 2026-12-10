(function () {
  var root = document.getElementById('quant-root');
  if (!root) return;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var DEFAULT_INDICES = [
    ['1.000001', '上证指数'], ['0.399001', '深证成指'], ['0.399006', '创业板指'], ['1.000688', '科创50'],
    ['100.HSI', '恒生指数'], ['100.DJIA', '道琼斯'], ['100.NDX', '纳斯达克100'], ['100.SPX', '标普500'],
  ];
  var DEFAULT_WATCH = ['1.600519', '0.300750', '0.002594', '1.600036'];
  var FUND_TYPES = JSON.parse($('#quant-funds').textContent);
  var QUOTE_FIELDS = 'f2,f3,f4,f5,f6,f12,f13,f14,f15,f16,f17,f18';
  var HIST_LEN = 130;      /* 指标计算窗口：近 130 个交易日 */
  var HIST_FETCH = 500;    /* 实际抓取长度：约两年，够画 7/14/30/90/120/180/1年/2年 曲线 */
  var RF = 2; /* 无风险利率假设 2%，仅用于夏普比率 */

  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  var watch = store.get('quantWatch', DEFAULT_WATCH);
  if (!Array.isArray(watch)) watch = DEFAULT_WATCH.slice();
  var indices = store.get('quantIdx', null);
  if (!Array.isArray(indices) || !indices.length) indices = DEFAULT_INDICES.map(function (i) { return i[0]; });
  var names = store.get('quantNames', {});
  if (!names || typeof names !== 'object') names = {};
  var extraFunds = store.get('quantFunds', []);
  if (!Array.isArray(extraFunds)) extraFunds = [];
  var removedFunds = store.get('quantFundRemoved', []);
  if (!Array.isArray(removedFunds)) removedFunds = [];
  var fundMeta = store.get('quantFundMeta', {});
  if (!fundMeta || typeof fundMeta !== 'object') fundMeta = {};
  var fundRows = [];
  var fundExtra = store.get('quantFundExtra', { d: '', m: {} });
  if (!fundExtra || typeof fundExtra !== 'object' || !fundExtra.m) fundExtra = { d: '', m: {} };
  var newsItems = [];
  var quoteRows = [];
  var quoteLoading = false;
  var quoteQueued = false;
  var hist = {};
  var histDone = {};
  var fundType = '';
  var fundSort = 'chg-desc';
  var mxSort = { key: 'score', dir: 'desc' };
  var detailId = null;
  var detailRange = 60;
  var timer = null;
  var lastFund = 0;
  var lastNews = 0;

  /* ——— 数据源健康度：哪个接口通了、走的哪个源，一目了然 ——— */
  var health = {};
  var HEALTH_LABEL = { quote: '实时行情', kline: 'K 线历史', fund: '基金净值', fundx: '基金指标', news: '财经快讯' };
  function setHealth(key, ok, src, msg) {
    health[key] = { ok: !!ok, src: src || '', msg: msg || '', t: Date.now() };
    renderHealth();
  }
  function renderHealth() {
    var box = $('[data-q-health]');
    if (!box) return;
    box.innerHTML = Object.keys(HEALTH_LABEL).map(function (k) {
      var h = health[k];
      var cls = !h ? 'is-wait' : h.ok ? 'is-ok' : 'is-bad';
      var txt = !h ? '加载中…' : h.ok ? (h.src || '正常') : (h.msg || '不可用');
      return '<span class="q-health ' + cls + '"><i></i>' + HEALTH_LABEL[k] + '：' + esc(txt) + '</span>';
    }).join('');
  }

  /* ——— JSONP：这些公开接口靠 <script> 跨域调用 ——— */
  var seq = 0;
  function cbName(p) { return p + (++seq) + '_' + Date.now(); }

  function jsonp(url, param, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var name = cbName('qcb');
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, timeoutMs || 12000);
      function cleanup() { clearTimeout(t); try { delete window[name]; } catch (e) { window[name] = undefined; } s.remove(); }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      window[name] = function (data) { if (done) return; done = true; cleanup(); resolve(data); };
      s.onerror = function () { fail('network'); };
      s.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + param + '=' + name;
      document.head.appendChild(s);
    });
  }

  /* 新浪 K 线接口用 var NAME=(...) 的形式回填全局变量 */
  function jsonpVar(src, name) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, 12000);
      function cleanup() { clearTimeout(t); s.remove(); }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      s.onerror = function () { fail('network'); };
      s.onload = function () {
        if (done) return;
        done = true;
        cleanup();
        var data = window[name];
        try { delete window[name]; } catch (e) { window[name] = undefined; }
        if (data == null) { reject(new Error('empty')); return; }
        resolve(data);
      };
      s.src = src;
      document.head.appendChild(s);
    });
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function fmt(v, digits) {
    if (v === null || v === undefined || v === '' || v === '-') return '--';
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    return n.toFixed(digits == null ? 2 : digits);
  }
  function num(v) {
    if (v === null || v === undefined || v === '' || v === '-') return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function sign(v, digits) {
    var n = num(v);
    if (n === null) return '--';
    return (n > 0 ? '+' : '') + n.toFixed(digits == null ? 2 : digits);
  }
  function pct(v, digits) {
    var n = num(v);
    if (n === null) return '--';
    return (n > 0 ? '+' : '') + n.toFixed(digits == null ? 2 : digits) + '%';
  }
  function cls(v) {
    var n = num(v);
    if (n === null || n === 0) return 'q-flat';
    return n > 0 ? 'q-up' : 'q-down';
  }
  function amount(v) {
    var n = num(v);
    if (n === null) return '--';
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
  function c01(x) { return Math.max(0, Math.min(1, x)); }

  /* 接口没返回时，至少用本地缓存的名字兜底，避免显示成 1.600519 这种内部 id */
  var NAME_CACHE = {
    '1.600519': '贵州茅台', '0.300750': '宁德时代', '0.002594': '比亚迪', '1.600036': '招商银行',
    '1.000001': '上证指数', '0.399001': '深证成指', '0.399006': '创业板指', '1.000688': '科创50',
    '100.HSI': '恒生指数', '100.DJIA': '道琼斯', '100.NDX': '纳斯达克100', '100.SPX': '标普500',
  };
  DEFAULT_INDICES.forEach(function (i) { if (!NAME_CACHE[i[0]]) NAME_CACHE[i[0]] = i[1]; });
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
  function setMStatus(text) {
    var el = $('[data-q-mstatus]');
    if (el) el.textContent = text;
  }

  function allIds() { return indices.concat(watch); }

  /* ——— 指数 ——— */
  function renderIndices(rows) {
    var box = $('[data-q-indices]');
    if (!box) return;
    var map = {};
    rows.forEach(function (r) { map[r.f13 + '.' + r.f12] = r; });
    box.innerHTML = indices.map(function (id) {
      var r = map[id];
      var del = '<button type="button" class="q-del q-idx-del" data-idx-del="' + esc(id) + '" aria-label="移除">×</button>';
      if (!r) {
        return '<div class="q-idx" data-q-detail="' + esc(id) + '"><div class="q-idx-name">' + esc(nameOf(id)) + del + '</div>' +
          '<div class="q-idx-price">--</div><div class="q-idx-chg q-flat">暂无行情</div></div>';
      }
      return '<div class="q-idx" data-q-detail="' + esc(id) + '">' +
        '<div class="q-idx-name">' + esc(r.f14 || nameOf(id)) + del + '</div>' +
        '<div class="q-idx-price ' + cls(r.f3) + '">' + fmt(r.f2) + '</div>' +
        '<div class="q-idx-chg ' + cls(r.f3) + '">' + sign(r.f4) + '　' + sign(r.f3) + '%</div>' +
        '</div>';
    }).join('');
  }

  /* ——— 自选股 ——— */
  function renderWatch(rows) {
    var body = $('[data-q-watch]');
    if (!body) return;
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
      var del = '<button type="button" class="q-del" data-del="' + esc(id) + '" aria-label="删除">×</button>';
      if (!r) {
        return '<tr data-q-detail="' + esc(id) + '"><td class="q-code">' + esc(code) + '</td><td>' + esc(nameOf(id)) + '</td>' +
          '<td colspan="5" class="q-empty">' + tip + '</td><td>' + del + '</td></tr>';
      }
      return '<tr data-q-detail="' + esc(id) + '" class="q-row">' +
        '<td class="q-code">' + esc(code) + '</td>' +
        '<td>' + esc(r.f14 || nameOf(id)) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + fmt(r.f2) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + sign(r.f4) + '</td>' +
        '<td class="q-num ' + cls(r.f3) + '">' + sign(r.f3) + '%</td>' +
        '<td class="q-num q-hide-sm">' + fmt(r.f15) + ' / ' + fmt(r.f16) + '</td>' +
        '<td class="q-num q-hide-sm">' + amount(r.f6) + '</td>' +
        '<td>' + del + '</td>' +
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
      var t = setTimeout(function () { fail('timeout'); }, 12000);
      function cleanup() { clearTimeout(t); s.remove(); }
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
    if (quoteLoading) { quoteQueued = true; return Promise.resolve(); }
    quoteLoading = true;
    renderWatch(quoteRows);
    var ids = allIds();
    if (!ids.length) { quoteLoading = false; renderIndices([]); renderWatch([]); return Promise.resolve(); }
    return fetchEastmoney(ids).then(function (rows) {
      return { rows: rows, src: '东方财富' };
    }).catch(function () {
      return fetchTencent(ids).then(function (rows) { return { rows: rows, src: '腾讯财经' }; });
    }).then(function (res) {
      quoteRows = res.rows;
      res.rows.forEach(function (r) { rememberName(r.f13 + '.' + r.f12, r.f14); });
      renderIndices(res.rows);
      renderWatch(res.rows);
      renderPerf();
      setHealth('quote', true, res.src);
      var st = marketStatus();
      setStatus('行情已更新 ' + st.time.toTimeString().slice(0, 8) + '（' + (st.open ? 'A股交易中' : 'A股休市') + '，数据源：' + res.src + '）');
    }).catch(function () {
      setHealth('quote', false, '', '两个行情源都失败');
      setStatus('行情接口暂时不可用，点“立即刷新”重试', true);
      renderWatch(quoteRows);
    }).then(function () {
      quoteLoading = false;
      if (quoteQueued) { quoteQueued = false; loadQuotes(); }
    });
  }

  /* ——— 历史 K 线与量化指标 ——— */
  function sinaSymbol(id) {
    var c = txCode(id);
    return /^(sh|sz)/.test(c) ? c : '';
  }

  /* 美股日线：新浪 US_MinKService（港股只有东财一条路，走下面的备用源） */
  function fetchHistUs(id) {
    var c = txCode(id);
    if (c.indexOf('us') !== 0) return Promise.resolve([]);
    var sym = c.slice(2);
    var name = cbName('qus');
    var src = 'https://stock.finance.sina.com.cn/usstock/api/jsonp.php/' + name + '=/US_MinKService.getDailyK?symbol=' + sym + '&___qn=3';
    return jsonpVar(src, name).then(function (list) {
      return (list || []).map(function (it) {
        return { d: it.d, o: Number(it.o), h: Number(it.h), l: Number(it.l), c: Number(it.c), v: Number(it.v) };
      }).filter(function (b) { return isFinite(b.c) && b.c > 0; });
    }).catch(function () { return []; });
  }

  var histCache = store.get('quantHist', {});
  if (!histCache || typeof histCache !== 'object') histCache = {};
  var klineStat = { sina: 0, east: 0, none: 0 };

  /* 备用 K 线源：东方财富（新浪接口不可达时使用，同时覆盖港股/美股指数） */
  function fetchHistEast(id, len) {
    var p = String(id).split('.');
    if (p.length !== 2) return Promise.resolve([]);
    var url = 'https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=' + p[0] + '.' + p[1] +
      '&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&klt=101&fqt=1&end=20500101&lmt=' + (len || HIST_FETCH);
    return jsonp(url, 'cb').then(function (res) {
      var kl = res && res.data && res.data.klines;
      if (!kl || !kl.length) return [];
      return kl.map(function (line) {
        var f = String(line).split(',');
        return { d: f[0], o: Number(f[1]), c: Number(f[2]), h: Number(f[3]), l: Number(f[4]), v: Number(f[5]) };
      }).filter(function (b) { return isFinite(b.c) && b.c > 0; });
    }).catch(function () { return []; });
  }

  function loadHist(id) {
    if (histDone[id]) return Promise.resolve(hist[id] || []);
    var cached = histCache[id];
    if (cached && Date.now() - cached.t < 30 * 60000 && cached.bars && cached.bars.length >= 200) {
      hist[id] = cached.bars;
      histDone[id] = true;
      klineStat.cached = (klineStat.cached || 0) + 1;
      return Promise.resolve(cached.bars);
    }
    var sym = sinaSymbol(id);
    var viaSina = Promise.resolve([]);
    if (sym) {
      var name = cbName('qhk');
      var src = 'https://quotes.sina.cn/cn/api/jsonp_v2.php/' + name + '=/CN_MarketDataService.getKLineData?symbol=' +
        sym + '&scale=240&ma=no&datalen=' + HIST_FETCH;
      viaSina = jsonpVar(src, name).then(function (list) {
        return (list || []).map(function (it) {
          return { d: it.day, o: Number(it.open), h: Number(it.high), l: Number(it.low), c: Number(it.close), v: Number(it.volume) };
        }).filter(function (b) { return isFinite(b.c) && b.c > 0; });
      }).catch(function () { return []; });
    }
    return viaSina.then(function (bars) {
      if (bars.length) { klineStat.sina++; return bars; }
      return fetchHistUs(id).then(function (b1) {
        if (b1.length) { klineStat.sina++; return b1.slice(-HIST_FETCH); }
        return fetchHistEast(id).then(function (b2) {
          if (b2.length) klineStat.east++; else klineStat.none++;
          return b2;
        });
      });
    }).then(function (bars) {
      hist[id] = bars;
      histDone[id] = true;
      if (bars.length) {
        histCache[id] = { t: Date.now(), bars: bars };
        store.set('quantHist', histCache);
      }
      return bars;
    });
  }

  /* 长历史（约五年）：只放在内存里，不写 localStorage，避免撑爆配额。
     月度收益矩阵、长期风险指标和信号历史验证都靠它。 */
  var longHist = {};
  function fetchLongHist(id, len) {
    var n = len || 1200;
    if (longHist[id]) return Promise.resolve(longHist[id]);
    var sym = sinaSymbol(id);
    var viaSina = Promise.resolve([]);
    if (sym) {
      var name = cbName('qhk');
      var src = 'https://quotes.sina.cn/cn/api/jsonp_v2.php/' + name + '=/CN_MarketDataService.getKLineData?symbol=' +
        sym + '&scale=240&ma=no&datalen=' + n;
      viaSina = jsonpVar(src, name).then(function (list) {
        return (list || []).map(function (it) {
          return { d: it.day, o: Number(it.open), h: Number(it.high), l: Number(it.low), c: Number(it.close), v: Number(it.volume) };
        }).filter(function (b) { return isFinite(b.c) && b.c > 0; });
      }).catch(function () { return []; });
    }
    return viaSina.then(function (bars) {
      if (bars.length) return bars;
      return fetchHistUs(id).then(function (b1) {
        if (b1.length) return b1.slice(-n);
        return fetchHistEast(id, n);
      });
    }).then(function (bars) {
      longHist[id] = bars;
      return bars;
    });
  }

  function stdev(arr) {
    if (!arr || arr.length < 5) return null;
    var m = arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
    var s = arr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (arr.length - 1);
    return Math.sqrt(s);
  }

  function computeMetrics(bars) {
    if (!bars || bars.length < 22) return null;
    var c = bars.map(function (b) { return b.c; });
    var v = bars.map(function (b) { return b.v || 0; });
    var n = c.length;
    var last = c[n - 1];
    function ret(k) { return n > k ? (last / c[n - 1 - k] - 1) * 100 : null; }
    var lr = [];
    for (var i = 1; i < n; i++) lr.push(Math.log(c[i] / c[i - 1]));
    function vol(k) {
      var sd = stdev(lr.slice(-k));
      return sd == null ? null : sd * Math.sqrt(244) * 100;
    }
    function mdd(k) {
      var s = c.slice(-k);
      var peak = -Infinity;
      var dd = 0;
      s.forEach(function (x) {
        if (x > peak) peak = x;
        var d = x / peak - 1;
        if (d < dd) dd = d;
      });
      return dd * 100;
    }
    function ma(k) {
      if (n < k) return null;
      var s = c.slice(-k);
      return s.reduce(function (a, b) { return a + b; }, 0) / k;
    }
    function rsi(k) {
      if (n < k + 1) return null;
      var g = 0;
      var l = 0;
      for (var j = n - k; j < n; j++) {
        var d = c[j] - c[j - 1];
        if (d >= 0) g += d; else l -= d;
      }
      if (l === 0) return 100;
      var rs = (g / k) / (l / k);
      return 100 - 100 / (1 + rs);
    }
    function avgVol(k) {
      if (n < k) return null;
      var s = v.slice(-k);
      return s.reduce(function (a, b) { return a + b; }, 0) / k;
    }
    /* MACD(12,26,9) */
    function macd() {
      var e12 = c[0];
      var e26 = c[0];
      var dea = 0;
      var dif = 0;
      for (var j = 1; j < n; j++) {
        e12 = e12 * 11 / 13 + c[j] * 2 / 13;
        e26 = e26 * 25 / 27 + c[j] * 2 / 27;
        dif = e12 - e26;
        dea = dea * 8 / 10 + dif * 2 / 10;
      }
      return { dif: dif, dea: dea, hist: (dif - dea) * 2 };
    }
    /* KDJ(9,3,3) */
    function kdj() {
      var K = 50;
      var D = 50;
      for (var j = n - 1; j >= Math.max(0, n - 20); j--) {
        var s = bars.slice(Math.max(0, j - 8), j + 1);
        var hh = Math.max.apply(null, s.map(function (b) { return b.h || b.c; }));
        var ll = Math.min.apply(null, s.map(function (b) { return b.l || b.c; }));
        var rsv = hh === ll ? 50 : (c[j] - ll) / (hh - ll) * 100;
        K = K * 2 / 3 + rsv / 3;
        D = D * 2 / 3 + K / 3;
      }
      return { k: K, d: D, j: 3 * K - 2 * D };
    }
    /* BOLL(20,2) */
    function boll() {
      if (n < 20) return null;
      var s = c.slice(-20);
      var mid = s.reduce(function (a, b) { return a + b; }, 0) / 20;
      var sd = stdev(s);
      if (sd == null) return null;
      var up = mid + 2 * sd;
      var dn = mid - 2 * sd;
      return { mid: mid, up: up, dn: dn, pb: up === dn ? 0.5 : (last - dn) / (up - dn) };
    }
    var v5 = avgVol(5);
    var v20 = avgVol(20);
    var mddv = mdd(Math.min(n, 120));
    var vol20 = vol(20);
    var years = (n - 1) / 244;
    var annRet = years > 0 ? (Math.pow(last / c[0], 1 / years) - 1) * 100 : null;
    var up = lr.filter(function (x) { return x > 0; }).length;
    var mac = macd();
    var kd = kdj();
    var bl = boll();
    return {
      last: last,
      ret5: ret(5), ret20: ret(20), ret60: ret(60), ret120: ret(120),
      vol20: vol20, vol60: vol(60),
      mdd: mddv,
      annRet: annRet,
      sharpe: annRet != null && vol20 ? (annRet - RF) / vol20 : null,
      calmar: annRet != null && mddv ? annRet / Math.abs(mddv) : null,
      winRate: lr.length ? up / lr.length * 100 : null,
      ma5: ma(5), ma20: ma(20), ma60: ma(60),
      rsi14: rsi(14),
      macdDif: mac.dif, macdDea: mac.dea, macdHist: mac.hist,
      kdjK: kd.k, kdjD: kd.d, kdjJ: kd.j,
      bollPb: bl ? bl.pb : null,
      vr: v5 && v20 ? v5 / v20 : null,
      bars: n,
    };
  }

  /* 评分的七个因子：每个因子 0–1，乘权重后加总成 0–100 */
  function scoreFactors(m) {
    if (!m) return null;
    var mom20 = m.ret20 == null ? 0.5 : c01((m.ret20 + 15) / 30);
    var mom60 = m.ret60 == null ? 0.5 : c01((m.ret60 + 25) / 50);
    var trend = (m.ma20 != null && m.last > m.ma20 ? 0.5 : 0) + (m.ma20 != null && m.ma60 != null && m.ma20 > m.ma60 ? 0.5 : 0);
    var risk = m.vol20 == null ? 0.5 : c01(1 - m.vol20 / 60);
    var dd = m.mdd == null ? 0.5 : c01(1 + m.mdd / 40);
    var rsiS = m.rsi14 == null ? 0.5 : c01(1 - Math.abs(m.rsi14 - 55) / 40);
    var volS = m.vr == null ? 0.5 : c01(m.vr / 2);
    return [
      { key: 'mom20', name: '近 20 日动量', w: 0.25, v: mom20, raw: m.ret20 == null ? '--' : m.ret20.toFixed(2) + '%' },
      { key: 'mom60', name: '近 60 日动量', w: 0.15, v: mom60, raw: m.ret60 == null ? '--' : m.ret60.toFixed(2) + '%' },
      { key: 'trend', name: '均线趋势', w: 0.2, v: trend, raw: trend >= 1 ? '多头' : trend > 0 ? '偏多' : '空头' },
      { key: 'risk', name: '波动风险', w: 0.15, v: risk, raw: m.vol20 == null ? '--' : m.vol20.toFixed(1) + '%' },
      { key: 'dd', name: '回撤控制', w: 0.1, v: dd, raw: m.mdd == null ? '--' : m.mdd.toFixed(1) + '%' },
      { key: 'rsi', name: 'RSI 位置', w: 0.1, v: rsiS, raw: m.rsi14 == null ? '--' : m.rsi14.toFixed(1) },
      { key: 'vol', name: '量能', w: 0.05, v: volS, raw: m.vr == null ? '--' : m.vr.toFixed(2) },
    ];
  }
  function scoreOf(m) {
    var f = scoreFactors(m);
    if (!f) return null;
    var s = 0;
    f.forEach(function (x) { s += x.w * x.v; });
    return Math.round(100 * s);
  }
  function rating(s) {
    if (s == null) return '--';
    return s >= 75 ? '强势' : s >= 60 ? '偏强' : s >= 45 ? '中性' : s >= 30 ? '偏弱' : '弱势';
  }
  function ratingCls(s) {
    if (s == null) return 'q-flat';
    return s >= 60 ? 'q-up' : s < 45 ? 'q-down' : 'q-flat';
  }
  function trendText(m) {
    if (!m || m.ma20 == null || m.ma60 == null) return '--';
    var a = m.last > m.ma20;
    var b = m.ma20 > m.ma60;
    return a && b ? '多头' : !a && !b ? '空头' : '震荡';
  }

  function spark(vals, w, h) {
    if (!vals || vals.length < 2) return '<span class="q-na">--</span>';
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var pts = vals.map(function (v, i) {
      var x = (i / (vals.length - 1)) * (w - 2) + 1;
      var y = h - 1 - ((v - min) / span) * (h - 2);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var stroke = vals[vals.length - 1] >= vals[0] ? '#c0392b' : '#1e8449';
    return '<svg class="q-spark" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h +
      '" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="' + stroke +
      '" stroke-width="1.6" points="' + pts + '"/></svg>';
  }

  /* K 线图：蜡烛 + MA5/MA20 + 成交量 */
  /* 给 svg 挂一份坐标数据，quant-tip.js 用它做悬浮/按住提示 */
  function chartAttr(series, w, h) {
    try {
      return ' data-qpts="' + esc(JSON.stringify({ w: w, h: h, series: series })) + '"';
    } catch (e) { return ''; }
  }

  function klineChart(bars, w, h) {
    if (!bars || bars.length < 2) return '<div class="q-na">暂无 K 线数据</div>';
    var padL = 4;
    var padR = 46;
    var priceH = Math.round(h * 0.72);
    var volTop = priceH + 8;
    var volH = h - volTop - 14;
    var n = bars.length;
    var step = (w - padL - padR) / n;
    var bw = Math.max(1.5, step * 0.62);
    var hi = Math.max.apply(null, bars.map(function (b) { return b.h || b.c; }));
    var lo = Math.min.apply(null, bars.map(function (b) { return b.l || b.c; }));
    var span = hi - lo || 1;
    var vmax = Math.max.apply(null, bars.map(function (b) { return b.v || 0; })) || 1;
    function y(v) { return priceH - 2 - ((v - lo) / span) * (priceH - 6); }
    function maLine(k) {
      var pts = [];
      for (var i = k - 1; i < n; i++) {
        var s = 0;
        for (var j = i - k + 1; j <= i; j++) s += bars[j].c;
        pts.push((padL + step * (i + 0.5)).toFixed(1) + ',' + y(s / k).toFixed(1));
      }
      return pts.length > 1 ? '<polyline fill="none" stroke="' + (k === 5 ? '#e67e22' : '#2980b9') + '" stroke-width="1.2" points="' + pts.join(' ') + '"/>' : '';
    }
    var body = bars.map(function (b, i) {
      var x = padL + step * i + (step - bw) / 2;
      var up = b.c >= b.o;
      var col = up ? '#c0392b' : '#1e8449';
      var yO = y(b.o);
      var yC = y(b.c);
      var top = Math.min(yO, yC);
      var hgt = Math.max(1, Math.abs(yC - yO));
      var vh = (b.v || 0) / vmax * volH;
      return '<line x1="' + (x + bw / 2).toFixed(1) + '" x2="' + (x + bw / 2).toFixed(1) + '" y1="' + y(b.h || b.c).toFixed(1) + '" y2="' + y(b.l || b.c).toFixed(1) + '" stroke="' + col + '" stroke-width="1"/>' +
        '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hgt.toFixed(1) + '" fill="' + col + '"/>' +
        '<rect x="' + x.toFixed(1) + '" y="' + (volTop + volH - vh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + vh.toFixed(1) + '" fill="' + col + '" opacity="0.55"/>';
    }).join('');
    var axis =
      '<text x="' + (w - padR + 4) + '" y="10" class="q-ax">' + hi.toFixed(2) + '</text>' +
      '<text x="' + (w - padR + 4) + '" y="' + priceH + '" class="q-ax">' + lo.toFixed(2) + '</text>' +
      '<text x="' + padL + '" y="' + (h - 2) + '" class="q-ax">' + esc(bars[0].d) + '</text>' +
      '<text x="' + (w - padR) + '" y="' + (h - 2) + '" class="q-ax" text-anchor="end">' + esc(bars[n - 1].d) + '</text>';
    var tipSeries = [{
      name: '收盘',
      color: '#c0392b',
      pts: bars.map(function (b, i) {
        var x = padL + step * i + step / 2;
        return [Number(x.toFixed(1)), Number(y(b.c).toFixed(1)), b.d, Number(b.c.toFixed(3)),
          '开 ' + fmt(b.o) + ' 高 ' + fmt(b.h) + ' 低 ' + fmt(b.l) + ' 量 ' + amount(b.v)];
      }),
    }];
    return '<svg class="q-kline" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="K 线图"' + chartAttr(tipSeries, w, h) + '>' +
      '<line x1="0" x2="' + w + '" y1="' + volTop + '" y2="' + volTop + '" stroke="currentColor" opacity="0.15"/>' +
      body + maLine(5) + maLine(20) + axis + '</svg>';
  }

  function heat(v, span) {
    var n = num(v);
    if (n === null) return '';
    var a = Math.min(0.26, Math.abs(n) / span * 0.26);
    return 'background:' + (n >= 0 ? 'rgba(192,57,43,' : 'rgba(30,132,73,') + a.toFixed(3) + ')';
  }
  function heatScore(s) {
    if (s == null) return '';
    var a = Math.min(0.3, Math.abs(s - 50) / 50 * 0.3);
    return 'background:' + (s >= 50 ? 'rgba(192,57,43,' : 'rgba(30,132,73,') + a.toFixed(3) + ')';
  }

  function metricOf(id) {
    var bars = hist[id];
    if (!bars || !bars.length) return null;
    return computeMetrics(bars.length > HIST_LEN ? bars.slice(-HIST_LEN) : bars);
  }
  function quoteOf(id) {
    for (var i = 0; i < quoteRows.length; i++) {
      if (quoteRows[i].f13 + '.' + quoteRows[i].f12 === id) return quoteRows[i];
    }
    return null;
  }

  /* ——— 量化矩阵（股票 + 指数） ——— */
  var MX_COLS = [
    ['name', '名称', null], ['ret5', '5 日', 10], ['ret20', '20 日', 20], ['ret60', '60 日', 30], ['ret120', '120 日', 50],
    ['annRet', '年化收益', 40], ['vol20', '年化波动', null], ['mdd', '最大回撤', null], ['sharpe', '夏普', null],
    ['rsi14', 'RSI14', null], ['kdjJ', 'KDJ-J', null], ['macdHist', 'MACD', null], ['vr', '量比', null],
    ['trend', '均线', null], ['score', '评分', null],
  ];
  function mxVal(r, key) {
    if (key === 'name') return nameOf(r.id);
    if (key === 'trend') return trendText(r.m);
    if (key === 'score') return r.s;
    return r.m ? r.m[key] : null;
  }
  function renderMatrix() {
    var body = $('[data-q-matrix]');
    if (!body) return;
    var ids = watch;
    if (!ids.length) {
      body.innerHTML = '<tr><td colspan="' + MX_COLS.length + '" class="q-empty">还没有自选股，先在上面搜索添加。</td></tr>';
      return;
    }
    var rows = ids.map(function (id) {
      var m = metricOf(id);
      return { id: id, m: m, s: scoreOf(m) };
    });
    var dir = mxSort.dir === 'asc' ? 1 : -1;
    rows.sort(function (a, b) {
      var x = mxVal(a, mxSort.key);
      var y = mxVal(b, mxSort.key);
      if (typeof x === 'string' || typeof y === 'string') return String(x).localeCompare(String(y)) * dir;
      return ((x == null ? -1e9 : x) - (y == null ? -1e9 : y)) * dir;
    });
    body.innerHTML = rows.map(function (r) {
      var m = r.m;
      if (!m) {
        return '<tr data-q-detail="' + esc(r.id) + '" class="q-row"><td>' + esc(nameOf(r.id)) + '</td>' +
          '<td colspan="' + (MX_COLS.length - 1) + '" class="q-empty">' +
          (histDone[r.id] ? '暂无历史数据（K 线接口未返回数据）' : '指标计算中…') + '</td></tr>';
      }
      var tds = MX_COLS.slice(1).map(function (c) {
        var key = c[0];
        var v = mxVal(r, key);
        if (key === 'score') {
          return '<td class="q-num q-score ' + ratingCls(r.s) + '" style="' + heatScore(r.s) + '">' + (r.s == null ? '--' : r.s) + '</td>';
        }
        if (key === 'trend') return '<td class="q-num">' + trendText(m) + '</td>';
        if (key === 'vol20') return '<td class="q-num">' + (v == null ? '--' : v.toFixed(1) + '%') + '</td>';
        if (key === 'mdd') return '<td class="q-num q-down">' + (v == null ? '--' : v.toFixed(1) + '%') + '</td>';
        if (key === 'rsi14' || key === 'kdjJ') return '<td class="q-num">' + (v == null ? '--' : v.toFixed(1)) + '</td>';
        if (key === 'sharpe' || key === 'vr') return '<td class="q-num ' + cls(v) + '">' + (v == null ? '--' : v.toFixed(2)) + '</td>';
        if (key === 'macdHist') return '<td class="q-num ' + cls(v) + '">' + (v == null ? '--' : v.toFixed(3)) + '</td>';
        return '<td class="q-num ' + cls(v) + '" style="' + heat(v, c[2] || 20) + '">' + pct(v) + '</td>';
      }).join('');
      return '<tr data-q-detail="' + esc(r.id) + '" class="q-row"><td>' + esc(nameOf(r.id)) + '</td>' + tds + '</tr>';
    }).join('');
    $$('[data-q-msort]').forEach(function (th) {
      var on = th.dataset.qMsort === mxSort.key;
      th.classList.toggle('is-sorted', on);
      th.dataset.dir = on ? mxSort.dir : '';
    });
  }

  /* ——— 相关性矩阵：日收益率的皮尔逊相关系数 ——— */
  function retSeries(id) {
    var bars = hist[id] || [];
    var m = {};
    for (var i = 1; i < bars.length; i++) m[bars[i].d] = Math.log(bars[i].c / bars[i - 1].c);
    return m;
  }
  function corr(a, b) {
    var xs = [];
    var ys = [];
    Object.keys(a).forEach(function (d) {
      if (b[d] != null) { xs.push(a[d]); ys.push(b[d]); }
    });
    if (xs.length < 15) return null;
    var mx = xs.reduce(function (p, q) { return p + q; }, 0) / xs.length;
    var my = ys.reduce(function (p, q) { return p + q; }, 0) / ys.length;
    var sxy = 0;
    var sxx = 0;
    var syy = 0;
    for (var i = 0; i < xs.length; i++) {
      sxy += (xs[i] - mx) * (ys[i] - my);
      sxx += (xs[i] - mx) * (xs[i] - mx);
      syy += (ys[i] - my) * (ys[i] - my);
    }
    if (!sxx || !syy) return null;
    return sxy / Math.sqrt(sxx * syy);
  }
  function retSeriesOf(bars) {
    var m = {};
    for (var i = 1; i < (bars || []).length; i++) m[bars[i].d] = Math.log(bars[i].c / bars[i - 1].c);
    return m;
  }
  function corrOf(a, b) { return corr(a, b); }
  /* 按先后顺序对齐再算相关：基金净值公布日比交易日晚一天，按日期精确匹配会把相关度算没 */
  function corrAligned(a, b, minN) {
    var ka = Object.keys(a).sort();
    var kb = Object.keys(b).sort();
    var n = Math.min(ka.length, kb.length);
    if (n < (minN || 15)) return null;
    var xs = [];
    var ys = [];
    for (var i = 1; i <= n; i++) {
      xs.push(a[ka[ka.length - i]]);
      ys.push(b[kb[kb.length - i]]);
    }
    var mx = xs.reduce(function (p, q) { return p + q; }, 0) / n;
    var my = ys.reduce(function (p, q) { return p + q; }, 0) / n;
    var sxy = 0, sxx = 0, syy = 0;
    for (var j = 0; j < n; j++) {
      sxy += (xs[j] - mx) * (ys[j] - my);
      sxx += (xs[j] - mx) * (xs[j] - mx);
      syy += (ys[j] - my) * (ys[j] - my);
    }
    if (!sxx || !syy) return null;
    return sxy / Math.sqrt(sxx * syy);
  }
  function renderCorr() {
    var box = $('[data-q-corr]');
    if (!box) return;
    var ids = allIds().filter(function (id) { return (hist[id] || []).length > 20; });
    if (ids.length < 2) {
      box.innerHTML = '<div class="q-empty">至少需要两个有历史数据的标的才能算相关性。</div>';
      return;
    }
    var series = {};
    ids.forEach(function (id) { series[id] = retSeries(id); });
    var head = '<tr><th></th>' + ids.map(function (id) {
      return '<th title="' + esc(nameOf(id)) + '">' + esc(nameOf(id).slice(0, 6)) + '</th>';
    }).join('') + '</tr>';
    var rows = ids.map(function (a) {
      return '<tr><th title="' + esc(nameOf(a)) + '">' + esc(nameOf(a).slice(0, 6)) + '</th>' +
        ids.map(function (b) {
          var v = a === b ? 1 : corr(series[a], series[b]);
          if (v == null) return '<td class="q-na">--</td>';
          var a2 = Math.min(0.34, Math.abs(v) * 0.34);
          return '<td class="q-num" style="background:' + (v >= 0 ? 'rgba(192,57,43,' : 'rgba(30,132,73,') + a2.toFixed(3) + ')">' + v.toFixed(2) + '</td>';
        }).join('') + '</tr>';
    }).join('');
    box.innerHTML = '<table class="q-corr-table">' + head + rows + '</table>';
  }

  /* ——— 风险收益散点 ——— */
  function renderScatter() {
    var box = $('[data-q-scatter]');
    if (!box) return;
    var pts = allIds().map(function (id) {
      var m = metricOf(id);
      if (!m || m.vol20 == null || m.annRet == null) return null;
      return { id: id, name: nameOf(id), vol: m.vol20, ret: m.annRet };
    }).filter(Boolean);
    if (!pts.length) { box.innerHTML = '<div class="q-empty">指标计算完成后这里会画出风险收益散点。</div>'; return; }
    var w = 640;
    var h = 300;
    var padL = 44;
    var padR = 14;
    var padT = 14;
    var padB = 28;
    var maxVol = Math.max.apply(null, pts.map(function (p) { return p.vol; })) * 1.1 || 1;
    var minRet = Math.min.apply(null, pts.map(function (p) { return p.ret; }));
    var maxRet = Math.max.apply(null, pts.map(function (p) { return p.ret; }));
    var rSpan = (maxRet - minRet) || 1;
    var lo = minRet - rSpan * 0.12;
    var hi = maxRet + rSpan * 0.12;
    function X(v) { return padL + (v / maxVol) * (w - padL - padR); }
    function Y(v) { return padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB); }
    var zero = Y(0);
    var grid = '<line x1="' + padL + '" x2="' + (w - padR) + '" y1="' + zero.toFixed(1) + '" y2="' + zero.toFixed(1) + '" stroke="currentColor" opacity="0.25"/>' +
      '<line x1="' + padL + '" x2="' + padL + '" y1="' + padT + '" y2="' + (h - padB) + '" stroke="currentColor" opacity="0.25"/>' +
      '<text x="' + (padL - 4) + '" y="' + (padT + 8) + '" class="q-ax" text-anchor="end">' + hi.toFixed(0) + '%</text>' +
      '<text x="' + (padL - 4) + '" y="' + (h - padB) + '" class="q-ax" text-anchor="end">' + lo.toFixed(0) + '%</text>' +
      '<text x="' + (w - padR) + '" y="' + (h - 8) + '" class="q-ax" text-anchor="end">年化波动 → ' + maxVol.toFixed(0) + '%</text>';
    var dots = pts.map(function (p) {
      var up = p.ret >= 0;
      return '<g data-q-detail="' + esc(p.id) + '" class="q-dot"><circle cx="' + X(p.vol).toFixed(1) + '" cy="' + Y(p.ret).toFixed(1) + '" r="5" fill="' + (up ? '#c0392b' : '#1e8449') + '" opacity="0.85"/>' +
        '<text x="' + (X(p.vol) + 7).toFixed(1) + '" y="' + (Y(p.ret) + 4).toFixed(1) + '" class="q-ax">' + esc(p.name.slice(0, 6)) + '</text></g>';
    }).join('');
    box.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="风险收益散点图">' + grid + dots + '</svg>';
  }

  /* ——— 近期表现（指数 + 自选股） ——— */
  function renderPerf() {
    var body = $('[data-q-perf]');
    if (!body) return;
    var ids = allIds();
    var rows = ids.map(function (id) {
      var m = metricOf(id);
      var q = quoteOf(id);
      return { id: id, m: m, q: q, s: scoreOf(m) };
    });
    var pending = rows.filter(function (r) { return !r.m && !histDone[r.id]; }).length;
    setMStatus(pending ? '还有 ' + pending + ' 个标的的历史数据在加载…' : '指标基于近 ' + HIST_LEN + ' 个交易日收盘价在浏览器本地计算。');
    body.innerHTML = rows.map(function (r) {
      var m = r.m;
      var name = esc(nameOf(r.id));
      var price = r.q ? fmt(r.q.f2) : '--';
      var chg = r.q ? '<span class="' + cls(r.q.f3) + '">' + sign(r.q.f3) + '%</span>' : '';
      if (!m) {
        return '<tr data-q-detail="' + esc(r.id) + '" class="q-row"><td>' + name + '</td><td class="q-num">' + price + ' ' + chg + '</td>' +
          '<td colspan="7" class="q-empty">' + (histDone[r.id] ? '暂无历史数据' : '加载中…') + '</td></tr>';
      }
      var closes = hist[r.id].slice(-60).map(function (b) { return b.c; });
      var line = spark(closes, 96, 26);
      return '<tr data-q-detail="' + esc(r.id) + '" class="q-row">' +
        '<td>' + name + '<div class="q-spark-m">' + line + '</div></td>' +
        '<td class="q-num">' + price + ' ' + chg + '</td>' +
        '<td class="q-num ' + cls(m.ret5) + '">' + pct(m.ret5) + '</td>' +
        '<td class="q-num ' + cls(m.ret20) + '">' + pct(m.ret20) + '</td>' +
        '<td class="q-num ' + cls(m.ret60) + '">' + pct(m.ret60) + '</td>' +
        '<td class="q-num q-hide-sm ' + cls(m.ret120) + '">' + pct(m.ret120) + '</td>' +
        '<td class="q-spark-cell q-hide-sm">' + line + '</td>' +
        '<td class="q-num q-score ' + ratingCls(r.s) + '">' + (r.s == null ? '--' : r.s) + '</td>' +
        '<td class="q-num ' + ratingCls(r.s) + '">' + rating(r.s) + '</td>' +
        '</tr>';
    }).join('');
  }

  function loadHistAll() {
    var ids = allIds();
    klineStat = { sina: 0, east: 0, none: 0 };
    setMStatus('正在加载历史数据并计算指标…');
    renderMatrix();
    renderPerf();
    var queue = ids.slice();
    var running = 0;
    return new Promise(function (resolve) {
      function runOne(id) {
        loadHist(id).then(function () {
          running--;
          renderMatrix();
          renderPerf();
          next();
        });
      }
      function next() {
        if (!queue.length && !running) {
          renderCorr();
          renderScatter();
          var ok = klineStat.sina + klineStat.east + (klineStat.cached || 0);
          if (!ok) setHealth('kline', false, '', '新浪与东方财富 K 线都失败');
          else if (klineStat.none) setHealth('kline', true, '部分成功', klineStat.none + ' 个标的无数据');
          else setHealth('kline', true, klineStat.east && !klineStat.sina ? '东方财富' : '新浪财经');
          resolve();
          return;
        }
        while (running < 4 && queue.length) {
          running++;
          runOne(queue.shift());
        }
      }
      next();
    });
  }

  /* ——— 搜索添加自选 / 指数 ——— */
  function searchSuggest(q) {
    return jsonp('https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q), 'cb')
      .then(function (r) { return (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || []; });
  }
  function bindSuggest(input, box, onPick) {
    var t = null;
    input.addEventListener('input', function () {
      clearTimeout(t);
      var q = input.value.trim();
      if (!q) { box.innerHTML = ''; box.hidden = true; return; }
      t = setTimeout(function () {
        searchSuggest(q).then(function (list) {
          if (!list.length) { box.innerHTML = '<div class="q-sug-empty">没有找到匹配的标的</div>'; box.hidden = false; return; }
          box.innerHTML = list.map(function (it) {
            var id = it.QuoteID || ((it.MarketType === '1' ? '1' : '0') + '.' + it.Code);
            return '<button type="button" class="q-sug" data-add="' + esc(id) + '" data-name="' + esc(it.Name || '') + '">' +
              '<span>' + esc(it.Name) + '</span><span class="q-code">' + esc(it.Code) + '</span>' +
              '<span class="q-sug-type">' + esc(it.SecurityTypeName || '') + '</span></button>';
          }).join('');
          box.hidden = false;
        }).catch(function () {
          box.innerHTML = '<div class="q-sug-empty">搜索接口暂时不可用</div>';
          box.hidden = false;
        });
      }, 300);
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      box.hidden = true;
      input.value = '';
      onPick(b.dataset.add, b.dataset.name);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.q-search-wrap')) box.hidden = true;
    });
  }

  function bindSearch() {
    var input = $('[data-q-search]');
    var box = $('[data-q-suggest]');
    bindSuggest(input, box, function (id, name) {
      rememberName(id, name);
      if (watch.indexOf(id) < 0) { watch.push(id); store.set('quantWatch', watch); }
      renderWatch(quoteRows);
      loadQuotes();
      loadHist(id).then(function () { renderMatrix(); renderPerf(); renderCorr(); renderScatter(); });
    });
  }

  function bindIdxSearch() {
    var input = $('[data-q-idx-search]');
    var box = $('[data-q-idx-suggest]');
    if (!input || !box) return;
    bindSuggest(input, box, function (id, name) {
      rememberName(id, name);
      if (indices.indexOf(id) < 0) { indices.push(id); store.set('quantIdx', indices); }
      renderIndices(quoteRows);
      loadQuotes();
      loadHist(id).then(function () { renderPerf(); renderCorr(); renderScatter(); });
    });
    $('[data-q-indices]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-idx-del]');
      if (!b) return;
      indices = indices.filter(function (id) { return id !== b.dataset.idxDel; });
      store.set('quantIdx', indices);
      renderIndices(quoteRows);
      renderPerf();
      renderCorr();
      renderScatter();
      loadQuotes();
    });
    var reset = $('[data-q-idx-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        indices = DEFAULT_INDICES.map(function (i) { return i[0]; });
        store.set('quantIdx', indices);
        renderIndices(quoteRows);
        loadQuotes();
        loadHistAll();
      });
    }
  }

  /* ——— 基金 ——— */
  function builtinCodes() {
    return FUND_TYPES.map(function (f) { return f.code; }).filter(function (c) { return removedFunds.indexOf(c) < 0; });
  }
  function allFundCodes() { return builtinCodes().concat(extraFunds); }
  function fundTypeOf(code) {
    var hit = FUND_TYPES.filter(function (f) { return f.code === code; })[0];
    if (hit) return hit.type;
    var meta = fundMeta[code];
    return meta && meta.type ? meta.type : '自选';
  }
  function fundNameOf(code, fallback) {
    var meta = fundMeta[code];
    return (meta && meta.name) || fallback || code;
  }
  function fundExtraOf(code) { return (fundExtra.m && fundExtra.m[code]) || null; }
  function fundPeriod(code, key) {
    var ex = fundExtraOf(code);
    return ex && ex.p ? ex.p[key] : null;
  }
  function fundStats(code) {
    var ex = fundExtraOf(code);
    if (!ex || !ex.nav || ex.nav.length < 20) return null;
    var c = ex.nav.map(function (p) { return p[1]; });
    var lr = [];
    for (var i = 1; i < c.length; i++) lr.push(Math.log(c[i] / c[i - 1]));
    var m = lr.reduce(function (a, b) { return a + b; }, 0) / lr.length;
    var sd = Math.sqrt(lr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (lr.length - 1));
    var peak = -Infinity;
    var dd = 0;
    c.forEach(function (x) {
      if (x > peak) peak = x;
      var d = x / peak - 1;
      if (d < dd) dd = d;
    });
    var annRet = (Math.pow(c[c.length - 1] / c[0], 244 / (c.length - 1)) - 1) * 100;
    var vol = sd * Math.sqrt(244) * 100;
    var up = lr.filter(function (x) { return x > 0; }).length;
    return {
      vol: vol,
      mdd: dd * 100,
      annRet: annRet,
      sharpe: vol ? (annRet - RF) / vol : null,
      calmar: dd ? annRet / Math.abs(dd * 100) : null,
      winRate: lr.length ? up / lr.length * 100 : null,
    };
  }
  function fundScore(code) {
    var p = fundPeriod(code, 'Y');
    if (!p && !fundPeriod(code, '1N')) return null;
    var g = function (key, span) {
      var item = fundPeriod(code, key);
      var v = item ? num(item.syl) : null;
      return v == null ? 0.5 : c01((v + span / 2) / span);
    };
    var rankItem = fundPeriod(code, '1N') || fundPeriod(code, '6Y');
    var rankS = rankItem && num(rankItem.rank) != null && num(rankItem.sc)
      ? c01(1 - num(rankItem.rank) / num(rankItem.sc)) : 0.5;
    var st = fundStats(code);
    var risk = st ? c01(1 - st.vol / 40) : 0.5;
    var ex = fundExtraOf(code);
    var evS = ex && ex.ev && ex.ev.avr != null ? c01(ex.ev.avr / 100) : 0.5;
    return Math.round(100 * (0.15 * g('Y', 20) + 0.15 * g('3Y', 40) + 0.1 * g('6Y', 60) + 0.15 * g('1N', 80) +
      0.15 * rankS + 0.1 * risk + 0.2 * evS));
  }
  function rankText(code) {
    var keys = ['1N', '6Y', '3Y', 'Y'];
    for (var i = 0; i < keys.length; i++) {
      var it = fundPeriod(code, keys[i]);
      if (it && num(it.rank) != null && num(it.sc)) return it.rank + ' / ' + it.sc;
    }
    return '--';
  }

  function renderFunds() {
    var body = $('[data-q-funds]');
    if (!body) return;
    var rows = fundRows.slice();
    if (fundType) rows = rows.filter(function (r) { return fundTypeOf(r.FCODE) === fundType; });
    var val = function (r) { var n = Number(r.NAVCHGRT); return isFinite(n) ? n : null; };
    var sc = function (r) { var s = fundScore(r.FCODE); return s == null ? -1 : s; };
    rows.sort(function (a, b) {
      if (fundSort === 'chg-asc') return (val(a) == null ? 999 : val(a)) - (val(b) == null ? 999 : val(b));
      if (fundSort === 'nav-desc') return Number(b.NAV || 0) - Number(a.NAV || 0);
      if (fundSort === 'score') return sc(b) - sc(a);
      if (fundSort === 'y1') {
        var x = fundPeriod(a.FCODE, '1N');
        var y = fundPeriod(b.FCODE, '1N');
        return (y ? num(y.syl) || -999 : -999) - (x ? num(x.syl) || -999 : -999);
      }
      if (fundSort === 'code') return a.FCODE < b.FCODE ? -1 : 1;
      return (val(b) == null ? -999 : val(b)) - (val(a) == null ? -999 : val(a));
    });
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="12" class="q-empty">这个分类下还没有基金。</td></tr>';
      return;
    }
    body.innerHTML = rows.map(function (r) {
      var chg = r.NAVCHGRT;
      var hasChg = chg != null && chg !== '--' && chg !== '';
      var s = fundScore(r.FCODE);
      var cell = function (key, span) {
        var it = fundPeriod(r.FCODE, key);
        var v = it ? num(it.syl) : null;
        return '<td class="q-num ' + cls(v) + '" style="' + heat(v, span) + '">' + (v == null ? '--' : pct(v)) + '</td>';
      };
      var ex = fundExtraOf(r.FCODE);
      var nav = ex && ex.nav ? ex.nav.map(function (p) { return p[1]; }) : null;
      var line = spark(nav, 96, 26);
      var meta = fundMeta[r.FCODE] || {};
      var sub = meta.mgr || meta.company ? '<div class="q-sub">' + esc([meta.company, meta.mgr].filter(Boolean).join(' · ')) + '</div>' : '';
      return '<tr>' +
        '<td class="q-code">' + esc(r.FCODE) + '</td>' +
        '<td>' + esc(fundNameOf(r.FCODE, r.SHORTNAME)) + sub + '<div class="q-spark-m">' + line + '</div></td>' +
        '<td><span class="q-type">' + esc(fundTypeOf(r.FCODE)) + '</span></td>' +
        '<td class="q-num">' + fmt(r.NAV, 4) + '</td>' +
        '<td class="q-num ' + (hasChg ? cls(chg) : 'q-flat') + '">' + (hasChg ? sign(chg) + '%' : '--') + '</td>' +
        cell('Y', 20) + cell('1N', 60) + cell('JN', 60) +
        '<td class="q-num q-hide-sm">' + rankText(r.FCODE) + '</td>' +
        '<td class="q-spark-cell q-hide-sm">' + line + '</td>' +
        '<td class="q-num q-score ' + ratingCls(s) + '" style="' + heatScore(s) + '">' + (s == null ? '--' : s) + '</td>' +
        '<td><button type="button" class="q-del" data-fund-del="' + esc(r.FCODE) + '" aria-label="删除">×</button></td>' +
        '</tr>';
    }).join('');
  }

  function renderFundMatrix() {
    var body = $('[data-q-fmatrix]');
    if (!body) return;
    if (!fundRows.length) {
      body.innerHTML = '<tr><td colspan="22" class="q-empty">基金数据加载中…</td></tr>';
      return;
    }
    var rows = fundRows.map(function (r) {
      return { r: r, s: fundScore(r.FCODE) };
    }).sort(function (a, b) { return (b.s == null ? -1 : b.s) - (a.s == null ? -1 : a.s); });
    var cats = [];
    rows.forEach(function (it) {
      var ex = fundExtraOf(it.r.FCODE);
      if (ex && ex.ev && ex.ev.cats.length) cats = ex.ev.cats;
    });
    body.innerHTML = rows.map(function (it) {
      var code = it.r.FCODE;
      var st = fundStats(code);
      var ex = fundExtraOf(code);
      var ev = ex && ex.ev ? ex.ev.data : [];
      var cell = function (key, span) {
        var p = fundPeriod(code, key);
        var v = p ? num(p.syl) : null;
        return '<td class="q-num ' + cls(v) + '" style="' + heat(v, span) + '">' + (v == null ? '--' : pct(v)) + '</td>';
      };
      var evCells = cats.map(function (c, i) {
        var v = num(ev[i]);
        return '<td class="q-num" style="' + heatScore(v) + '">' + (v == null ? '--' : v) + '</td>';
      }).join('');
      return '<tr>' +
        '<td>' + esc(fundNameOf(code, it.r.SHORTNAME)) + '</td>' +
        cell('Y', 20) + cell('3Y', 40) + cell('6Y', 60) + cell('1N', 80) + cell('2N', 100) + cell('3N', 150) + cell('5N', 200) + cell('JN', 60) +
        '<td class="q-num">' + rankText(code) + '</td>' +
        '<td class="q-num">' + (st ? st.annRet.toFixed(1) + '%' : '--') + '</td>' +
        '<td class="q-num">' + (st ? st.vol.toFixed(1) + '%' : '--') + '</td>' +
        '<td class="q-num q-down">' + (st ? st.mdd.toFixed(1) + '%' : '--') + '</td>' +
        '<td class="q-num ' + cls(st && st.sharpe) + '">' + (st && st.sharpe != null ? st.sharpe.toFixed(2) : '--') + '</td>' +
        '<td class="q-num ' + cls(st && st.calmar) + '">' + (st && st.calmar != null ? st.calmar.toFixed(2) : '--') + '</td>' +
        '<td class="q-num">' + (st && st.winRate != null ? st.winRate.toFixed(1) + '%' : '--') + '</td>' +
        evCells +
        '<td class="q-num q-score ' + ratingCls(it.s) + '" style="' + heatScore(it.s) + '">' + (it.s == null ? '--' : it.s) + '</td>' +
        '</tr>';
    }).join('');
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  var fundxStat = { ok: 0, bad: 0 };
  function loadFundExtra(force) {
    var codes = allFundCodes();
    var stale = fundExtra.d !== today();
    var need = codes.filter(function (c) { return force || stale || !fundExtra.m[c]; });
    if (!need.length) { renderFunds(); renderFundMatrix(); return Promise.resolve(); }
    fundxStat = { ok: 0, bad: 0 };
    var queue = need.slice();
    var running = 0;
    return new Promise(function (resolve) {
      function runOne(code) {
        Promise.all([fetchFundPeriod(code), fetchFundNav(code)]).then(function (res) {
          fundExtra.m[code] = { p: res[0], nav: res[1] ? res[1].nav : null, ev: res[1] ? res[1].ev : null };
          if (res[1]) fundxStat.ok++; else fundxStat.bad++;
          running--;
          renderFunds();
          renderFundMatrix();
          next();
        });
      }
      function next() {
        if (!queue.length && !running) {
          fundExtra.d = today();
          store.set('quantFundExtra', fundExtra);
          setHealth('fundx', fundxStat.ok > 0, fundxStat.ok + '/' + (fundxStat.ok + fundxStat.bad) + ' 只成功',
            fundxStat.ok ? '' : '阶段涨幅与净值走势接口不可用');
          renderFunds();
          renderFundMatrix();
          resolve();
          return;
        }
        while (running < 3 && queue.length) {
          running++;
          runOne(queue.shift());
        }
      }
      next();
    });
  }

  function fetchFundPeriod(code) {
    var url = 'https://fundmobapi.eastmoney.com/FundMNewApi/FundMNPeriodIncrease?FCODE=' + code +
      '&deviceid=1&plat=Android&product=EFund&version=6.5.5';
    var attempt = function (n) {
      return jsonp(url, 'callback').then(function (r) {
        var map = {};
        ((r && r.Datas) || []).forEach(function (it) {
          map[it.title] = { syl: it.syl, rank: it.rank, sc: it.sc };
        });
        if (!Object.keys(map).length) throw new Error('empty');
        return map;
      }).catch(function (err) {
        if (n >= 1) throw err;
        return sleep(600).then(function () { return attempt(n + 1); });
      });
    };
    return attempt(0).catch(function () { return {}; });
  }

  /* 净值走势 + 五维能力评分来自天天基金的 pingzhongdata 脚本（NetDiagram 接口经常 404） */
  var PZ_GLOBALS = ['Data_netWorthTrend', 'Data_performanceEvaluation'];
  function fetchFundNav(code) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { finish(null); }, 15000);
      function finish(res) {
        if (done) return;
        done = true;
        clearTimeout(t);
        s.remove();
        PZ_GLOBALS.forEach(function (k) { try { delete window[k]; } catch (e) { window[k] = undefined; } });
        resolve(res);
      }
      s.onerror = function () { finish(null); };
      s.onload = function () {
        var trend = window.Data_netWorthTrend || [];
        var ev = window.Data_performanceEvaluation || null;
        var nav = trend.slice(-250).map(function (it) {
          var d = new Date(it.x);
          var label = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          return [label, Number(it.y)];
        }).filter(function (p) { return isFinite(p[1]) && p[1] > 0; });
        if (!nav.length) { finish(null); return; }
        finish({
          nav: nav,
          ev: ev && ev.data ? { avr: num(ev.avr), cats: ev.categories || [], data: ev.data || [] } : null,
        });
      };
      s.src = 'https://fund.eastmoney.com/pingzhongdata/' + code + '.js';
      document.head.appendChild(s);
    });
  }

  /* 净值接口挂掉时，用已拿到的净值走势兜底出行，不至于整张表空白 */
  function fallbackFundRows() {
    return allFundCodes().map(function (code) {
      var ex = fundExtraOf(code);
      if (!ex || !ex.nav || !ex.nav.length) return null;
      var n = ex.nav.length;
      var nav = ex.nav[n - 1][1];
      var chg = n > 1 ? (nav / ex.nav[n - 2][1] - 1) * 100 : null;
      return { FCODE: code, SHORTNAME: fundNameOf(code, code), NAV: nav, NAVCHGRT: chg };
    }).filter(Boolean);
  }

  async function loadFunds(force) {
    var now = Date.now();
    if (!force && now - lastFund < 5 * 60000) return;
    var codes = allFundCodes();
    if (!codes.length) { fundRows = []; renderFunds(); renderFundMatrix(); return; }
    loadFundExtra(force);
    try {
      var r = await jsonp('https://fundmobapi.eastmoney.com/FundMNewApi/FundMNFInfo?pageIndex=1&pageSize=80&plat=Android&appType=ttjj&product=EFund&Version=1&deviceid=1&Fcodes=' + codes.join(','), 'callback');
      fundRows = (r && r.Datas) || [];
      lastFund = now;
      setHealth('fund', fundRows.length > 0, '天天基金');
      renderFunds();
      renderFundMatrix();
    } catch (err) {
      fundRows = fallbackFundRows();
      setHealth('fund', fundRows.length > 0, fundRows.length ? '净值走势推算' : '', fundRows.length ? '' : '基金净值接口不可用');
      if (!fundRows.length) {
        $('[data-q-funds]').innerHTML = '<tr><td colspan="12" class="q-empty">基金接口暂时不可用，点“立即刷新”重试。</td></tr>';
      } else {
        renderFunds();
        renderFundMatrix();
      }
    }
  }

  function addFund(code, meta) {
    if (!/^\d{6}$/.test(code)) return false;
    if (meta) {
      fundMeta[code] = meta;
      store.set('quantFundMeta', fundMeta);
    }
    var all = allFundCodes();
    if (all.indexOf(code) >= 0) return true;
    if (FUND_TYPES.some(function (f) { return f.code === code; })) {
      removedFunds = removedFunds.filter(function (c) { return c !== code; });
      store.set('quantFundRemoved', removedFunds);
    } else {
      extraFunds.push(code);
      store.set('quantFunds', extraFunds);
    }
    return true;
  }

  function removeFund(code) {
    if (FUND_TYPES.some(function (f) { return f.code === code; })) {
      removedFunds.push(code);
      store.set('quantFundRemoved', removedFunds);
    } else {
      extraFunds = extraFunds.filter(function (c) { return c !== code; });
      store.set('quantFunds', extraFunds);
    }
    fundRows = fundRows.filter(function (r) { return r.FCODE !== code; });
    renderFunds();
    renderFundMatrix();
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
    var reset = $('[data-q-fund-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        removedFunds = [];
        store.set('quantFundRemoved', removedFunds);
        loadFunds(true);
      });
    }
    $('[data-q-funds]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-fund-del]');
      if (b) removeFund(b.dataset.fundDel);
    });

    var input = $('[data-q-fund-add]');
    var box = $('[data-q-fund-suggest]');
    var t = null;
    if (input && box) {
      input.addEventListener('input', function () {
        clearTimeout(t);
        var q = input.value.trim();
        if (!q) { box.innerHTML = ''; box.hidden = true; return; }
        t = setTimeout(function () {
          jsonp('https://fundsuggest.eastmoney.com/FundSearch/api/FundSearchAPI.ashx?m=1&key=' + encodeURIComponent(q), 'callback')
            .then(function (r) {
              var list = (r && r.Datas) || [];
              if (!list.length) { box.innerHTML = '<div class="q-sug-empty">没有找到匹配的基金</div>'; box.hidden = false; return; }
              box.innerHTML = list.slice(0, 8).map(function (it) {
                var bi = it.FundBaseInfo || {};
                var meta = { name: it.NAME || '', type: bi.FTYPE || '自选', company: bi.JJGS || '', mgr: bi.JJJL || '' };
                return '<button type="button" class="q-sug" data-fund-add-code="' + esc(it.CODE) + '" data-fund-meta="' + esc(JSON.stringify(meta)) + '">' +
                  '<span>' + esc(it.NAME) + '</span><span class="q-code">' + esc(it.CODE) + '</span>' +
                  '<span class="q-sug-type">' + esc(bi.FTYPE || '') + '</span></button>';
              }).join('');
              box.hidden = false;
            }).catch(function () {
              box.innerHTML = '<div class="q-sug-empty">基金搜索接口暂时不可用，可直接输入 6 位代码回车添加</div>';
              box.hidden = false;
            });
        }, 300);
      });
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-fund-add-code]');
        if (!b) return;
        var meta = {};
        try { meta = JSON.parse(b.dataset.fundMeta || '{}'); } catch (err) {}
        addFund(b.dataset.fundAddCode, meta);
        box.hidden = true;
        input.value = '';
        loadFunds(true);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        var code = input.value.trim();
        if (!addFund(code)) { input.value = ''; input.placeholder = '请输入 6 位基金代码'; return; }
        input.value = '';
        box.hidden = true;
        loadFunds(true);
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.q-search-wrap')) box.hidden = true;
      });
    }
  }

  /* ——— 股票量化详情弹窗 ——— */
  function renderDetailChart() {
    var box = $('[data-q-d-spark]');
    if (!box || !detailId) return;
    var bars = (hist[detailId] || []).slice(-detailRange);
    box.innerHTML = klineChart(bars, 640, 260);
    $$('[data-q-d-range]').forEach(function (b) {
      b.classList.toggle('active', Number(b.dataset.qDRange) === detailRange);
    });
  }
  /* 详情弹窗里的「相关指数」：这只票跟着哪些指数走 */
  var EXTRA_BENCH = [['1.000300', '沪深300'], ['1.000905', '中证500'], ['0.399005', '中小100']];
  function benchIds() {
    var ids = indices.slice();
    EXTRA_BENCH.forEach(function (b) { if (ids.indexOf(b[0]) < 0) ids.push(b[0]); });
    return ids;
  }
  function benchName(id) {
    for (var i = 0; i < EXTRA_BENCH.length; i++) if (EXTRA_BENCH[i][0] === id) return EXTRA_BENCH[i][1];
    return nameOf(id);
  }
  function corrBarsHtml(rows) {
    if (!rows.length) return '<div class="q-na">历史数据还不够，暂时算不出相关性。</div>';
    return '<ul class="q-corr-list">' + rows.map(function (r) {
      var w = Math.min(100, Math.abs(r.v) * 100).toFixed(0);
      return '<li><span class="q-corr-nm">' + esc(r.name) + '</span>' +
        '<span class="q-corr-bar"><i class="' + (r.v >= 0 ? 'q-up' : 'q-down') + '" style="width:' + w + '%"></i></span>' +
        '<span class="q-corr-val ' + (r.v >= 0 ? 'q-up' : 'q-down') + '">' + r.v.toFixed(2) + '</span>' +
        '<span class="q-corr-tag">' + corrTag(r.v) + '</span></li>';
    }).join('') + '</ul>';
  }
  function corrTag(v) {
    var a = Math.abs(v);
    if (a >= 0.8) return '几乎同步';
    if (a >= 0.6) return '强相关';
    if (a >= 0.4) return '中等相关';
    if (a >= 0.2) return '弱相关';
    return '基本无关';
  }
  var detailCorrTried = {};
  var detailLazyTried = {};
  function renderDetailCorr() {
    var box = $('[data-q-d-corr]');
    if (!box || !detailId) return;
    var mine = retSeries(detailId);
    var rows = [];
    var pending = [];
    benchIds().forEach(function (id) {
      if (id === detailId) return;
      if (!(hist[id] || []).length) {
        /* 每个指数只试一次，接口没数据就不再反复请求 */
        if (!detailCorrTried[id]) { detailCorrTried[id] = 1; pending.push(id); }
        return;
      }
      var v = corrAligned(mine, retSeries(id));
      if (v != null) rows.push({ name: benchName(id), v: v });
    });
    rows.sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
    box.innerHTML = corrBarsHtml(rows);
    if (pending.length) {
      var keep = detailId;
      Promise.all(pending.map(function (id) { return loadHist(id); })).then(function () {
        if (detailId === keep) renderDetailCorr();
      });
    }
  }

  function openDetail(id) {
    var modal = $('[data-q-detail-modal]');
    if (!modal) return;
    detailId = id;
    var m = metricOf(id);
    var q = quoteOf(id);
    var s = scoreOf(m);
    $('[data-q-d-name]').textContent = nameOf(id);
    $('[data-q-d-code]').textContent = id.split('.')[1];
    var price = $('[data-q-d-price]');
    price.textContent = q ? fmt(q.f2) : '--';
    price.className = 'q-d-price ' + (q ? cls(q.f3) : 'q-flat');
    $('[data-q-d-chg]').textContent = q ? sign(q.f4) + '　' + sign(q.f3) + '%' : '--';
    $('[data-q-d-chg]').className = 'q-d-chg ' + (q ? cls(q.f3) : 'q-flat');
    $('[data-q-d-score]').textContent = s == null ? '--' : s + ' 分 · ' + rating(s);
    $('[data-q-d-score]').className = 'q-d-score ' + ratingCls(s);
    renderDetailChart();
    renderDetailCorr();
    var items = [
      ['近 5 日', pct(m && m.ret5), cls(m && m.ret5)],
      ['近 20 日', pct(m && m.ret20), cls(m && m.ret20)],
      ['近 60 日', pct(m && m.ret60), cls(m && m.ret60)],
      ['近 120 日', pct(m && m.ret120), cls(m && m.ret120)],
      ['年化收益', pct(m && m.annRet), cls(m && m.annRet)],
      ['年化波动率', m && m.vol20 != null ? m.vol20.toFixed(1) + '%' : '--', ''],
      ['最大回撤', m && m.mdd != null ? m.mdd.toFixed(1) + '%' : '--', 'q-down'],
      ['夏普比率', m && m.sharpe != null ? m.sharpe.toFixed(2) : '--', cls(m && m.sharpe)],
      ['卡玛比率', m && m.calmar != null ? m.calmar.toFixed(2) : '--', cls(m && m.calmar)],
      ['上涨天数占比', m && m.winRate != null ? m.winRate.toFixed(1) + '%' : '--', ''],
      ['RSI(14)', m && m.rsi14 != null ? m.rsi14.toFixed(1) : '--', ''],
      ['MACD 柱', m && m.macdHist != null ? m.macdHist.toFixed(3) : '--', cls(m && m.macdHist)],
      ['KDJ / J 值', m && m.kdjJ != null ? m.kdjJ.toFixed(1) : '--', ''],
      ['BOLL 位置', m && m.bollPb != null ? (m.bollPb * 100).toFixed(0) + '%' : '--', ''],
      ['量比(5/20)', m && m.vr != null ? m.vr.toFixed(2) : '--', ''],
      ['MA5', m && m.ma5 != null ? m.ma5.toFixed(2) : '--', ''],
      ['MA20', m && m.ma20 != null ? m.ma20.toFixed(2) : '--', ''],
      ['MA60', m && m.ma60 != null ? m.ma60.toFixed(2) : '--', ''],
      ['均线状态', trendText(m), ''],
    ];
    $('[data-q-d-grid]').innerHTML = items.map(function (it) {
      return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span>' +
        '<span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
    }).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var dlg = $('.q-modal-dialog', modal);
    if (dlg) dlg.focus();
    /* 从推荐榜点进来的标的不在自选里：现拉日线和行情，再重画一遍。
       每个标的只补拉一次，接口没数据就停在空态，不反复重画。 */
    var keep = id;
    var tried = detailLazyTried[id] || (detailLazyTried[id] = {});
    if (!tried.hist && !(hist[id] || []).length) {
      tried.hist = 1;
      loadHist(id).then(function () { if (detailId === keep) openDetail(keep); });
    }
    if (!tried.quote && !quoteOf(id)) {
      tried.quote = 1;
      fetchEastmoney([id]).catch(function () { return fetchTencent([id]); }).then(function (rows) {
        if (!rows || !rows.length) return;
        rows.forEach(function (r) {
          rememberName(r.f13 + '.' + r.f12, r.f14);
          var i = quoteRows.findIndex(function (x) { return x.f13 + '.' + x.f12 === r.f13 + '.' + r.f12; });
          if (i >= 0) quoteRows[i] = r; else quoteRows.push(r);
        });
        if (detailId === keep) openDetail(keep);
      }).catch(function () {});
    }
  }
  function closeDetail() {
    var modal = $('[data-q-detail-modal]');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    detailId = null;
    document.body.style.overflow = '';
  }

  /* ——— 新闻 ——— */
  function renderNews() {
    var box = $('[data-q-news]');
    var kwEl = $('[data-q-news-kw]');
    var kw = kwEl ? (kwEl.value || '').trim().toLowerCase() : '';
    var rows = newsItems.filter(function (n) { return !kw || n.text.toLowerCase().indexOf(kw) >= 0; });
    if (!rows.length) {
      box.innerHTML = '<li class="q-empty">没有匹配的新闻。</li>';
      return;
    }
    box.innerHTML = rows.map(function (n) {
      return '<li class="q-news-item">' +
        '<time class="q-news-time" title="' + esc(n.time || '') + '">' + esc((n.time || '').slice(0, 16)) + '</time>' +
        '<div class="q-news-body">' +
        (n.url
          ? '<button type="button" class="q-news-text" data-news="' + esc(n.url) + '" data-news-title="' + esc(n.text.slice(0, 40)) + '">' + esc(n.text) + '</button>'
          : esc(n.text)) +
        (n.tag ? '<span class="q-type">' + esc(n.tag) + '</span>' : '') +
        (n.url ? '<a class="q-news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">新窗口 ↗</a>' : '') +
        '</div></li>';
    }).join('');
  }

  function newsFromSina() {
    return jsonp('https://zhibo.sina.com.cn/api/zhibo/feed?page=1&page_size=100&zhibo_id=152&dire=f&dpc=1', 'callback')
      .then(function (r) {
        var list = (r && r.result && r.result.data && r.result.data.feed && r.result.data.feed.list) || [];
        if (!list.length) throw new Error('empty');
        return list.map(function (it) {
          var tag = '';
          try { var ext = JSON.parse(it.ext || '{}'); tag = (ext.stocks || []).length ? '相关标的' : ''; } catch (e) {}
          var rawTag = typeof it.tag === 'string' ? it.tag : '';
          return { time: it.create_time || '', text: stripTags(it.rich_text || ''), url: it.docurl || '', tag: rawTag || tag };
        });
      });
  }
  /* 备用快讯源：东方财富 7×24，接口用 var ajaxResult=... 回填全局变量 */
  function newsFromEast() {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, 12000);
      function cleanup() { clearTimeout(t); s.remove(); try { delete window.ajaxResult; } catch (e) { window.ajaxResult = undefined; } }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      s.onerror = function () { fail('network'); };
      s.onload = function () {
        if (done) return;
        done = true;
        cleanup();
        var d = window.ajaxResult;
        var list = (d && d.LivesList) || [];
        if (!list.length) { reject(new Error('empty')); return; }
        resolve(list.map(function (it) {
          return { time: it.showtime || '', text: stripTags(it.digest || it.title || ''), url: it.url_m || it.url_w || '', tag: '' };
        }));
      };
      s.src = 'https://newsapi.eastmoney.com/kuaixun/v1/getlist_102_ajaxResult_30_1_.html';
      document.head.appendChild(s);
    });
  }
  async function loadNews(force) {
    var now = Date.now();
    if (!force && now - lastNews < 5 * 60000) return;
    try {
      newsItems = await newsFromSina();
      setHealth('news', true, '新浪财经');
    } catch (e1) {
      try {
        newsItems = await newsFromEast();
        setHealth('news', true, '东方财富');
      } catch (e2) {
        setHealth('news', false, '', '新浪与东方财富快讯都失败');
        if (!newsItems.length) $('[data-q-news]').innerHTML = '<li class="q-empty">新闻接口暂时不可用，点“立即刷新”重试。</li>';
        return;
      }
    }
    lastNews = now;
    renderNews();
    if (window.QuantAPI && window.QuantAPI.onLiveNews) window.QuantAPI.onLiveNews(newsItems);
  }

  function openNews(url, title) {
    var modal = $('[data-q-news-modal]');
    if (!modal || !url) return;
    $('[data-q-news-title]').textContent = title || '快讯详情';
    var frame = $('[data-q-news-frame]');
    var loading = $('[data-q-news-loading]');
    loading.hidden = false;
    frame.onload = function () { loading.hidden = true; };
    frame.src = url;
    $('[data-q-news-open]').href = url;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var dlg = $('.q-modal-dialog', modal);
    if (dlg) dlg.focus();
  }
  function closeNews() {
    var modal = $('[data-q-news-modal]');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    $('[data-q-news-frame]').src = 'about:blank';
    document.body.style.overflow = '';
  }

  function bindModals() {
    document.addEventListener('click', function (e) {
      var range = e.target.closest('[data-q-d-range]');
      if (range) { detailRange = Number(range.dataset.qDRange); renderDetailChart(); return; }
      var row = e.target.closest('[data-q-detail]');
      if (row && !e.target.closest('[data-del]') && !e.target.closest('[data-idx-del]')) { openDetail(row.dataset.qDetail); return; }
      var news = e.target.closest('[data-news]');
      if (news) { openNews(news.dataset.news, news.dataset.newsTitle); return; }
      if (e.target.closest('[data-q-detail-close]')) { closeDetail(); return; }
      if (e.target.closest('[data-q-news-close]')) { closeNews(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDetail(); closeNews(); }
    });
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
    $('[data-q-refresh]').addEventListener('click', function () {
      setStatus('正在重新拉取全部数据…');
      loadQuotes();
      loadFunds(true);
      loadNews(true);
      loadHistAll();
    });
    var kw = $('[data-q-news-kw]');
    if (kw) kw.addEventListener('input', renderNews);
    $('[data-q-watch]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]');
      if (!b) return;
      watch = watch.filter(function (id) { return id !== b.dataset.del; });
      store.set('quantWatch', watch);
      renderWatch(quoteRows);
      renderMatrix();
      renderPerf();
      renderCorr();
      renderScatter();
      loadQuotes();
    });
    var msort = $('[data-q-matrix]');
    if (msort) {
      var thead = msort.closest('table').querySelector('thead');
      thead.addEventListener('click', function (e) {
        var th = e.target.closest('[data-q-msort]');
        if (!th) return;
        var key = th.dataset.qMsort;
        if (mxSort.key === key) mxSort.dir = mxSort.dir === 'desc' ? 'asc' : 'desc';
        else { mxSort.key = key; mxSort.dir = 'desc'; }
        renderMatrix();
      });
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) loadQuotes(); });
  }

  /* pingzhongdata 没有 CORS 头，只能用 <script> 加载；这里把全局变量还原成脚本文本，
     交给增强模块在自己的沙箱里解析（它要的是源码字符串） */
  var PZ_TEXT_GLOBALS = [
    'Data_netWorthTrend', 'Data_ACWorthTrend', 'Data_rateInSimilarType', 'Data_rateInSimilarPersent',
    'Data_performanceEvaluation', 'Data_grandTotal', 'Data_currentFundManager', 'Data_assetAllocation',
    'Data_fundSharesPositions', 'Data_holderStructure', 'Data_fluctuationScale',
    'syl_1n', 'syl_6y', 'syl_3y', 'syl_1y', 'fS_name', 'fS_code',
  ];
  function pingzhongText(code) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, 20000);
      function cleanup() {
        clearTimeout(t);
        s.remove();
        PZ_TEXT_GLOBALS.forEach(function (k) { try { delete window[k]; } catch (e) { window[k] = undefined; } });
      }
      function fail(msg) { if (done) return; done = true; cleanup(); reject(new Error(msg)); }
      s.onerror = function () { fail('network'); };
      s.onload = function () {
        if (done) return;
        done = true;
        var parts = PZ_TEXT_GLOBALS.map(function (k) {
          var v = window[k];
          if (v === undefined) return 'var ' + k + '=null;';
          return 'var ' + k + '=' + JSON.stringify(v) + ';';
        });
        cleanup();
        resolve(parts.join('\n'));
      };
      s.src = 'https://fund.eastmoney.com/pingzhongdata/' + code + '.js';
      document.head.appendChild(s);
    });
  }

  /* 供 quant-recs.js / quant-compare.js 使用的公开接口 */
  window.QuantAPI = {
    esc: esc, fmt: fmt, pct: pct, num: num, cls: cls, sign: sign, heat: heat, heatScore: heatScore,
    rating: rating, ratingCls: ratingCls, stripTags: stripTags, jsonp: jsonp, amount: amount,
    pingzhongText: pingzhongText,
    renderNews: renderNews,
    newsSnapshot: function () { return newsItems.slice(); },
    newsCount: function () { return newsItems.length; },
    fundRowsSnapshot: function () { return fundRows.slice(); },
    fundMetaSnapshot: function () { return fundMeta; },
    fundScore: fundScore,
    fundTypeOf: fundTypeOf,
    fundPeriod: fundPeriod,
    fundStats: fundStats,
    fundNameOf: fundNameOf,
    isFundInList: function (code) { return allFundCodes().indexOf(code) >= 0; },
    addFundToList: function (code, meta) {
      var ok = addFund(code, meta);
      if (ok) loadFunds(true);
      return ok;
    },
    refreshFunds: function () { loadFunds(true); },
    watchSnapshot: function () { return watch.slice(); },
    indicesSnapshot: function () { return indices.slice(); },
    benchIds: benchIds,
    benchName: benchName,
    fetchHist: function (id) { return loadHist(id); },
    fetchLongHist: fetchLongHist,
    fetchQuotes: function (ids) {
      return fetchEastmoney(ids).catch(function () { return fetchTencent(ids); });
    },
    computeMetrics: computeMetrics,
    chartAttr: chartAttr,
    scoreFactors: scoreFactors,
    txCode: txCode,
    detailIdOf: function () { return detailId; },
    retSeriesOf: retSeriesOf,
    corrOf: corrOf,
    corrAligned: corrAligned,
    corrBarsHtml: corrBarsHtml,
    rememberName: rememberName,
    allIds: allIds,
    nameOf: nameOf,
    histSnapshot: function (id) { return (hist[id] || []).slice(); },
    metricOf: metricOf,
    scoreOf: scoreOf,
    quoteOf: quoteOf,
    toggleWatch: function (id, name) {
      rememberName(id, name);
      var i = watch.indexOf(id);
      if (i >= 0) watch.splice(i, 1);
      else watch.push(id);
      store.set('quantWatch', watch);
      renderWatch(quoteRows);
      renderMatrix();
      renderPerf();
      renderCorr();
      renderScatter();
      loadQuotes();
      if (i < 0) loadHist(id).then(function () { renderMatrix(); renderPerf(); renderCorr(); renderScatter(); });
      return i < 0;
    },
    openDetail: openDetail,
  };

  renderHealth();
  bindSearch();
  bindIdxSearch();
  bindFunds();
  bindControls();
  bindModals();
  tick();
  loadHistAll();
})();
