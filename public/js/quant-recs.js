/* 量化看板增强模块：基金详情曲线 / 推荐榜单 / 快讯归档
 * 依赖 quant.js 暴露的 window.QuantAPI（esc / fmt / pct ... 等工具）
 * 全部接口在浏览器端直连公开数据源，仅做展示，不构成投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;

  var esc = API.esc, fmt = API.fmt, pct = API.pct, num = API.num, cls = API.cls,
      sign = API.sign, heat = API.heat, ratingCls = API.ratingCls, rating = API.rating;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function jsonp(url, param, timeoutMs) {
    return API.jsonp(url, param, timeoutMs || 15000);
  }
  function storeGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
  }
  function storeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ============================================================
   * 一、基金净值全历史 + 多周期曲线
   * pingzhongdata 一次拿到全部净值点（通常上千个），
   * 前端按窗口切片，就能支持 今日/7天/1月/3月/6月/1年/2年/3年/今年以来/成立以来。
   * ============================================================ */
  var NAV_RANGES = [
    ['1d', '今日'], ['7d', '7 天'], ['1m', '1 月'], ['3m', '3 月'], ['6m', '6 月'],
    ['1y', '1 年'], ['2y', '2 年'], ['3y', '3 年'], ['ytd', '今年来'], ['all', '成立以来'],
  ];
  var RANGE_DAYS = { '7d': 7, '1m': 30, '3m': 91, '6m': 182, '1y': 365, '2y': 730, '3y': 1095 };

  /* 解析 pingzhongdata：净值全历史 + 同类排名 + 阶段涨幅 + 五维能力 */
  function parsePingzhong(src) {
    var scope = {};
    try {
      var sandbox = 'var Data_netWorthTrend=[],Data_rateInSimilarType=[],Data_performanceEvaluation={},syl_1n="",syl_6y="",syl_3y="",syl_1y="",fS_name="",Data_ACWorthTrend=[];';
      var fn = new Function(sandbox + src +
        '\nreturn {nav:Data_netWorthTrend,rank:Data_rateInSimilarType,ev:Data_performanceEvaluation,' +
        's1n:syl_1n,s6y:syl_6y,s3y:syl_3y,s1y:syl_1y,name:fS_name,ac:Data_ACWorthTrend};');
      scope = fn() || {};
    } catch (e) { return null; }

    var nav = (scope.nav || []).map(function (it) {
      var d = new Date(it.x);
      return {
        t: it.x,
        d: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'),
        v: Number(it.y),
        r: it.equityReturn == null ? null : Number(it.equityReturn),
      };
    }).filter(function (p) { return isFinite(p.v) && p.v > 0; });
    if (!nav.length) return null;

    var rank = (scope.rank || []).map(function (it) {
      return { t: it.x, v: Number(it.y), sc: it.sc || '' };
    }).filter(function (p) { return isFinite(p.v); });

    var ev = null;
    var e = scope.ev || {};
    var cats = e.categories || e.Categories || null;
    var edata = e.data || e.Data || null;
    if (cats && edata) {
      ev = { avr: Number(e.avr != null ? e.avr : e.Avr) || 0, cats: cats.slice(), data: edata.map(Number) };
    }
    /* 累计净值（有分红基金的真实总回报要用它） */
    var ac = (scope.ac || []).map(function (it) {
      return { t: it[0], v: Number(it[1]) };
    }).filter(function (p) { return isFinite(p.v) && p.v > 0; });
    if (ac.length && ac.length === nav.length) {
      for (var ai = 0; ai < nav.length; ai++) nav[ai].ac = ac[ai].v;
    }
    var period = {};
    if (scope.s1y !== '' && scope.s1y != null) period['1月'] = { syl: scope.s1y };
    if (scope.s3y !== '' && scope.s3y != null) period['3月'] = { syl: scope.s3y };
    if (scope.s6y !== '' && scope.s6y != null) period['6月'] = { syl: scope.s6y };
    if (scope.s1n !== '' && scope.s1n != null) period['近1年'] = { syl: scope.s1n };

    return { nav: nav, rank: rank, ev: ev, period: period, name: scope.name || '' };
  }

  var pzCache = {};   /* code -> {nav, rank, ev, period} */
  var pzPending = {};
  function fetchFundFull(code, force) {
    if (!force && pzCache[code]) return Promise.resolve(pzCache[code]);
    if (pzPending[code]) return pzPending[code];
    /* pingzhongdata 无 CORS 头，用 quant.js 的脚本加载器拿回等效源码再解析 */
    var load = API.pingzhongText
      ? API.pingzhongText(code)
      : jsonp('https://fund.eastmoney.com/pingzhongdata/' + code + '.js', null, 20000);
    pzPending[code] = load
      .then(function (text) {
        var parsed = parsePingzhong(text);
        pzCache[code] = parsed;
        delete pzPending[code];
        return parsed;
      })
      .catch(function () { delete pzPending[code]; return null; });
    return pzPending[code];
  }

  /* 按周期切出净值窗口 */
  function sliceNav(nav, range) {
    if (!nav || !nav.length) return [];
    if (range === 'all') return nav.slice();
    if (range === '1d') {
      /* 今日：取最后一个自然日的点；若今天还没更新，就退回最近一个交易日 */
      var last = nav[nav.length - 1].d;
      return nav.filter(function (p) { return p.d === last; });
    }
    if (range === 'ytd') {
      var y = nav[nav.length - 1].d.slice(0, 4) + '-01-01';
      var out = nav.filter(function (p) { return p.d >= y; });
      return out.length >= 2 ? out : nav.slice(-30);
    }
    var days = RANGE_DAYS[range] || 30;
    var cut = nav[nav.length - 1].t - days * 86400000;
    var res = nav.filter(function (p) { return p.t >= cut; });
    return res.length >= 2 ? res : nav.slice(-Math.min(nav.length, 30));
  }

  function rangeStats(pts) {
    if (!pts || pts.length < 2) return null;
    /* 分红基金用累计净值算收益和回撤，单位净值只用来看图 */
    var K = pts[0].ac != null ? 'ac' : 'v';
    var a = pts[0][K], b = pts[pts.length - 1][K];
    var ret = (b / a - 1) * 100;
    var hi = pts[0], lo = pts[0];
    pts.forEach(function (p) {
      if (p[K] > hi[K]) hi = p;
      if (p[K] < lo[K]) lo = p;
    });
    var peak = -Infinity, mdd = 0;
    pts.forEach(function (p) {
      if (p[K] > peak) peak = p[K];
      var d = p[K] / peak - 1;
      if (d < mdd) mdd = d;
    });
    /* 区间年化：按实际跨度折算，不足 7 天不年化 */
    var spanDays = (pts[pts.length - 1].t - pts[0].t) / 86400000;
    var ann = spanDays >= 7 ? (Math.pow(b / a, 365 / spanDays) - 1) * 100 : null;
    /* 区间风险指标：日收益对数序列 */
    var lr = [];
    for (var i = 1; i < pts.length; i++) lr.push(Math.log(pts[i][K] / pts[i - 1][K]));
    var mean = lr.length ? lr.reduce(function (p, q) { return p + q; }, 0) / lr.length : 0;
    var sd = lr.length > 5
      ? Math.sqrt(lr.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0) / (lr.length - 1))
      : null;
    var vol = sd == null ? null : sd * Math.sqrt(244) * 100;
    var up = lr.filter(function (x) { return x > 0; }).length;
    return {
      ret: ret, hi: hi, lo: lo, mdd: mdd * 100, ann: ann, spanDays: spanDays, first: a, last: b,
      vol: vol,
      sharpe: ann != null && vol ? (ann - 2) / vol : null,
      calmar: ann != null && mdd ? ann / Math.abs(mdd * 100) : null,
      winRate: lr.length ? up / lr.length * 100 : null,
    };
  }

  /* 带坐标轴 + 悬停的折线图（净值曲线） */
  function navChart(pts, w, h) {
    if (!pts || pts.length < 2) return '<div class="q-na">这个区间还没有足够的净值数据</div>';
    var padL = 6, padR = 58, padT = 10, padB = 20;
    var iw = w - padL - padR, ih = h - padT - padB;
    var vs = pts.map(function (p) { return p.v; });
    var min = Math.min.apply(null, vs), max = Math.max.apply(null, vs);
    var pad = (max - min) * 0.12 || (max * 0.02 || 1);
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i) { return padL + (pts.length === 1 ? iw / 2 : (i / (pts.length - 1)) * iw); }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var up = pts[pts.length - 1].v >= pts[0].v;
    var col = up ? '#c0392b' : '#1e8449';
    var line = pts.map(function (p, i) { return X(i).toFixed(1) + ',' + Y(p.v).toFixed(1); });
    var area = 'M' + line[0] + ' L' + line.slice(1).join(' L') +
      ' L' + X(pts.length - 1).toFixed(1) + ',' + (padT + ih) + ' L' + X(0).toFixed(1) + ',' + (padT + ih) + ' Z';
    var id = 'ng' + Math.random().toString(36).slice(2, 8);
    /* 均线：区间内简单移动平均，窗口按点数自适应 */
    var maWin = Math.max(5, Math.round(pts.length / 40));
    var ma = '';
    if (pts.length > maWin * 2) {
      var mp = [];
      for (var i = maWin - 1; i < pts.length; i++) {
        var s = 0;
        for (var j = i - maWin + 1; j <= i; j++) s += pts[j].v;
        mp.push(X(i).toFixed(1) + ',' + Y(s / maWin).toFixed(1));
      }
      ma = '<polyline fill="none" stroke="#2980b9" stroke-width="1.1" stroke-dasharray="3 3" points="' + mp.join(' ') + '"/>';
    }
    /* 网格 + 右侧刻度 */
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var gv = min + (span * g / 3);
      var gy = Y(gv);
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + gy.toFixed(1) + '" y2="' + gy.toFixed(1) +
        '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (gy + 3).toFixed(1) + '" class="q-ax">' + gv.toFixed(3) + '</text>';
    }
    var tickAt = [0, Math.floor(pts.length / 2), pts.length - 1];
    var ticks = tickAt.map(function (i) {
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 4) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === pts.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') +
        '>' + esc(pts[i].d.slice(2)) + '</text>';
    }).join('');
    /* 悬浮/按住提示用：每个点带上当日涨跌 */
    var tipSeries = [{
      name: '净值', color: col, dec: 4,
      pts: pts.map(function (p, i) {
        var pv = i > 0 ? pts[i - 1].v : null;
        var chg = pv ? (p.v / pv - 1) * 100 : null;
        return [Number(X(i).toFixed(1)), Number(Y(p.v).toFixed(1)), p.d, Number(p.v.toFixed(4)),
          chg == null ? '' : '较上一日 ' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%'];
      }),
    }];
    return '<svg class="q-navchart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid meet" ' +
      'role="img" aria-label="净值走势图"' +
      (API.chartAttr ? API.chartAttr(tipSeries, w, h) : '') + '>' +
      '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + col + '" stop-opacity="0.28"/>' +
      '<stop offset="100%" stop-color="' + col + '" stop-opacity="0"/>' +
      '</linearGradient></defs>' +
      grid +
      '<path d="' + area + '" fill="url(#' + id + 'g)"/>' +
      '<polyline fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linejoin="round" points="' + line.join(' ') + '"/>' +
      ma + ticks +
      '</svg>';
  }

  /* 同类排名走势（数值越小排名越靠前，所以纵轴反向） */
  function rankChart(rank, w, h) {
    if (!rank || rank.length < 5) return '';
    var pts = rank.slice(-250);
    var padL = 6, padR = 52, padT = 10, padB = 18;
    var iw = w - padL - padR, ih = h - padT - padB;
    var maxV = Math.max.apply(null, pts.map(function (p) { return p.v; })) || 1;
    function X(i) { return padL + (i / (pts.length - 1)) * iw; }
    function Y(v) { return padT + (1 - v / (maxV || 1)) * ih; }
    var line = pts.map(function (p, i) { return X(i).toFixed(1) + ',' + Y(p.v).toFixed(1); });
    var grid = '';
    for (var g = 0; g <= 2; g++) {
      var gv = maxV * g / 2;
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) +
        '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + Math.round(gv) + '</text>';
    }
    return '<svg class="q-navchart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      grid +
      '<polyline fill="none" stroke="#8e6c3f" stroke-width="1.4" points="' + line.join(' ') + '"/>' +
      '<text x="' + padL + '" y="' + (h - 4) + '" class="q-ax">' + esc(pts[0].d || '') + '</text>' +
      '<text x="' + (padL + iw) + '" y="' + (h - 4) + '" class="q-ax" text-anchor="end">最新</text>' +
      '</svg>';
  }

  /* 五维能力雷达图 */
  function evRadar(ev, size) {
    if (!ev || !ev.cats || ev.cats.length < 3) return '';
    var s = size || 200;
    var cx = s / 2, cy = s / 2 + 4, R = s * 0.32;
    var n = ev.cats.length;
    function pt(i, r) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    var rings = '';
    [0.33, 0.66, 1].forEach(function (k) {
      var p = [];
      for (var i = 0; i < n; i++) p.push(pt(i, R * k).map(function (x) { return x.toFixed(1); }).join(','));
      rings += '<polygon fill="none" stroke="currentColor" opacity="0.14" points="' + p.join(' ') + '"/>';
    });
    var axes = '', labels = '', vals = [];
    for (var i = 0; i < n; i++) {
      var e = pt(i, R);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) +
        '" stroke="currentColor" opacity="0.14"/>';
      var l = pt(i, R + 20);
      var anchor = Math.abs(l[0] - cx) < 4 ? 'middle' : l[0] > cx ? 'start' : 'end';
      labels += '<text x="' + l[0].toFixed(1) + '" y="' + (l[1] + 3).toFixed(1) + '" class="q-ax" text-anchor="' + anchor +
        '" style="opacity:.85">' + esc(ev.cats[i]) + '</text>';
      var v = Math.max(0, Math.min(100, Number(ev.data[i]) || 0));
      vals.push(pt(i, R * v / 100).map(function (x) { return x.toFixed(1); }).join(','));
    }
    return '<svg class="q-radar" viewBox="0 0 ' + s + ' ' + s + '" role="img" aria-label="五维能力雷达图">' +
      rings + axes +
      '<polygon points="' + vals.join(' ') + '" fill="rgba(192,57,43,.22)" stroke="#c0392b" stroke-width="1.6"/>' +
      labels + '</svg>';
  }

  /* ——— 基金详情弹窗 ——— */
  var fdState = { code: null, range: '1y', tab: 'chart' };
  function fundDetailTitle(code) {
    var row = (API.fundRowsSnapshot ? API.fundRowsSnapshot() : []).filter(function (r) { return r.FCODE === code; })[0];
    var meta = API.fundMetaSnapshot ? API.fundMetaSnapshot()[code] : null;
    return (meta && meta.name) || (row && row.SHORTNAME) || (pzCache[code] && pzCache[code].name) || code;
  }
  function fundDetailMeta(code) {
    var row = (API.fundRowsSnapshot ? API.fundRowsSnapshot() : []).filter(function (r) { return r.FCODE === code; })[0];
    var meta = API.fundMetaSnapshot ? API.fundMetaSnapshot()[code] : null;
    return {
      type: API.fundTypeOf ? API.fundTypeOf(code) : (meta && meta.type) || '',
      company: (meta && meta.company) || '',
      mgr: (meta && meta.mgr) || '',
      nav: row ? row.NAV : null,
      navDate: row ? row.PDQJZRQ || '' : '',
      chg: row ? row.NAVCHGRT : null,
    };
  }

  function renderFundDetail() {
    var modal = $('[data-q-fund-modal]');
    if (!modal || !fdState.code) return;
    var code = fdState.code;
    var info = fundDetailMeta(code);
    var full = pzCache[code];
    var nav = full ? full.nav : null;
    var st = API.fundScore ? null : null;

    $('[data-q-fd-name]').textContent = fundDetailTitle(code);
    $('[data-q-fd-code]').textContent = code + (info.type ? ' · ' + info.type : '');
    var sub = [info.company, info.mgr].filter(Boolean).join(' · ');
    $('[data-q-fd-sub]').textContent = sub;
    $('[data-q-fd-sub]').hidden = !sub;

    var priceEl = $('[data-q-fd-nav]');
    priceEl.textContent = info.nav != null ? fmt(info.nav, 4) : '--';
    var chgEl = $('[data-q-fd-chg]');
    var hasChg = info.chg != null && info.chg !== '' && info.chg !== '--';
    chgEl.textContent = hasChg ? sign(Number(info.chg)) + '%　' + (info.navDate ? '（' + info.navDate + '）' : '') : '--';
    chgEl.className = 'q-d-chg ' + (hasChg ? cls(info.chg) : 'q-flat');

    var s = API.fundScore ? API.fundScore(code) : null;
    var scoreEl = $('[data-q-fd-score]');
    scoreEl.textContent = s == null ? '评分计算中…' : s + ' 分 · ' + rating(s);
    scoreEl.className = 'q-d-score ' + ratingCls(s);

    /* 区间按钮 + 区间收益 */
    $$('[data-q-fd-range]').forEach(function (b) {
      var on = b.dataset.qFdRange === fdState.range;
      b.classList.toggle('active', on);
    });
    var pts = sliceNav(nav, fdState.range);
    var rs = rangeStats(pts);
    var sum = $('[data-q-fd-sum]');
    if (rs) {
      var spanTxt = fdState.range === '1d' ? '最新净值日'
        : fdState.range === 'all' ? '成立以来（' + pts[0].d + ' 起）'
        : '近 ' + Math.round(rs.spanDays) + ' 天';
      sum.innerHTML =
        item(spanTxt + '收益', pct(rs.ret), cls(rs.ret)) +
        item('区间年化', rs.ann == null ? '--' : pct(rs.ann), cls(rs.ann)) +
        item('年化波动', rs.vol == null ? '--' : rs.vol.toFixed(1) + '%', '') +
        item('最大回撤', rs.mdd.toFixed(2) + '%', 'q-down') +
        item('夏普比率', rs.sharpe == null ? '--' : rs.sharpe.toFixed(2), cls(rs.sharpe)) +
        item('卡玛比率', rs.calmar == null ? '--' : rs.calmar.toFixed(2), cls(rs.calmar)) +
        item('上涨天数占比', rs.winRate == null ? '--' : rs.winRate.toFixed(1) + '%', '') +
        item('区间最高', fmt(rs.hi.v, 4), '') +
        item('区间最低', fmt(rs.lo.v, 4), '') +
        item('数据点数', pts.length + ' 个', '');
    } else {
      sum.innerHTML = '<div class="q-na">这个区间暂时没有净值数据，换个区间试试。</div>';
    }

    var body = $('[data-q-fd-body]');
    if (fdState.tab === 'hold') {
      body.innerHTML = holdingsView(code);
      if (!holdCache[code]) {
        fetchFundHold(code).then(function () {
          if (fdState.code === code && fdState.tab === 'hold') renderFundDetail();
        });
      }
    } else if (fdState.tab === 'corr') {
      if (!holdCache[code]) fetchFundHold(code).then(function () { if (fdState.code === code && fdState.tab === 'corr') renderFundDetail(); });
      body.innerHTML = corrView(code);
    } else if (!nav) {
      body.innerHTML = '<div class="q-na">正在加载全部历史净值…如果一直空白，说明天天基金净值脚本暂时不可用。</div>';
    } else if (fdState.tab === 'chart') {
      body.innerHTML = '<div class="q-fd-chart">' + navChart(pts, 720, 300) + '</div>' +
        '<p class="q-note">曲线为复权单位净值，虚线是区间均线；鼠标移到图上可以查看某一天的净值。</p>' +
        (full && full.rank.length >= 5
          ? '<div class="q-fd-sub"><h4 class="q-fd-h">同类排名走势</h4>' + rankChart(full.rank, 720, 150) +
            '<p class="q-note">纵轴越靠上排名越靠前，数值是同类中的名次。</p></div>'
          : '');
    } else if (fdState.tab === 'period') {
      body.innerHTML = periodTable(code, full);
    } else if (fdState.tab === 'ev') {
      var ev = full && full.ev;
      body.innerHTML = ev
        ? '<div class="q-fd-ev">' + evRadar(ev, 260) +
          '<table class="q-table q-fd-evt"><tbody>' + ev.cats.map(function (c, i) {
            var v = Number(ev.data[i]) || 0;
            return '<tr><td>' + esc(c) + '</td><td class="q-num" style="' + heatScore(v) + '">' + v.toFixed(1) + '</td></tr>';
          }).join('') +
          '<tr><td>五维平均</td><td class="q-num q-score">' + (ev.avr != null ? Number(ev.avr).toFixed(1) : '--') + '</td></tr>' +
          '</tbody></table></div>'
        : '<div class="q-na">这只基金暂时没有五维能力评分数据。</div>';
    } else {
      body.innerHTML = navTable(pts);
    }
  }
  function item(label, val, cx) {
    return '<div class="q-d-item"><span class="q-d-label">' + label + '</span>' +
      '<span class="q-d-val ' + cx + '">' + val + '</span></div>';
  }
  function periodTable(code, full) {
    var keys = ['Z', 'Y', '3Y', '6Y', '1N', '2N', '3N', '5N', 'JN', 'LN'];
    var names = { Z: '近 1 周', Y: '近 1 月', '3Y': '近 3 月', '6Y': '近 6 月', '1N': '近 1 年', '2N': '近 2 年', '3N': '近 3 年', '5N': '近 5 年', JN: '今年来', LN: '成立以来' };
    var rows = keys.map(function (k) {
      var it = API.fundPeriod ? API.fundPeriod(code, k) : null;
      var v = it ? num(it.syl) : null;
      var rk = it && num(it.rank) != null && num(it.sc) ? num(it.rank) + ' / ' + num(it.sc) : '--';
      return '<tr><td>' + names[k] + '</td>' +
        '<td class="q-num ' + cls(v) + '" style="' + heat(v, 60) + '">' + (v == null ? '--' : pct(v)) + '</td>' +
        '<td class="q-num">' + rk + '</td></tr>';
    }).join('');
    var extra = full && full.period ? Object.keys(full.period).map(function (k) {
      var v = num(full.period[k].syl);
      return '<tr><td>' + esc(k) + '（净值推算）</td><td class="q-num ' + cls(v) + '">' + (v == null ? '--' : pct(v)) + '</td><td class="q-num">--</td></tr>';
    }).join('') : '';
    return '<table class="q-table q-fd-pt"><thead><tr><th>区间</th><th>阶段涨幅</th><th>同类排名</th></tr></thead>' +
      '<tbody>' + rows + extra + '</tbody></table>';
  }
  function navTable(pts) {
    var list = pts.slice().reverse().slice(0, 200);
    return '<table class="q-table q-fd-nt"><thead><tr><th>日期</th><th>单位净值</th><th>日涨跌</th></tr></thead><tbody>' +
      list.map(function (p, i) {
        var prev = list[i + 1];
        var c = prev ? (p.v / prev.v - 1) * 100 : null;
        return '<tr><td class="q-code">' + esc(p.d) + '</td><td class="q-num">' + fmt(p.v, 4) + '</td>' +
          '<td class="q-num ' + (c == null ? 'q-flat' : cls(c)) + '">' + (c == null ? '--' : sign(c) + '%') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
  /* ——— 基金资料 / 跟踪指数 / 行业配置 / 前十大重仓股 ——— */
  var holdCache = {};
  var holdPending = {};
  function fetchFundHold(code) {
    if (holdCache[code]) return Promise.resolve(holdCache[code]);
    if (holdPending[code]) return holdPending[code];
    var base = 'https://fundmobapi.eastmoney.com/FundMNewApi/';
    var q = '&deviceid=1&plat=Android&product=EFund&version=6.5.5';
    holdPending[code] = Promise.all([
      jsonp(base + 'FundMNDetailInformation?FCODE=' + code + q, 'callback', 15000).catch(function () { return null; }),
      jsonp(base + 'FundMNInverstPosition?FCODE=' + code + q, 'callback', 15000).catch(function () { return null; }),
      jsonp(base + 'FundMNSectorAllocation?FCODE=' + code + q, 'callback', 15000).catch(function () { return null; }),
    ]).then(function (res) {
      var info = (res[0] && res[0].Datas) || null;
      var d1 = (res[1] && res[1].Datas) || null;
      var stocks = d1 ? (d1.fundStocks || d1.stockPositions || (Array.isArray(d1) ? d1 : [])) : [];
      var sector = (res[2] && res[2].Datas) || [];
      var out = {
        info: info,
        stocks: Array.isArray(stocks) ? stocks : [],
        sector: Array.isArray(sector) ? sector : [],
      };
      holdCache[code] = out;
      delete holdPending[code];
      return out;
    }).catch(function () {
      delete holdPending[code];
      holdCache[code] = { info: null, stocks: [], sector: [] };
      return holdCache[code];
    });
    return holdPending[code];
  }

  /* ——— 基金跟谁走：净值日收益 vs 指数 / 重仓股 的相关系数 ——— */
  var corrCache = {};
  function fundRetMap(nav) {
    var m = {};
    if (!nav || nav.length < 20) return m;
    var K = nav[0].ac != null ? 'ac' : 'v';
    for (var i = 1; i < nav.length; i++) {
      if (nav[i][K] > 0 && nav[i - 1][K] > 0) m[nav[i].d] = Math.log(nav[i][K] / nav[i - 1][K]);
    }
    return m;
  }
  function holdId(code) {
    var c = String(code || '');
    if (!/^\d{6}$/.test(c)) return '';
    if (c[0] === '6') return '1.' + c;
    if (c[0] === '0' || c[0] === '3') return '0.' + c;
    return '';
  }
  function corrView(code) {
    var full = pzCache[code];
    if (!full || !full.nav) return '<div class="q-na">正在加载历史净值…</div>';
    /* 持仓还没到就先等一等，否则会把“没有重仓股日线”误缓存下来 */
    if (!holdCache[code]) return '<div class="q-na">正在加载持仓数据…</div>';
    var mine = fundRetMap(full.nav);
    var c = corrCache[code];
    if (!c) {
      c = corrCache[code] = { idx: null, stocks: null, loading: true };
      var idxIds = API.benchIds ? API.benchIds() : [];
      var hold = holdCache[code];
      var stockList = hold && hold.stocks ? hold.stocks.slice(0, 10) : [];
      Promise.all(idxIds.map(function (id) {
        return API.fetchHist(id).then(function (bars) {
          return { name: API.benchName(id), v: API.corrAligned(mine, API.retSeriesOf(bars)) };
        }).catch(function () { return null; });
      })).then(function (rows) {
        c.idx = rows.filter(function (r) { return r && r.v != null; })
          .sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
        c.loading = false;
        if (fdState.code === code && fdState.tab === 'corr') renderFundDetail();
      });
      Promise.all(stockList.map(function (st) {
        var id = holdId(st.GPDM);
        if (!id) return Promise.resolve(null);
        return API.fetchHist(id).then(function (bars) {
          if (!bars || bars.length < 30) return null;
          return { name: (st.GPJC || id.split('.')[1]) + '（' + (st.JZBL != null ? Number(st.JZBL).toFixed(2) + '%' : '--') + '）', v: API.corrAligned(mine, API.retSeriesOf(bars)) };
        }).catch(function () { return null; });
      })).then(function (rows) {
        c.stocks = rows.filter(function (r) { return r && r.v != null; })
          .sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
        if (fdState.code === code && fdState.tab === 'corr') renderFundDetail();
      });
      return '<div class="q-na">正在计算与指数、重仓股的相关性…（第一次要拉几十条日线，会慢一点）</div>';
    }
    var html = '<h4 class="q-fd-h">跟哪些指数走</h4>' +
      (c.idx ? API.corrBarsHtml(c.idx) : '<div class="q-na">指数日线加载中…</div>') +
      '<h4 class="q-fd-h">跟哪些重仓股走</h4>' +
      (c.stocks
        ? (c.stocks.length ? API.corrBarsHtml(c.stocks) : '<div class="q-na">这只基金没有可用的 A 股重仓股日线（港股/美股持仓或货币、债券型基金）。</div>')
        : '<div class="q-na">重仓股日线加载中…</div>') +
      '<p class="q-note">相关系数按先后顺序对齐最近约两年的日收益计算（基金净值公布日比交易日晚一天，所以按顺序而不是按日期匹配），越接近 1 说明涨跌越同步，越接近 0 说明各走各的，负数说明反向。' +
      '它只描述历史统计关系，<strong>不代表因果，也不构成任何投资建议</strong>。</p>';
    return html;
  }

  function holdingsView(code) {
    var h = holdCache[code];
    if (!h) return '<div class="q-na">正在加载基金资料、跟踪指数与持仓…</div>';
    var info = h.info || {};
    var cells = [];
    function add(k, v) {
      if (v == null || v === '' || v === '--') return;
      cells.push('<div class="q-d-item"><span class="q-d-label">' + esc(k) + '</span><span class="q-d-val">' + esc(v) + '</span></div>');
    }
    var idxName = info.INDEXNAME && info.INDEXNAME !== '--' ? info.INDEXNAME : '';
    var idxCode = info.INDEXCODE && info.INDEXCODE !== '--' ? info.INDEXCODE : '';
    var topIndustry = '';
    if (!idxName) {
      /* 主动型基金没有跟踪指数，这里统计重仓股里出现最多的行业，单独标注 */
      var cnt = {};
      (h.stocks || []).forEach(function (s) {
        var nm = s.INDEXNAME && s.INDEXNAME !== '--' ? String(s.INDEXNAME) : '';
        if (nm) cnt[nm] = (cnt[nm] || 0) + 1;
      });
      topIndustry = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0] || '';
    }
    add('基金类型', info.FTYPE);
    add('跟踪指数', idxName ? idxName + (idxCode ? '（' + idxCode + '）' : '') : '无（主动管理，不跟踪单一指数）');
    add('重仓行业', idxName ? null : (topIndustry ? topIndustry + '（按前十大重仓股统计）' : null));
    add('基金公司', info.JJGS);
    add('基金经理', info.JJJL);
    add('成立日期', info.ESTABDATE);
    add('最新规模', info.ENDNAV ? (Number(info.ENDNAV) / 1e8).toFixed(2) + ' 亿元' : null);
    add('风险等级', info.RISKLEVEL ? info.RISKLEVEL + ' 级（越高越波动）' : null);
    add('管理费', info.MGREXP);
    add('托管费', info.TRUSTEXP);
    add('销售服务费', info.SALESEXP);

    var longText = '';
    if (info.BENCH || info.PERFCMP) {
      longText += '<p class="q-fd-p"><strong>业绩比较基准：</strong>' + esc(info.BENCH || info.PERFCMP) + '</p>';
    }
    if (info.INVTGT) longText += '<p class="q-fd-p"><strong>投资目标：</strong>' + esc(info.INVTGT) + '</p>';
    if (info.INVSTRA) longText += '<p class="q-fd-p"><strong>投资策略：</strong>' + esc(String(info.INVSTRA).slice(0, 400)) + (String(info.INVSTRA).length > 400 ? '…' : '') + '</p>';

    var sector = h.sector.slice().sort(function (a, b) { return (Number(b.ZJZBL) || 0) - (Number(a.ZJZBL) || 0); }).slice(0, 8);
    var sectorHtml = sector.length
      ? '<h4 class="q-fd-h">行业配置（占净值比）</h4><table class="q-table q-fd-pt"><tbody>' +
        sector.map(function (s) {
          var v = (Number(s.ZJZBL) || 0) * 100;
          return '<tr><td>' + esc(s.HYMC || '') + '</td><td class="q-num">' + v.toFixed(2) + '%</td>' +
            '<td class="q-bar-cell"><span class="q-bar" style="width:' + Math.min(100, v * 2).toFixed(1) + '%"></span></td></tr>';
        }).join('') + '</tbody></table>'
      : '<div class="q-na">这只基金暂时没有行业配置数据（货币型、QDII 等常见缺失）。</div>';

    var stocks = h.stocks.slice().sort(function (a, b) { return (Number(b.JZBL) || 0) - (Number(a.JZBL) || 0); }).slice(0, 10);
    var stockHtml = stocks.length
      ? '<h4 class="q-fd-h">前十大重仓股</h4><table class="q-table q-fd-pt"><thead><tr><th>代码</th><th>名称</th><th>占净值</th><th>行业</th><th>变动</th></tr></thead><tbody>' +
        stocks.map(function (s) {
          var v = Number(s.JZBL);
          return '<tr><td class="q-code">' + esc(s.GPDM || '') + '</td><td>' + esc(s.GPJC || '') + '</td>' +
            '<td class="q-num">' + (isFinite(v) ? v.toFixed(2) + '%' : '--') + '</td>' +
            '<td>' + esc(s.INDEXNAME || '--') + '</td>' +
            '<td>' + esc(s.PCTNVCHGTYPE || '--') + '</td></tr>';
        }).join('') + '</tbody></table>'
      : '<div class="q-na">这只基金没有披露股票持仓（联接基金主要持有目标 ETF，货币/债券型没有股票仓位）。</div>';

    return '<div class="q-d-grid q-d-grid-6">' + (cells.join('') || '<div class="q-na">基金资料接口暂时不可用。</div>') + '</div>' +
      longText + sectorHtml + stockHtml +
      '<p class="q-note">资料与持仓来自天天基金公开数据，持仓是季报口径，<strong>有滞后且可能已变动</strong>，不构成投资建议。</p>';
  }

  function openFundDetail(code) {
    var modal = $('[data-q-fund-modal]');
    if (!modal || !code) return;
    fdState = { code: code, range: '1y', tab: 'chart' };
    $$('[data-q-fd-tab]').forEach(function (b) {
      var on = b.dataset.qFdTab === 'chart';
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderFundDetail();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var dlg = $('.q-modal-dialog', modal);
    if (dlg) dlg.focus();
    fetchFundFull(code).then(function () {
      if (fdState.code === code) renderFundDetail();
    });
  }
  function closeFundDetail() {
    var modal = $('[data-q-fund-modal]');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    fdState.code = null;
    document.body.style.overflow = '';
  }
  /* 让基金行的「详情」按钮打开新弹窗（quant.js 的 click 先跑，它只认 [data-q-detail]） */
  function bindFundRowOpen() {
    var box = $('[data-q-funds]');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var row = e.target.closest('tr');
      if (!row || e.target.closest('[data-fund-del]') || e.target.closest('button')) return;
      var code = row.getAttribute('data-fund-code');
      if (code) openFundDetail(code);
    });
  }

  /* 基金弹窗：关闭 / 区间切换 / 视图切换 */
  function bindFundModal() {
    var modal = $('[data-q-fund-modal]');
    if (!modal) return;
    document.addEventListener('click', function (e) {
      var r = e.target.closest('[data-q-fd-range]');
      if (r) {
        fdState.range = r.dataset.qFdRange;
        renderFundDetail();
        return;
      }
      var tab = e.target.closest('[data-q-fd-tab]');
      if (tab) {
        fdState.tab = tab.dataset.qFdTab;
        $$('[data-q-fd-tab]').forEach(function (b) {
          var on = b === tab;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderFundDetail();
        return;
      }
      if (e.target.closest('[data-q-fund-close]')) closeFundDetail();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeFundDetail();
    });
  }

  /* ============================================================
   * 二、推荐榜单（基金 + 股票）
   * ============================================================ */
  var REC_TTL = 6 * 60 * 60 * 1000;
  function rankKey(ns, k) { return 'quantRecs_' + ns + '_' + k; }
  function recsCacheGet(ns, k) {
    var v = storeGet(rankKey(ns, k), null);
    if (v && v.t && Date.now() - v.t < REC_TTL && v.list && v.list.length) return v;
    return null;
  }
  function recsCacheSet(ns, k, list) { storeSet(rankKey(ns, k), { t: Date.now(), list: list }); }

  /* ——— 基金排行：天天基金手机端排行接口（带 CORS，浏览器可直接 fetch） ——— */
  var FUND_RANK_TYPES = [
    ['all', '全部', 0], ['gp', '股票型', 25], ['hh', '混合型', 27], ['zq', '债券型', 31], ['zs', '指数型', 3], ['qdii', 'QDII', 6],
  ];
  var FUND_RANK_SORTS = [
    ['SYL_1N', '近 1 年'], ['SYL_6Y', '近 6 月'], ['SYL_3Y', '近 3 月'], ['SYL_Y', '近 1 月'], ['SYL_Z', '近 1 周'], ['SYL_JN', '今年来'],
  ];
  var FUND_TYPE_NAME = {
    '001': '股票型', '002': '混合型', '003': '债券型', '004': '保本型', '005': '货币型',
    '006': 'QDII', '007': 'QDII', '008': '定开债券', '201': '指数型',
  };
  function fundTypeName(r) {
    return FUND_TYPE_NAME[r && r.fundType] || '';
  }
  function fetchFundRank(ft, sc) {
    var t = FUND_RANK_TYPES.filter(function (x) { return x[0] === ft; })[0] || FUND_RANK_TYPES[0];
    var url = 'https://fundmobapi.eastmoney.com/FundMNewApi/FundMNRank?FundType=' + t[2] +
      '&SortColumn=' + sc + '&Sort=desc&pageIndex=1&pageSize=60&deviceid=Wap&plat=Wap&product=EFund&version=6.2.5';
    return fetch(url).then(function (r) { return r.json(); }).then(function (res) {
      var list = (res && res.Datas) || [];
      return list.map(function (d) {
        var n = function (v) { var x = parseFloat(v); return isFinite(x) ? x : null; };
        return {
          code: d.FCODE, name: d.SHORTNAME, fundType: d.FUNDTYPE, date: d.FSRQ || '',
          nav: n(d.DWJZ), chg: n(d.RZDF),
          r1w: n(d.SYL_Z), r1m: n(d.SYL_Y), r3m: n(d.SYL_3Y), r6m: n(d.SYL_6Y),
          ytd: n(d.SYL_JN), r1y: n(d.SYL_1N), r2y: n(d.SYL_2N), r3y: n(d.SYL_3N),
          scale: n(d.ENDNAV),
        };
      }).filter(function (x) { return x.code && x.nav != null; });
    }).catch(function () { return []; });
  }

  /* ——— 股票排行：新浪行情中心（带 CORS，GBK 需解码） ——— */
  var STOCK_RANK_SORTS = [
    ['changepercent', '涨幅榜', 0], ['changepercent_asc', '跌幅榜', 1], ['mktcap', '市值榜', 0],
    ['per_asc', '低市盈率', 1], ['turnoverratio', '换手率', 0], ['amount', '成交额', 0],
  ];
  var STOCK_BOARDS = [
    ['all', '全 A 股', 'hs_a'], ['main', '沪深主板', 'sh_a'], ['sz', '深市', 'sz_a'],
    ['gem', '创业板', 'cyb'], ['star', '科创板', 'kcb'],
  ];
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
  function fetchStockRankPage(node, field, asc, page) {
    var url = 'https://vip.stock.finance.sina.com.cn/quotes_service/api/json_v2.php/Market_Center.getHQNodeData' +
      '?page=' + page + '&num=60&sort=' + field + '&asc=' + asc + '&node=' + node + '&symbol=&_s_r_a=init';
    return fetch(url).then(function (r) { return r.arrayBuffer(); }).then(decodeGbk).then(function (txt) {
      var list = JSON.parse(txt) || [];
      return list.map(function (it) {
        var n = function (v) { var x = parseFloat(v); return isFinite(x) ? x : null; };
        return {
          code: sinaId(it.symbol), symbol: it.code, name: it.name,
          price: n(it.trade), chg: n(it.changepercent), chgAmt: n(it.pricechange),
          vol: n(it.volume), amount: n(it.amount), turnover: n(it.turnoverratio),
          pe: n(it.per), pb: n(it.pb), mcap: n(it.mktcap) == null ? null : n(it.mktcap) * 1e4,
        };
      }).filter(function (x) { return x.code && x.price != null; });
    }).catch(function () { return []; });
  }
  /* 新浪按市盈率升序会把亏损股排在最前面（要翻到二十多页之后才出现正数），
   * 所以先粗扫找到第一页有正市盈率的，再从那一页附近取数，剔掉亏损股重新排。 */
  function fetchLowPe(node) {
    var probes = [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100];
    var found = 0;
    var chain = Promise.resolve();
    probes.forEach(function (pg) {
      chain = chain.then(function () {
        if (found) return null;
        return fetchStockRankPage(node, 'per', 1, pg).then(function (list) {
          if (!list.length || list.some(function (r) { return r.pe != null && r.pe > 0; })) found = pg;
          return null;
        });
      });
    });
    return chain.then(function () {
      if (!found) return [];
      var start = Math.max(1, found - 1);
      return Promise.all([start, start + 1, start + 2].map(function (pg) {
        return fetchStockRankPage(node, 'per', 1, pg);
      })).then(function (parts) {
        var seen = {};
        var all = [];
        parts.forEach(function (list) {
          list.forEach(function (r) {
            if (seen[r.code]) return;
            seen[r.code] = 1;
            all.push(r);
          });
        });
        return all.filter(function (r) { return r.pe != null && r.pe > 0; })
          .sort(function (a, b) { return a.pe - b.pe; })
          .slice(0, 60);
      });
    });
  }
  function fetchStockRank(node, sortKey) {
    var meta = STOCK_RANK_SORTS.filter(function (x) { return x[0] === sortKey; })[0] || STOCK_RANK_SORTS[0];
    var field = meta[0].replace(/_asc$/, '');
    if (meta[0] === 'per_asc') return fetchLowPe(node);
    return fetchStockRankPage(node, field, meta[2], 1);
  }

  var recsState = {
    fund: { type: 'gp', sort: 'SYL_1N', list: [], loading: false, err: '', stock: false },
    stock: { board: 'all', sort: 'changepercent', list: [], loading: false, err: '' },
  };

  function big(v) {
    if (v == null || !isFinite(v)) return '--';
    var a = Math.abs(v);
    if (a >= 1e12) return (v / 1e12).toFixed(2) + ' 万亿';
    if (a >= 1e8) return (v / 1e8).toFixed(1) + ' 亿';
    if (a >= 1e4) return (v / 1e4).toFixed(1) + ' 万';
    return String(v);
  }
  function isWatched(code) {
    var w = API.watchSnapshot ? API.watchSnapshot() : [];
    return w.indexOf(code) >= 0;
  }

  function renderFundRecs() {
    var box = $('[data-q-frecs]');
    if (!box) return;
    var st = recsState.fund;
    $$('[data-q-frec-type]').forEach(function (b) {
      var on = b.dataset.qFrecType === st.type;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-q-frec-sort]').forEach(function (b) {
      var on = b.dataset.qFrecSort === st.sort;
      b.classList.toggle('active', on);
    });
    var meta = FUND_RANK_SORTS.filter(function (s) { return s[0] === st.sort; })[0];
    $('[data-q-frec-hint]').textContent = st.loading ? '正在拉取排行…'
      : st.err ? st.err
      : '按' + (meta ? meta[1] : '') + '排序，共 ' + st.list.length + ' 只（取前 60）';
    if (!st.list.length) {
      box.innerHTML = '<tr><td colspan="10" class="q-empty">' + (st.loading ? '加载中…' : '排行接口暂时不可用，点“刷新榜单”重试。') + '</td></tr>';
      return;
    }
    box.innerHTML = st.list.slice(0, 60).map(function (r, i) {
      var inList = API.isFundInList ? API.isFundInList(r.code) : false;
      return '<tr data-frec-add="' + esc(r.code) + '" data-frec-meta="' + esc(JSON.stringify({ name: r.name, type: fundTypeName(r) })) + '">' +
        '<td class="q-num">' + (i + 1) + '</td>' +
        '<td class="q-code">' + esc(r.code) + '</td>' +
        '<td>' + esc(r.name) + (fundTypeName(r) ? '<span class="q-type">' + esc(fundTypeName(r)) + '</span>' : '') + '</td>' +
        '<td class="q-num">' + fmt(r.nav, 4) + '</td>' +

        '<td class="q-num ' + cls(r.r1w) + '">' + pct(r.r1w) + '</td>' +
        '<td class="q-num ' + cls(r.r1m) + '">' + pct(r.r1m) + '</td>' +
        '<td class="q-num ' + cls(r.r3m) + '">' + pct(r.r3m) + '</td>' +
        '<td class="q-num ' + cls(r.r6m) + '">' + pct(r.r6m) + '</td>' +
        '<td class="q-num ' + cls(r.r1y) + '" style="' + heat(r.r1y, 80) + '">' + pct(r.r1y) + '</td>' +
        '<td class="q-num ' + cls(r.ytd) + '">' + pct(r.ytd) + '</td>' +
        '<td><button type="button" class="q-add ' + (inList ? 'is-in' : '') + '" data-frec-add-btn="' + esc(r.code) + '" ' +
        'title="' + (inList ? '已在观察清单' : '加入观察清单') + '">' + (inList ? '✓' : '+') + '</button></td>' +
        '</tr>';
    }).join('');
  }

  function loadFundRecs(force) {
    var st = recsState.fund;
    if (st.loading) return Promise.resolve();
    var hit = !force && recsCacheGet('fund', st.type + '_' + st.sort);
    if (hit) { st.list = hit.list; st.err = ''; renderFundRecs(); return Promise.resolve(); }
    st.loading = true; st.err = '';
    renderFundRecs();
    return fetchFundRank(st.type, st.sort).then(function (list) {
      st.list = list;
      st.loading = false;
      if (list.length) recsCacheSet('fund', st.type + '_' + st.sort, list);
      else st.err = '这个分类暂时没有数据，换个分类试试。';
      renderFundRecs();
    });
  }

  function renderStockRecs() {
    var box = $('[data-q-srecs]');
    if (!box) return;
    var st = recsState.stock;
    $$('[data-q-srec-board]').forEach(function (b) {
      var on = b.dataset.qSrecBoard === st.board;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-q-srec-sort]').forEach(function (b) {
      var on = b.dataset.qSrecSort === st.sort;
      b.classList.toggle('active', on);
    });
    var meta = STOCK_RANK_SORTS.filter(function (s) { return s[0] === st.sort; })[0];
    var board = STOCK_BOARDS.filter(function (b) { return b[0] === st.board; })[0];
    $('[data-q-srec-hint]').textContent = st.loading ? '正在拉取全市场排行…'
      : st.err ? st.err
      : (board ? board[1] : '') + ' · 按' + (meta ? meta[1] : '') + '，共 ' + st.list.length + ' 只（取前 60）';
    if (!st.list.length) {
      box.innerHTML = '<tr><td colspan="12" class="q-empty">' + (st.loading ? '加载中…' : '排行接口暂时不可用，点“刷新榜单”重试。') + '</td></tr>';
      return;
    }
    box.innerHTML = st.list.slice(0, 60).map(function (r, i) {
      var watched = isWatched(r.code);
      return '<tr data-srec-code="' + esc(r.code) + '">' +
        '<td class="q-num">' + (i + 1) + '</td>' +
        '<td class="q-code">' + esc(r.symbol) + '</td>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td class="q-num">' + fmt(r.price, 2) + '</td>' +
        '<td class="q-num ' + cls(r.chg) + '">' + sign(r.chg) + '%</td>' +
        '<td class="q-num ' + cls(r.chgAmt) + '">' + sign(r.chgAmt, 2) + '</td>' +
        '<td class="q-num">' + (r.pe == null || r.pe <= 0 ? '亏损' : r.pe.toFixed(1)) + '</td>' +
        '<td class="q-num">' + (r.pb == null || r.pb <= 0 ? '--' : r.pb.toFixed(2)) + '</td>' +
        '<td class="q-num">' + big(r.mcap) + '</td>' +
        '<td class="q-num">' + (r.turnover == null ? '--' : r.turnover.toFixed(2) + '%') + '</td>' +
        '<td class="q-num">' + big(r.amount) + '</td>' +
        '<td><button type="button" class="q-add ' + (watched ? 'is-in' : '') + '" data-srec-add="' + esc(r.code) + '" ' +
        'data-srec-name="' + esc(r.name) + '" title="' + (watched ? '已在自选' : '加入自选股') + '">' + (watched ? '✓' : '+') + '</button></td>' +
        '</tr>';
    }).join('');
  }
  function loadStockRecs(force) {
    var st = recsState.stock;
    if (st.loading) return Promise.resolve();
    var hit = !force && recsCacheGet('stock', st.board + '_' + st.sort);
    if (hit) { st.list = hit.list; st.err = ''; renderStockRecs(); return Promise.resolve(); }
    st.loading = true; st.err = '';
    renderStockRecs();
    var fs = (STOCK_BOARDS.filter(function (b) { return b[0] === st.board; })[0] || STOCK_BOARDS[0])[2];
    return fetchStockRank(fs, st.sort).then(function (list) {
      st.list = list;
      st.loading = false;
      if (list.length) recsCacheSet('stock', st.board + '_' + st.sort, list);
      else st.err = '行情排行接口暂时不可用，点“刷新榜单”重试。';
      renderStockRecs();
    });
  }

  function bindRecs() {
    var ft = $('[data-q-frec-types]');
    if (ft) {
      ft.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-frec-type]');
        if (!b) return;
        recsState.fund.type = b.dataset.qFrecType;
        loadFundRecs(true);
      });
    }
    var fs = $('[data-q-frec-sorts]');
    if (fs) {
      fs.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-frec-sort]');
        if (!b) return;
        recsState.fund.sort = b.dataset.qFrecSort;
        loadFundRecs(true);
      });
    }
    var fr = $('[data-q-frec-refresh]');
    if (fr) fr.addEventListener('click', function () { loadFundRecs(true); });

    var sb = $('[data-q-srec-boards]');
    if (sb) {
      sb.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-srec-board]');
        if (!b) return;
        recsState.stock.board = b.dataset.qSrecBoard;
        loadStockRecs(true);
      });
    }
    var ss = $('[data-q-srec-sorts]');
    if (ss) {
      ss.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-srec-sort]');
        if (!b) return;
        recsState.stock.sort = b.dataset.qSrecSort;
        loadStockRecs(true);
      });
    }
    var sr = $('[data-q-srec-refresh]');
    if (sr) sr.addEventListener('click', function () { loadStockRecs(true); });

    /* 基金：加入观察清单 + 点整行看详情 */
    var fbox = $('[data-q-frecs]');
    if (fbox) {
      fbox.addEventListener('click', function (e) {
        var b = e.target.closest('[data-frec-add-btn]');
        if (!b) {
          var row = e.target.closest('tr[data-frec-add]');
          if (row) openFundDetail(row.dataset.frecAdd);
          return;
        }
        e.stopPropagation();
        var tr = b.closest('tr');
        var code = b.dataset.frecAddBtn;
        var meta = {};
        try { meta = JSON.parse(tr.dataset.frecMeta || '{}'); } catch (err) {}
        /* 排行接口还给了一个类型标签（偏股混合/股票指数…），顺带存下来 */
        var rankRow = recsState.fund.list.filter(function (x) { return x.code === code; })[0];
        if (rankRow && rankRow.typeLabel) meta.type = rankRow.typeLabel;
        if (API.addFundToList && API.addFundToList(code, meta)) {
          b.classList.add('is-in');
          b.textContent = '✓';
          b.title = '已在观察清单';
          if (API.refreshFunds) API.refreshFunds();
        }
      });
    }
    /* 股票：加入自选 + 点行看详情 */
    var sbox = $('[data-q-srecs]');
    if (sbox) {
      sbox.addEventListener('click', function (e) {
        var add = e.target.closest('[data-srec-add]');
        if (add) {
          e.stopPropagation();
          var id = add.dataset.srecAdd;
          if (API.toggleWatch && API.toggleWatch(id, add.dataset.srecName)) {
            var on = isWatched(id);
            add.classList.toggle('is-in', on);
            add.textContent = on ? '✓' : '+';
            add.title = on ? '已在自选' : '加入自选股';
          }
          return;
        }
        var row = e.target.closest('tr[data-srec-code]');
        if (row && API.openDetail) API.openDetail(row.dataset.srecCode);
      });
    }
  }

  /* ============================================================
   * 三、快讯归档：按日期翻页 + 关键词全量搜索
   * ============================================================ */
  var newsState = {
    mode: 'live',        /* live | archive */
    list: [],
    page: 1,
    pageSize: 40,
    total: null,
    kw: '',
    loading: false,
    err: '',
    days: [],            /* 归档已加载的日期段 */
    archiveCut: storeGet('quantNewsCut', 0),
    depth: storeGet('quantNewsDepth', 0),
    searching: false,
  };
  var NEWS_ARCHIVE_KEY = 'quantNewsArchive';
  var NEWS_DEPTH_KEY = 'quantNewsDepth';
  function archiveTotal() {
    return archiveDays().reduce(function (a, d) { return a + d.count; }, 0);
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dateShift(delta) {
    var d = new Date(Date.now() + delta * 86400000);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayKey(t) { return String(t || '').slice(0, 10); }
  function archiveStore() { return storeGet(NEWS_ARCHIVE_KEY, {}); }
  function archiveSet(obj) { storeSet(NEWS_ARCHIVE_KEY, obj); }

  /* 新浪 7×24 历史分页：dire=p 往更早翻，page 为页号 */
  function sinaPage(page) {
    var url = 'https://zhibo.sina.com.cn/api/zhibo/feed?page=' + page + '&page_size=100&zhibo_id=152&tag_id=0&dire=p&dpc=1&type=0';
    return jsonp(url, 'callback', 20000).then(function (r) {
      var feed = (r && r.result && r.result.data && r.result.data.feed) || {};
      var list = feed.list || [];
      if (!list.length) throw new Error('empty');
      var totalPage = Number(feed.total_page) || null;
      return {
        totalPage: totalPage,
        items: list.map(function (it) {
          var tag = '';
          try { var ext = JSON.parse(it.ext || '{}'); tag = (ext.stocks || []).length ? '相关标的' : ''; } catch (e) {}
          var raw = typeof it.tag === 'string' ? it.tag : '';
          return { time: it.create_time || '', text: API.stripTags(it.rich_text || ''), url: it.docurl || '', tag: raw || tag };
        }),
      };
    });
  }
  /* 东方财富快讯分页：getlist_102_ajaxResult_30_{page}_，通过脚本回填全局变量 */
  function eastPage(page) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var t = setTimeout(function () { fail('timeout'); }, 15000);
      function cleanup() {
        clearTimeout(t);
        s.remove();
        try { delete window.ajaxResult; } catch (e) { window.ajaxResult = undefined; }
      }
      function fail(m) { if (done) return; done = true; cleanup(); reject(new Error(m)); }
      s.onerror = function () { fail('network'); };
      s.onload = function () {
        if (done) return;
        done = true;
        var d = window.ajaxResult;
        cleanup();
        var list = (d && d.LivesList) || [];
        if (!list.length) { reject(new Error('empty')); return; }
        resolve({
          totalPage: null,
          items: list.map(function (it) {
            return {
              time: it.showtime || '',
              text: API.stripTags(it.digest || it.title || ''),
              url: it.url_m || it.url_w || '',
              tag: '',
            };
          }),
        });
      };
      s.src = 'https://newsapi.eastmoney.com/kuaixun/v1/getlist_102_ajaxResult_30_' + page + '_.html';
      document.head.appendChild(s);
    });
  }
  function fetchNewsPage(page) {
    return sinaPage(page).catch(function () { return eastPage(page); });
  }

  /* 把抓到的快讯并进本地归档（按 time 去重），返回新增条数 */
  function mergeArchive(items) {
    var store = archiveStore();
    var seen = {};
    var all = [];
    Object.keys(store).forEach(function (k) {
      (store[k] || []).forEach(function (n) { if (n && n.time && !seen[n.time]) { seen[n.time] = 1; all.push(n); } });
    });
    var added = 0;
    items.forEach(function (n) {
      if (n && n.time && !seen[n.time]) { seen[n.time] = 1; all.push(n); added++; }
    });
    var byDay = {};
    all.forEach(function (n) {
      var k = dayKey(n.time);
      (byDay[k] = byDay[k] || []).push(n);
    });
    Object.keys(byDay).forEach(function (k) {
      byDay[k].sort(function (a, b) { return a.time < b.time ? 1 : -1; });
    });
    archiveSet(byDay);
    return added;
  }

  /* 归档索引：哪些日期已有数据、各多少条 */
  function archiveDays() {
    var store = archiveStore();
    return Object.keys(store).sort().reverse().map(function (k) {
      return { day: k, count: (store[k] || []).length };
    });
  }

  /* 抓最近 N 页，补齐本地归档（后台增量，不阻塞界面） */
  function backfill(maxPages, onDone) {
    var store = archiveStore();
    var keys = Object.keys(store);
    var newest = keys.length ? keys.reduce(function (a, b) { return a > b ? a : b; }, keys[0]) : '';
    var pages = 0;
    var stop = false;
    function step() {
      if (stop || pages >= (maxPages || 20)) { if (onDone) onDone(pages); return; }
      pages++;
      fetchNewsPage(pages).then(function (res) {
        var items = res.items || [];
        mergeArchive(items);
        if (items.length) {
          newsState.depth = Math.max(newsState.depth || 0, pages);
          storeSet(NEWS_DEPTH_KEY, newsState.depth);
        }
        var oldest = items.length ? dayKey(items[items.length - 1].time) : '';
        /* 已经翻到本地最早一天之前，就停 */
        var localOldest = archiveDays().map(function (d) { return d.day; }).pop();
        if (newest && oldest && oldest <= newest && (!localOldest || oldest < localOldest)) stop = true;
        if (!res.totalPage && items.length < 50) stop = true;
        if (newsState.mode === 'archive') renderNewsEnhanced();
        if (stop) { if (onDone) onDone(pages); } else setTimeout(step, 400);
      }).catch(function () { if (onDone) onDone(pages); });
    }
    step();
  }

  /* 当前视图下的全量数据（本地归档 + 实时列表合并去重） */
  function archivePool() {
    var store = archiveStore();
    var seen = {};
    var all = [];
    newsState.list.forEach(function (n) {
      if (n && n.time && !seen[n.time]) { seen[n.time] = 1; all.push(n); }
    });
    Object.keys(store).forEach(function (k) {
      (store[k] || []).forEach(function (n) {
        if (n && n.time && !seen[n.time]) { seen[n.time] = 1; all.push(n); }
      });
    });
    all.sort(function (a, b) { return a.time < b.time ? 1 : a.time > b.time ? -1 : 0; });
    return all;
  }

  function filteredNews() {
    var pool = archivePool();
    var kw = (newsState.kw || '').trim().toLowerCase();
    if (kw) {
      pool = pool.filter(function (n) {
        return (n.text || '').toLowerCase().indexOf(kw) >= 0 || (n.tag || '').toLowerCase().indexOf(kw) >= 0;
      });
    }
    newsState.total = pool.length;
    return pool;
  }

  function renderNewsEnhanced() {
    var box = $('[data-q-news]');
    if (!box) return;
    var pager = $('[data-q-news-pager]');
    var titleEl = $('[data-q-news-titlebar]');

    $$('[data-q-news-mode]').forEach(function (b) {
      var on = b.dataset.qNewsMode === newsState.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    if (newsState.mode === 'live') {
      /* 实时模式：最新一批快讯，同样分页显示，避免只看到前几条 */
      box.classList.remove('q-news-arch');
      var live = newsState.list.slice().sort(function (a, b) { return a.time < b.time ? 1 : a.time > b.time ? -1 : 0; });
      var lkw = (newsState.kw || '').trim().toLowerCase();
      if (lkw) {
        live = live.filter(function (n) {
          return (n.text || '').toLowerCase().indexOf(lkw) >= 0 || (n.tag || '').toLowerCase().indexOf(lkw) >= 0;
        });
      }
      var lsize = newsState.pageSize;
      newsState.total = live.length;
      var lmax = Math.max(1, Math.ceil(live.length / lsize));
      if (newsState.page > lmax) newsState.page = lmax;
      var lslice = live.slice((newsState.page - 1) * lsize, newsState.page * lsize);
      if (titleEl) {
        titleEl.textContent = lkw ? '实时快讯里搜到 ' + live.length + ' 条' : '最近 ' + live.length + ' 条实时快讯';
      }
      box.innerHTML = lslice.length
        ? lslice.map(function (n) {
            var t = String(n.time || '');
            return '<li class="q-news-item">' +
              '<time class="q-news-time" title="' + esc(t) + '">' + esc(t.length >= 16 ? t.slice(0, 16) : t) + '</time>' +
              '<div class="q-news-body">' +
              (n.url
                ? '<button type="button" class="q-news-text" data-news="' + esc(n.url) + '" data-news-title="' + esc((n.text || '').slice(0, 40)) + '">' + esc(n.text) + '</button>'
                : '<span>' + esc(n.text) + '</span>') +
              (n.tag ? '<span class="q-type q-news-tag">' + esc(n.tag) + '</span>' : '') +
              (n.url ? '<a class="q-news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">新窗口 ↗</a>' : '') +
              '</div></li>';
          }).join('')
        : '<li class="q-empty">没有匹配的快讯。</li>';
      if (pager) {
        var d0 = archiveDays();
        var last0 = d0.length ? d0[0] : null;
        pager.innerHTML =
          '<button type="button" class="tool-btn" data-q-news-page="first" ' + (newsState.page <= 1 ? 'disabled' : '') + '>«</button>' +
          '<button type="button" class="tool-btn" data-q-news-page="prev" ' + (newsState.page <= 1 ? 'disabled' : '') + '>‹ 上一页</button>' +
          '<button type="button" class="tool-btn" data-q-news-page="next" ' + (newsState.page >= lmax ? 'disabled' : '') + '>下一页 ›</button>' +
          '<button type="button" class="tool-btn" data-q-news-page="last" ' + (newsState.page >= lmax ? 'disabled' : '') + '>»</button>' +
          '<span class="q-status">第 ' + newsState.page + ' / ' + lmax + ' 页，每页 ' + lsize + ' 条</span>' +
          (last0 ? '<span class="q-status">本地已归档 ' + d0.reduce(function (a, x) { return a + x.count; }, 0) + ' 条 · 最早 ' + esc(last0.day) + '</span>' : '') +
          '<button type="button" class="tool-btn" data-q-news-goto-archive>翻查历史 / 按日期搜索 →</button>';
      }
      return;
    }

    /* 归档模式 */
    box.classList.add('q-news-arch');
    var all = filteredNews();
    var size = newsState.pageSize;
    var maxPage = Math.max(1, Math.ceil(all.length / size));
    if (newsState.page > maxPage) newsState.page = maxPage;
    var start = (newsState.page - 1) * size;
    var slice = all.slice(start, start + size);

    if (titleEl) {
      titleEl.textContent = newsState.searching && newsState.loading
        ? '正在联网往更早翻…目前搜到 ' + all.length + ' 条'
        : newsState.kw
          ? '搜到 ' + all.length + ' 条' + (newsState.err ? '（' + newsState.err + '）' : '')
          : '本地归档共 ' + all.length + ' 条';
    }

    if (!slice.length) {
      box.innerHTML = '<li class="q-empty">' + (newsState.kw ? '没有匹配的快讯，换个关键词或点“抓更早的快讯”补齐本地数据。' : '本地还没有这条时间段的快讯，点下面的按钮往更早抓。') + '</li>';
    } else {
      box.innerHTML = slice.map(function (n) {
        var t = String(n.time || '');
        var head = t.length >= 16 ? t.slice(0, 16) : esc(t);
        var day = t.slice(0, 10);
        return '<li class="q-news-item q-news-item-arch">' +
          '<time class="q-news-time" title="' + esc(t) + '">' + esc(head) + '</time>' +
          '<div class="q-news-body">' +
          (n.url
            ? '<button type="button" class="q-news-text" data-news="' + esc(n.url) + '" data-news-title="' + esc((n.text || '').slice(0, 40)) + '">' + esc(n.text) + '</button>'
            : '<span>' + esc(n.text) + '</span>') +
          (n.tag ? '<span class="q-type q-news-tag">' + esc(n.tag) + '</span>' : '') +
          '<span class="q-news-day">' + esc(day) + '</span>' +
          (n.url ? '<a class="q-news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">新窗口 ↗</a>' : '') +
          '</div></li>';
      }).join('');
    }

    /* 日期索引（点某天直接跳到那一天） */
    var days = archiveDays();
    var dayBar = days.length
      ? '<div class="q-news-days">' + days.slice(0, 40).map(function (d) {
          return '<button type="button" class="q-chip-day' + (newsState.day === d.day ? ' active' : '') +
            '" data-q-news-day="' + esc(d.day) + '">' + esc(d.day.slice(5)) + '<i>' + d.count + '</i></button>';
        }).join('') + '</div>'
      : '';

    if (pager) {
      pager.innerHTML =
        '<div class="q-news-tools">' +
          '<button type="button" class="tool-btn" data-q-news-fetch>' + (newsState.loading ? '抓取中…' : '抓更早的快讯') + '</button>' +
          '<span class="q-status">' + (newsState.err ? esc(newsState.err) : '第 ' + newsState.page + ' / ' + maxPage + ' 页，每页 ' + size + ' 条') + '</span>' +
          '<span class="q-pager">' +
            '<button type="button" class="tool-btn" data-q-news-page="first" ' + (newsState.page <= 1 ? 'disabled' : '') + '>«</button>' +
            '<button type="button" class="tool-btn" data-q-news-page="prev" ' + (newsState.page <= 1 ? 'disabled' : '') + '>‹ 上一页</button>' +
            '<button type="button" class="tool-btn" data-q-news-page="next" ' + (newsState.page >= maxPage ? 'disabled' : '') + '>下一页 ›</button>' +
            '<button type="button" class="tool-btn" data-q-news-page="last" ' + (newsState.page >= maxPage ? 'disabled' : '') + '>»</button>' +
          '</span>' +
        '</div>' + dayBar;
    }
  }

  function bindNewsEnhanced() {
    var kw = $('[data-q-news-kw]');
    var searchTimer = null;
    if (kw) {
      kw.addEventListener('input', function () {
        newsState.kw = kw.value || '';
        newsState.page = 1;
        newsState.day = '';
        renderNewsEnhanced();
        /* 关键词搜索：本地命中最少时，自动联网往更早翻，直到够数或翻到头 */
        clearTimeout(searchTimer);
        if (!newsState.kw.trim()) { newsState.searching = false; return; }
        searchTimer = setTimeout(function () {
          if (newsState.mode !== 'archive' || newsState.loading) return;
          if (filteredNews().length >= 30) return;
          newsState.searching = true;
          fetchMoreNews(12);
        }, 800);
      });
    }
    var bar = $('[data-q-news-modes]');
    if (bar) {
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-news-mode]');
        if (!b) return;
        newsState.mode = b.dataset.qNewsMode;
        newsState.page = 1;
        if (newsState.mode === 'archive') {
          /* 把当前实时那批先落到归档里，避免重复抓 */
          mergeArchive(API.newsSnapshot ? API.newsSnapshot() : []);
          renderNewsEnhanced();
          var d = archiveDays();
          if (!d.length) fetchMoreNews();
        } else {
          renderNewsEnhanced();
        }
      });
    }
    var pager = $('[data-q-news-pager]');
    if (pager) {
      pager.addEventListener('click', function (e) {
        var go = e.target.closest('[data-q-news-goto-archive]');
        if (go) {
          newsState.mode = 'archive';
          mergeArchive(API.newsSnapshot ? API.newsSnapshot() : []);
          renderNewsEnhanced();
          if (!archiveDays().length) fetchMoreNews();
          return;
        }
        var dp = e.target.closest('[data-q-news-day]');
        if (dp) {
          var day = dp.dataset.qNewsDay;
          var all = filteredNews();
          var idx = -1;
          for (var i = 0; i < all.length; i++) {
            if (dayKey(all[i].time) === day) { idx = i; break; }
          }
          newsState.day = day;
          if (idx >= 0) newsState.page = Math.floor(idx / newsState.pageSize) + 1;
          renderNewsEnhanced();
          return;
        }
        var pg = e.target.closest('[data-q-news-page]');
        if (pg) {
          var mp = Math.max(1, Math.ceil(newsState.total / newsState.pageSize));
          var act = pg.dataset.qNewsPage;
          if (act === 'first') newsState.page = 1;
          else if (act === 'last') newsState.page = mp;
          else if (act === 'prev') newsState.page = Math.max(1, newsState.page - 1);
          else if (act === 'next') newsState.page = Math.min(mp, newsState.page + 1);
          newsState.day = '';
          renderNewsEnhanced();
          var listBox = $('[data-q-news]');
          if (listBox && listBox.scrollIntoView) listBox.scrollIntoView({ block: 'start' });
          return;
        }
        if (e.target.closest('[data-q-news-fetch]')) fetchMoreNews();
      });
    }
  }

  /* 从已经抓到的最深处继续往更早翻（源接口只按页翻，不支持按日期查） */
  function fetchMoreNews(want) {
    if (newsState.loading) return;
    newsState.loading = true;
    newsState.err = '';
    renderNewsEnhanced();
    var page = (newsState.depth || 0) + 1;
    var n = 0;
    var limit = want || 6;
    (function step() {
      if (n >= limit) {
        newsState.loading = false;
        newsState.searching = false;
        newsState.err = '已抓到第 ' + (newsState.depth || 0) + ' 页，本地归档 ' + archiveTotal() + ' 条';
        renderNewsEnhanced();
        return;
      }
      n++;
      var cur = page++;
      fetchNewsPage(cur).then(function (res) {
        var items = res.items || [];
        var added = mergeArchive(items);
        if (items.length) {
          newsState.depth = Math.max(newsState.depth || 0, cur);
          storeSet(NEWS_DEPTH_KEY, newsState.depth);
        }
        newsState.err = '正在抓第 ' + cur + ' 页，新增 ' + added + ' 条';
        renderNewsEnhanced();
        if (!items.length || (res.totalPage && cur >= res.totalPage)) {
          newsState.loading = false;
          newsState.searching = false;
          newsState.err = '已经翻到源的最早一页，本地归档 ' + archiveTotal() + ' 条';
          renderNewsEnhanced();
          return;
        }
        setTimeout(step, 350);
      }).catch(function () {
        newsState.loading = false;
        newsState.searching = false;
        newsState.err = '历史快讯接口暂时不可用，稍后再试（实时快讯不受影响）';
        renderNewsEnhanced();
      });
    })();
  }

  /* ============================================================
   * 启动
   * ============================================================ */
  function boot() {
    bindFundRowOpen();
    bindRecs();
    bindNewsEnhanced();
    bindFundModal();
    /* 实时快讯到货后同步进本地归档，用户切到归档页就能直接翻 */
    API.onLiveNews = function (items) {
      newsState.list = items || [];
      mergeArchive(newsState.list);
      if (newsState.mode === 'live') renderNewsEnhanced();
      /* 归档页若还没数据，顺手把最近几页抓进来，用户切过去就能翻 */
      if (!archiveDays().length && !newsState.loading) backfill(6);
    };
    /* 基金列表刷完后，给行打上 data-fund-code，方便点开详情 */
    var fundBox = $('[data-q-funds]');
    if (fundBox && window.MutationObserver) {
      new MutationObserver(function () {
        $$('tr', fundBox).forEach(function (tr) {
          var del = tr.querySelector('[data-fund-del]');
          if (del && !tr.hasAttribute('data-fund-code')) tr.setAttribute('data-fund-code', del.dataset.fundDel);
        });
      }).observe(fundBox, { childList: true, subtree: true });
    }

    renderFundRecs();
    renderStockRecs();
    renderNewsEnhanced();
    loadFundRecs(false);
    loadStockRecs(false);

    /* 后台静默补齐最近几页快讯，第一次进来也能翻历史 */
    var d = archiveDays();
    if (d.length < 3) setTimeout(function () { backfill(8); }, 4000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 供 quant.js 或调试调用 */
  window.QuantEnhance = {
    openFundDetail: openFundDetail,
    closeFundDetail: closeFundDetail,
    fetchFundFull: fetchFundFull,
    fetchFundHold: fetchFundHold,
    navChart: navChart,
    evRadar: evRadar,
    loadFundRecs: loadFundRecs,
    loadStockRecs: loadStockRecs,
    fetchMoreNews: fetchMoreNews,
    newsDays: archiveDays,
  };
})();
