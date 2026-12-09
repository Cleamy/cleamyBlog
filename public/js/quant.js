(function () {
  var root = document.getElementById('quant-root');
  if (!root) return;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var INDICES = [
    ['1.000001', '上证指数'], ['0.399001', '深证成指'], ['0.399006', '创业板指'], ['1.000688', '科创50'],
    ['100.HSI', '恒生指数'], ['100.DJIA', '道琼斯'], ['100.NDX', '纳斯达克100'], ['100.SPX', '标普500'],
  ];
  var DEFAULT_WATCH = ['1.600519', '0.300750', '0.002594', '1.600036'];
  var FUND_TYPES = JSON.parse($('#quant-funds').textContent);
  var QUOTE_FIELDS = 'f2,f3,f4,f5,f6,f12,f13,f14,f15,f16,f17,f18';
  var HIST_LEN = 130;

  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  var watch = store.get('quantWatch', DEFAULT_WATCH);
  var names = store.get('quantNames', {});
  var extraFunds = store.get('quantFunds', []);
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
  var timer = null;
  var lastFund = 0;
  var lastNews = 0;

  /* ——— JSONP：这些公开接口靠 <script> 跨域调用 ——— */
  var seq = 0;
  function cbName(p) { return p + (++seq) + '_' + Date.now(); }

  function jsonp(url, param) {
    return new Promise(function (resolve, reject) {
      var name = cbName('qcb');
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, 12000);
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
  function c01(x) { return Math.max(0, Math.min(1, x)); }

  /* 接口没返回时，至少用本地缓存的名字兜底，避免显示成 1.600519 这种内部 id */
  var NAME_CACHE = {
    '1.600519': '贵州茅台', '0.300750': '宁德时代', '0.002594': '比亚迪', '1.600036': '招商银行',
    '1.000001': '上证指数', '0.399001': '深证成指', '0.399006': '创业板指', '1.000688': '科创50',
    '100.HSI': '恒生指数', '100.DJIA': '道琼斯', '100.NDX': '纳斯达克100', '100.SPX': '标普500',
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
  function setMStatus(text) {
    var el = $('[data-q-mstatus]');
    if (el) el.textContent = text;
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
      renderPerf();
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

  /* ——— 历史 K 线与量化指标 ——— */
  function sinaSymbol(id) {
    var c = txCode(id);
    return /^(sh|sz)/.test(c) ? c : '';
  }

  var histCache = store.get('quantHist', {});
  if (!histCache || typeof histCache !== 'object') histCache = {};

  /* 备用 K 线源：东方财富（新浪接口不可达时使用，同时覆盖港股/美股指数） */
  function fetchHistEast(id) {
    var p = String(id).split('.');
    if (p.length !== 2) return Promise.resolve([]);
    var url = 'https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=' + p[0] + '.' + p[1] +
      '&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&klt=101&fqt=1&end=20500101&lmt=' + HIST_LEN;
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
    if (cached && Date.now() - cached.t < 30 * 60000 && cached.bars && cached.bars.length) {
      hist[id] = cached.bars;
      histDone[id] = true;
      return Promise.resolve(cached.bars);
    }
    var sym = sinaSymbol(id);
    var viaSina = Promise.resolve([]);
    if (sym) {
      var name = cbName('qhk');
      var src = 'https://quotes.sina.cn/cn/api/jsonp_v2.php/' + name + '=/CN_MarketDataService.getKLineData?symbol=' +
        sym + '&scale=240&ma=no&datalen=' + HIST_LEN;
      viaSina = jsonpVar(src, name).then(function (list) {
        return (list || []).map(function (it) {
          return { d: it.day, o: Number(it.open), h: Number(it.high), l: Number(it.low), c: Number(it.close), v: Number(it.volume) };
        }).filter(function (b) { return isFinite(b.c) && b.c > 0; });
      }).catch(function () { return []; });
    }
    return viaSina.then(function (bars) {
      return bars.length ? bars : fetchHistEast(id);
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

  function computeMetrics(bars) {
    if (!bars || bars.length < 22) return null;
    var c = bars.map(function (b) { return b.c; });
    var v = bars.map(function (b) { return b.v; });
    var n = c.length;
    var last = c[n - 1];
    function ret(k) { return n > k ? (last / c[n - 1 - k] - 1) * 100 : null; }
    var lr = [];
    for (var i = 1; i < n; i++) lr.push(Math.log(c[i] / c[i - 1]));
    function stdev(arr) {
      if (arr.length < 5) return null;
      var m = arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
      var s = arr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (arr.length - 1);
      return Math.sqrt(s);
    }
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
    var v5 = avgVol(5);
    var v20 = avgVol(20);
    return {
      last: last,
      ret5: ret(5), ret20: ret(20), ret60: ret(60), ret120: ret(120),
      vol20: vol(20), vol60: vol(60),
      mdd: mdd(Math.min(n, 120)),
      ma5: ma(5), ma20: ma(20), ma60: ma(60),
      rsi14: rsi(14),
      vr: v5 && v20 ? v5 / v20 : null,
      bars: n,
    };
  }

  function scoreOf(m) {
    if (!m) return null;
    var mom20 = m.ret20 == null ? 0.5 : c01((m.ret20 + 15) / 30);
    var mom60 = m.ret60 == null ? 0.5 : c01((m.ret60 + 25) / 50);
    var trend = (m.ma20 != null && m.last > m.ma20 ? 0.5 : 0) + (m.ma20 != null && m.ma60 != null && m.ma20 > m.ma60 ? 0.5 : 0);
    var risk = m.vol20 == null ? 0.5 : c01(1 - m.vol20 / 60);
    var dd = m.mdd == null ? 0.5 : c01(1 + m.mdd / 40);
    var rsiS = m.rsi14 == null ? 0.5 : c01(1 - Math.abs(m.rsi14 - 55) / 40);
    var volS = m.vr == null ? 0.5 : c01(m.vr / 2);
    var s = 100 * (0.25 * mom20 + 0.15 * mom60 + 0.2 * trend + 0.15 * risk + 0.1 * dd + 0.1 * rsiS + 0.05 * volS);
    return Math.round(s);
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

  function metricOf(id) { return computeMetrics(hist[id]); }
  function quoteOf(id) {
    for (var i = 0; i < quoteRows.length; i++) {
      if (quoteRows[i].f13 + '.' + quoteRows[i].f12 === id) return quoteRows[i];
    }
    return null;
  }

  /* ——— 量化矩阵（股票） ——— */
  function renderMatrix() {
    var body = $('[data-q-matrix]');
    if (!body) return;
    if (!watch.length) {
      body.innerHTML = '<tr><td colspan="10" class="q-empty">还没有自选股，先在上面搜索添加。</td></tr>';
      return;
    }
    var rows = watch.map(function (id) {
      var m = metricOf(id);
      return { id: id, m: m, s: scoreOf(m) };
    }).sort(function (a, b) { return (b.s == null ? -1 : b.s) - (a.s == null ? -1 : a.s); });
    body.innerHTML = rows.map(function (r) {
      var m = r.m;
      if (!m) {
        return '<tr data-q-detail="' + esc(r.id) + '" class="q-row"><td>' + esc(nameOf(r.id)) + '</td>' +
          '<td colspan="9" class="q-empty">' + (histDone[r.id] ? '暂无历史数据（K 线接口未返回数据）' : '指标计算中…') + '</td></tr>';
      }
      return '<tr data-q-detail="' + esc(r.id) + '" class="q-row">' +
        '<td>' + esc(nameOf(r.id)) + '</td>' +
        '<td class="q-num ' + cls(m.ret5) + '" style="' + heat(m.ret5, 10) + '">' + pct(m.ret5) + '</td>' +
        '<td class="q-num ' + cls(m.ret20) + '" style="' + heat(m.ret20, 20) + '">' + pct(m.ret20) + '</td>' +
        '<td class="q-num ' + cls(m.ret60) + '" style="' + heat(m.ret60, 30) + '">' + pct(m.ret60) + '</td>' +
        '<td class="q-num">' + (m.vol20 == null ? '--' : m.vol20.toFixed(1) + '%') + '</td>' +
        '<td class="q-num q-down">' + (m.mdd == null ? '--' : m.mdd.toFixed(1) + '%') + '</td>' +
        '<td class="q-num">' + (m.rsi14 == null ? '--' : m.rsi14.toFixed(1)) + '</td>' +
        '<td class="q-num">' + (m.vr == null ? '--' : m.vr.toFixed(2)) + '</td>' +
        '<td class="q-num">' + trendText(m) + '</td>' +
        '<td class="q-num q-score ' + ratingCls(r.s) + '" style="' + heatScore(r.s) + '">' + (r.s == null ? '--' : r.s) + '</td>' +
        '</tr>';
    }).join('');
  }

  /* ——— 近期表现（指数 + 自选股） ——— */
  function renderPerf() {
    var body = $('[data-q-perf]');
    if (!body) return;
    var ids = INDICES.map(function (i) { return i[0]; }).concat(watch);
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
    var ids = INDICES.map(function (i) { return i[0]; }).concat(watch);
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
        if (!queue.length && !running) { resolve(); return; }
        while (running < 4 && queue.length) {
          running++;
          runOne(queue.shift());
        }
      }
      next();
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
      loadHist(id).then(function () { renderMatrix(); renderPerf(); });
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
    return { vol: sd * Math.sqrt(244) * 100, mdd: dd * 100 };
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
      var custom = extraFunds.indexOf(r.FCODE) >= 0;
      var s = fundScore(r.FCODE);
      var cell = function (key, span) {
        var it = fundPeriod(r.FCODE, key);
        var v = it ? num(it.syl) : null;
        return '<td class="q-num ' + cls(v) + '" style="' + heat(v, span) + '">' + (v == null ? '--' : pct(v)) + '</td>';
      };
      var ex = fundExtraOf(r.FCODE);
      var nav = ex && ex.nav ? ex.nav.map(function (p) { return p[1]; }) : null;
      var line = spark(nav, 96, 26);
      return '<tr>' +
        '<td class="q-code">' + esc(r.FCODE) + '</td>' +
        '<td>' + esc(r.SHORTNAME) + '<div class="q-spark-m">' + line + '</div></td>' +
        '<td><span class="q-type">' + esc(fundTypeOf(r.FCODE)) + '</span></td>' +
        '<td class="q-num">' + fmt(r.NAV, 4) + '</td>' +
        '<td class="q-num ' + (hasChg ? cls(chg) : 'q-flat') + '">' + (hasChg ? sign(chg) + '%' : '--') + '</td>' +
        cell('Y', 20) + cell('1N', 60) + cell('JN', 60) +
        '<td class="q-num q-hide-sm">' + rankText(r.FCODE) + '</td>' +
        '<td class="q-spark-cell q-hide-sm">' + line + '</td>' +
        '<td class="q-num q-score ' + ratingCls(s) + '" style="' + heatScore(s) + '">' + (s == null ? '--' : s) + '</td>' +
        '<td>' + (custom ? '<button type="button" class="q-del" data-fund-del="' + esc(r.FCODE) + '" aria-label="删除">×</button>' : '') + '</td>' +
        '</tr>';
    }).join('');
  }

  function renderFundMatrix() {
    var body = $('[data-q-fmatrix]');
    if (!body) return;
    if (!fundRows.length) {
      body.innerHTML = '<tr><td colspan="15" class="q-empty">基金数据加载中…</td></tr>';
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
        '<td>' + esc(it.r.SHORTNAME) + '</td>' +
        cell('Y', 20) + cell('3Y', 40) + cell('6Y', 60) + cell('1N', 80) + cell('JN', 60) +
        '<td class="q-num">' + rankText(code) + '</td>' +
        '<td class="q-num">' + (st ? st.vol.toFixed(1) + '%' : '--') + '</td>' +
        '<td class="q-num q-down">' + (st ? st.mdd.toFixed(1) + '%' : '--') + '</td>' +
        evCells +
        '<td class="q-num q-score ' + ratingCls(it.s) + '" style="' + heatScore(it.s) + '">' + (it.s == null ? '--' : it.s) + '</td>' +
        '</tr>';
    }).join('');
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadFundExtra(force) {
    var codes = allFundCodes();
    var stale = fundExtra.d !== today();
    var need = codes.filter(function (c) { return force || stale || !fundExtra.m[c]; });
    if (!need.length) { renderFunds(); renderFundMatrix(); return Promise.resolve(); }
    var queue = need.slice();
    var running = 0;
    return new Promise(function (resolve) {
      function runOne(code) {
        Promise.all([fetchFundPeriod(code), fetchFundNav(code)]).then(function (res) {
          fundExtra.m[code] = { p: res[0], nav: res[1] ? res[1].nav : null, ev: res[1] ? res[1].ev : null };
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

  async function loadFunds(force) {
    var now = Date.now();
    if (!force && now - lastFund < 5 * 60000) return;
    var codes = allFundCodes();
    if (!codes.length) { fundRows = []; renderFunds(); renderFundMatrix(); return; }
    try {
      var r = await jsonp('https://fundmobapi.eastmoney.com/FundMNewApi/FundMNFInfo?pageIndex=1&pageSize=80&plat=Android&appType=ttjj&product=EFund&Version=1&deviceid=1&Fcodes=' + codes.join(','), 'callback');
      fundRows = (r && r.Datas) || [];
      lastFund = now;
      renderFunds();
      renderFundMatrix();
      loadFundExtra(force);
    } catch (err) {
      $('[data-q-funds]').innerHTML = '<tr><td colspan="12" class="q-empty">基金接口暂时不可用，稍后重试。</td></tr>';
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
      delete fundExtra.m[code];
      store.set('quantFundExtra', fundExtra);
      renderFunds();
      renderFundMatrix();
    });
  }

  /* ——— 股票量化详情弹窗 ——— */
  function openDetail(id) {
    var modal = $('[data-q-detail-modal]');
    if (!modal) return;
    var m = metricOf(id);
    var q = quoteOf(id);
    var bars = hist[id] || [];
    var closes = bars.map(function (b) { return b.c; });
    var s = scoreOf(m);
    $('[data-q-d-name]').textContent = nameOf(id);
    $('[data-q-d-code]').textContent = id.split('.')[1];
    var price = $('[data-q-d-price]');
    price.textContent = q ? fmt(q.f2) : '--';
    price.className = 'q-d-price ' + (q ? cls(q.f3) : 'q-flat');
    $('[data-q-d-chg]').textContent = q ? sign(q.f4) + '　' + sign(q.f3) + '%' : '--';
    $('[data-q-d-chg]').className = 'q-d-chg ' + (q ? cls(q.f3) : 'q-flat');
    $('[data-q-d-spark]').innerHTML = spark(closes, 640, 180);
    $('[data-q-d-score]').textContent = s == null ? '--' : s + ' 分 · ' + rating(s);
    $('[data-q-d-score]').className = 'q-d-score ' + ratingCls(s);
    var items = [
      ['近 5 日', pct(m && m.ret5), cls(m && m.ret5)],
      ['近 20 日', pct(m && m.ret20), cls(m && m.ret20)],
      ['近 60 日', pct(m && m.ret60), cls(m && m.ret60)],
      ['近 120 日', pct(m && m.ret120), cls(m && m.ret120)],
      ['年化波动率', m && m.vol20 != null ? m.vol20.toFixed(1) + '%' : '--', ''],
      ['最大回撤', m && m.mdd != null ? m.mdd.toFixed(1) + '%' : '--', 'q-down'],
      ['RSI(14)', m && m.rsi14 != null ? m.rsi14.toFixed(1) : '--', ''],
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
  }
  function closeDetail() {
    var modal = $('[data-q-detail-modal]');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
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
    box.innerHTML = rows.map(function (n, i) {
      return '<li class="q-news-item">' +
        '<time class="q-news-time">' + esc(n.time.slice(11, 16)) + '</time>' +
        '<div class="q-news-body">' +
        (n.url
          ? '<button type="button" class="q-news-text" data-news="' + esc(n.url) + '" data-news-title="' + esc(n.text.slice(0, 40)) + '">' + esc(n.text) + '</button>'
          : esc(n.text)) +
        (n.tag ? '<span class="q-type">' + esc(n.tag) + '</span>' : '') +
        (n.url ? '<a class="q-news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">新窗口 ↗</a>' : '') +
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
      var row = e.target.closest('[data-q-detail]');
      if (row && !e.target.closest('[data-del]')) { openDetail(row.dataset.qDetail); return; }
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
      loadQuotes();
      loadFunds(true);
      loadNews(true);
      loadHistAll();
    });
    $('[data-q-news-kw]').addEventListener('input', renderNews);
    $('[data-q-watch]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]');
      if (!b) return;
      watch = watch.filter(function (id) { return id !== b.dataset.del; });
      store.set('quantWatch', watch);
      renderWatch(quoteRows);
      renderMatrix();
      renderPerf();
      loadQuotes();
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) loadQuotes(); });
  }

  bindSearch();
  bindFunds();
  bindControls();
  bindModals();
  tick();
  loadHistAll();
})();
