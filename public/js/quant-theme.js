/* 主题 / 板块量化：把一类股票打包成等权指数，算涨跌、波动、回撤、评分和相关性
 * 依赖 quant.js 的 window.QuantAPI。全部在浏览器本地计算，不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, fmt = API.fmt, pct = API.pct, cls = API.cls, rating = API.rating, ratingCls = API.ratingCls;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function storeGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function storeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* 预设主题：成分股是公开市场里公认的代表性公司，仅用于统计，不构成推荐 */
  var PRESETS = [
    { name: '白酒', ids: ['1.600519', '0.000858', '0.000568', '1.600809', '0.002304', '1.603369', '0.000596'] },
    { name: '半导体', ids: ['1.688012', '0.002371', '1.688981', '0.300661', '1.603986', '0.300782', '1.688008'] },
    { name: 'AI 算力', ids: ['0.300308', '0.300502', '1.601138', '0.002230', '0.300474', '1.688256', '0.000977'] },
    { name: '谷歌概念', ids: ['0.300308', '0.002475', '1.601138', '0.300502', '0.002241', '0.300433'] },
    { name: '美股科技巨头', ids: ['105.GOOGL', '105.AAPL', '105.MSFT', '105.NVDA', '105.AMZN', '105.META'] },
    { name: '消费电子', ids: ['0.002475', '0.300433', '0.002241', '0.002456', '1.600703'] },
    { name: '新能源车', ids: ['0.300750', '0.002594', '0.300014', '0.002460', '1.601012', '0.300274'] },
    { name: '医药', ids: ['1.600276', '0.300760', '1.603259', '0.000538', '1.600436'] },
    { name: '银行', ids: ['1.600036', '1.601398', '1.601288', '1.601939', '1.600000'] },
    { name: '券商', ids: ['1.600030', '1.601688', '0.000776', '1.601211', '0.002736'] },
    { name: '军工', ids: ['1.600760', '0.002179', '1.600893', '0.300699'] },
    { name: '有色金属', ids: ['1.601899', '1.603993', '1.600362', '1.601600'] },
    { name: '机器人', ids: ['1.601689', '0.300124', '0.002747', '1.688017'] },
  ];

  var custom = storeGet('quantThemes', []);
  if (!Array.isArray(custom)) custom = [];
  var cache = {};      /* name -> {bars, members, quotes, metrics} */
  var state = { cur: '', loading: false };

  function themes() { return PRESETS.concat(custom); }
  function themeByName(n) { return themes().filter(function (t) { return t.name === n; })[0]; }

  /* 等权指数：每天按成分股日收益的均值连乘，起点 100 */
  function buildIndex(seriesList) {
    var dates = {};
    seriesList.forEach(function (s) { s.forEach(function (b) { dates[b.d] = 1; }); });
    var keys = Object.keys(dates).sort();
    if (keys.length < 30) return [];
    var maps = seriesList.map(function (s) {
      var m = {};
      s.forEach(function (b) { m[b.d] = b.c; });
      return m;
    });
    var bars = [];
    var level = 100;
    var prev = null;
    keys.forEach(function (d) {
      if (prev) {
        var rs = [];
        maps.forEach(function (m) {
          if (m[d] > 0 && m[prev] > 0) rs.push(m[d] / m[prev] - 1);
        });
        if (rs.length) level = level * (1 + rs.reduce(function (a, b) { return a + b; }, 0) / rs.length);
      }
      bars.push({ d: d, o: level, h: level, l: level, c: level, v: 0 });
      prev = d;
    });
    return bars;
  }

  function lineChart(bars, w, h) {
    if (!bars || bars.length < 2) return '<div class="q-na">数据点太少，画不出曲线。</div>';
    var padL = 8, padR = 52, padT = 12, padB = 22;
    var iw = w - padL - padR, ih = h - padT - padB;
    var cs = bars.map(function (b) { return b.c; });
    var min = Math.min.apply(null, cs);
    var max = Math.max.apply(null, cs);
    var pad = (max - min) * 0.08 || 1;
    min -= pad; max += pad;
    var span = max - min || 1;
    function X(i) { return padL + (i / (bars.length - 1)) * iw; }
    function Y(v) { return padT + ih - ((v - min) / span) * ih; }
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var gv = min + span * g / 3;
      grid += '<line x1="' + padL + '" x2="' + (padL + iw) + '" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>' +
        '<text x="' + (padL + iw + 5) + '" y="' + (Y(gv) + 3).toFixed(1) + '" class="q-ax">' + gv.toFixed(0) + '</text>';
    }
    var pts = bars.map(function (b, i) { return X(i).toFixed(1) + ',' + Y(b.c).toFixed(1); }).join(' ');
    var last = bars[bars.length - 1].c;
    var first = bars[0].c;
    var up = last >= first;
    var ticks = [0, Math.floor(bars.length / 2), bars.length - 1].map(function (i) {
      return '<text x="' + X(i).toFixed(1) + '" y="' + (h - 5) + '" class="q-ax" ' +
        (i === 0 ? 'text-anchor="start"' : i === bars.length - 1 ? 'text-anchor="end"' : 'text-anchor="middle"') + '>' + esc(bars[i].d) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="主题等权指数"' +
      (API.chartAttr ? API.chartAttr([{
        name: '主题指数', color: up ? '#c0392b' : '#1e8449', dec: 2,
        pts: bars.map(function (b, i) {
          var pv = i > 0 ? bars[i - 1].c : null;
          var chg = pv ? (b.c / pv - 1) * 100 : null;
          return [Number(X(i).toFixed(1)), Number(Y(b.c).toFixed(1)), b.d, Number(b.c.toFixed(2)),
            chg == null ? '' : '当日 ' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%'];
        }),
      }], w, h) : '') + '>' + grid +
      '<polyline fill="none" stroke="' + (up ? '#c0392b' : '#1e8449') + '" stroke-width="1.8" points="' + pts + '"/>' + ticks + '</svg>';
  }

  function loadTheme(t) {
    if (cache[t.name]) return Promise.resolve(cache[t.name]);
    var ids = t.ids.slice(0, 12);
    return Promise.all(ids.map(function (id) {
      return API.fetchHist(id).then(function (bars) { return { id: id, bars: bars || [] }; })
        .catch(function () { return { id: id, bars: [] }; });
    })).then(function (rows) {
      var usable = rows.filter(function (r) { return r.bars.length > 30; });
      var bars = buildIndex(usable.map(function (r) { return r.bars; }));
      var quotes = {};
      return API.fetchQuotes(ids).then(function (q) {
        (q || []).forEach(function (r) { quotes[r.f13 + '.' + r.f12] = r; });
        return quotes;
      }).catch(function () { return quotes; }).then(function (q) {
        var members = ids.map(function (id) {
          var qr = q[id];
          return { id: id, name: qr ? qr.f14 : API.nameOf(id), price: qr ? qr.f2 : null, chg: qr ? qr.f3 : null, amount: qr ? qr.f6 : null, hasHist: usable.some(function (u) { return u.id === id; }) };
        });
        var m = API.computeMetrics(bars.length > 130 ? bars.slice(-130) : bars);
        var out = { name: t.name, bars: bars, members: members, metrics: m, score: m ? API.scoreOf(m) : null };
        cache[t.name] = out;
        return out;
      });
    });
  }

  function renderCards() {
    var box = $('[data-q-themes]');
    if (!box) return;
    var list = themes();
    box.innerHTML = list.map(function (t) {
      var d = cache[t.name];
      var m = d && d.metrics;
      var chgs = d ? d.members.map(function (x) { return x.chg; }).filter(function (v) { return v != null; }) : [];
      var avg = chgs.length ? chgs.reduce(function (a, b) { return a + b; }, 0) / chgs.length : null;
      var up = chgs.filter(function (v) { return v > 0; }).length;
      var on = state.cur === t.name;
      return '<button type="button" class="q-theme' + (on ? ' is-on' : '') + '" data-q-theme="' + esc(t.name) + '">' +
        '<span class="q-theme-nm">' + esc(t.name) + '<i>' + t.ids.length + ' 只</i>' +
        (t.custom ? '<em data-q-theme-del="' + esc(t.name) + '" title="删除这个自定义主题">×</em>' : '') + '</span>' +
        '<span class="q-theme-chg ' + cls(avg) + '">' + (avg == null ? '--' : pct(avg)) + '</span>' +
        '<span class="q-theme-sub">' + (chgs.length ? up + '/' + chgs.length + ' 上涨' : '点开看走势') + '</span>' +
        '<span class="q-theme-score ' + ratingCls(d ? d.score : null) + '">' + (d && d.score != null ? d.score + ' · ' + rating(d.score) : '加载中…') + '</span>' +
        (m ? '<span class="q-theme-sub">近 20 日 ' + pct(m.ret20) + ' · 回撤 ' + (m.mdd == null ? '--' : m.mdd.toFixed(1) + '%') + '</span>' : '') +
        '</button>';
    }).join('');
  }

  function renderDetail() {
    var box = $('[data-q-theme-detail]');
    if (!box) return;
    var t = themeByName(state.cur);
    if (!t) {
      box.innerHTML = '<div class="q-na">点上面任意一个主题，看它的等权指数走势、成分股和跟哪些指数相关。</div>';
      return;
    }
    var d = cache[t.name];
    if (!d) {
      box.innerHTML = '<div class="q-na">正在拉 ' + esc(t.name) + ' 成分股日线和行情…</div>';
      return;
    }
    var m = d.metrics;
    var bars = d.bars.slice(-250);
    var corrHtml = '<div class="q-na">相关性计算中…</div>';
    if (d.corr) corrHtml = API.corrBarsHtml(d.corr);
    box.innerHTML =
      '<div class="q-theme-head"><h3 class="font-hand text-xl text-accent">' + esc(t.name) + ' · 等权指数</h3>' +
      '<span class="q-d-score ' + ratingCls(d.score) + '">' + (d.score == null ? '--' : d.score + ' 分 · ' + rating(d.score)) + '</span></div>' +
      lineChart(bars, 720, 280) +
      '<div class="q-d-grid q-d-grid-6">' +
      [['近 5 日', pct(m && m.ret5), cls(m && m.ret5)],
        ['近 20 日', pct(m && m.ret20), cls(m && m.ret20)],
        ['近 60 日', pct(m && m.ret60), cls(m && m.ret60)],
        ['近 120 日', pct(m && m.ret120), cls(m && m.ret120)],
        ['年化收益', pct(m && m.annRet), cls(m && m.annRet)],
        ['年化波动', m && m.vol20 != null ? m.vol20.toFixed(1) + '%' : '--', ''],
        ['最大回撤', m && m.mdd != null ? m.mdd.toFixed(1) + '%' : '--', 'q-down'],
        ['夏普', m && m.sharpe != null ? m.sharpe.toFixed(2) : '--', cls(m && m.sharpe)],
        ['RSI(14)', m && m.rsi14 != null ? m.rsi14.toFixed(1) : '--', ''],
        ['上涨占比', m && m.winRate != null ? m.winRate.toFixed(1) + '%' : '--', ''],
        ['均线状态', m && m.ma20 != null && m.ma60 != null ? (m.ma20 >= m.ma60 ? '多头排列' : '空头排列') : '--', ''],
        ['数据点', d.bars.length + ' 个', ''],
      ].map(function (it) {
        return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
      }).join('') + '</div>' +
      '<h4 class="q-fd-h">跟哪些指数走</h4>' + corrHtml +
      '<h4 class="q-fd-h">成分股（等权，各占 ' + (100 / t.ids.length).toFixed(1) + '%）</h4>' +
      '<table class="q-table q-fd-pt"><thead><tr><th>代码</th><th>名称</th><th>现价</th><th>今日</th><th>成交额</th></tr></thead><tbody>' +
      d.members.map(function (x) {
        return '<tr><td class="q-code">' + esc(x.id.split('.').pop()) + '</td><td>' + esc(x.name) + (x.hasHist ? '' : '<span class="q-type">无日线</span>') + '</td>' +
          '<td class="q-num">' + (x.price == null ? '--' : fmt(x.price)) + '</td>' +
          '<td class="q-num ' + cls(x.chg) + '">' + pct(x.chg) + '</td>' +
          '<td class="q-num">' + (x.amount == null ? '--' : API.amount(x.amount)) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="q-note">主题指数按成分股日收益等权连乘，起点 100，只反映这一类股票的整体冷热，' +
      '不代表任何指数编制机构的口径，<strong>不构成任何投资建议</strong>。</p>';
  }

  function loadCorr(d) {
    if (d.corr || d.corrLoading) return;
    d.corrLoading = true;
    var mine = API.retSeriesOf(d.bars);
    Promise.all((API.benchIds ? API.benchIds() : []).map(function (id) {
      return API.fetchHist(id).then(function (bars) {
        return { name: API.benchName(id), v: API.corrAligned(mine, API.retSeriesOf(bars)) };
      }).catch(function () { return null; });
    })).then(function (rows) {
      d.corr = rows.filter(function (r) { return r && r.v != null; })
        .sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); });
      d.corrLoading = false;
      if (state.cur === d.name) renderDetail();
    });
  }

  function open(name) {
    state.cur = name;
    renderCards();
    var t = themeByName(name);
    if (!t) { renderDetail(); return; }
    renderDetail();
    loadTheme(t).then(function (d) {
      renderCards();
      if (state.cur === name) { renderDetail(); loadCorr(d); }
    });
  }

  function boot() {
    var root = $('[data-q-theme-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-theme]');
      if (b) { open(b.dataset.qTheme); return; }
      var del = e.target.closest('[data-q-theme-del]');
      if (del) {
        var nm = del.dataset.qThemeDel;
        custom = custom.filter(function (t) { return t.name !== nm; });
        storeSet('quantThemes', custom);
        delete cache[nm];
        if (state.cur === nm) state.cur = '';
        renderCards();
        renderDetail();
      }
    });
    /* 自定义主题：起个名字，再搜股票加进来 */
    var nameEl = $('[data-q-theme-name]');
    var searchEl = $('[data-q-theme-search]');
    var sug = $('[data-q-theme-suggest]');
    var picks = [];
    var pickedEl = $('[data-q-theme-picked]');
    function renderPicked() {
      if (!pickedEl) return;
      pickedEl.innerHTML = picks.length
        ? picks.map(function (p) {
            return '<span class="q-cmp-sel">' + esc(p.name) + '<button type="button" data-q-theme-unpick="' + esc(p.key) + '">×</button></span>';
          }).join('')
        : '<span class="q-na">还没加股票。</span>';
    }
    if (searchEl && sug) {
      var timer = null;
      searchEl.addEventListener('input', function () {
        var q = searchEl.value.trim();
        clearTimeout(timer);
        if (!q) { sug.hidden = true; return; }
        timer = setTimeout(function () {
          var u = 'https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q);
          API.jsonp(u, 'cb', 12000).then(function (r) {
            var d = (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || [];
            if (!d.length) { sug.innerHTML = '<div class="q-sug-empty">没找到「' + esc(q) + '」。</div>'; sug.hidden = false; return; }
            sug.innerHTML = d.filter(function (x) { return x.QuoteID && x.Name; }).map(function (x) {
              return '<button type="button" class="q-sug" data-q-theme-add="' + esc(x.QuoteID) + '" data-q-theme-addname="' + esc(x.Name) + '">' +
                '<span class="q-code">' + esc(x.Code) + '</span>' + esc(x.Name) + (x.SecurityTypeName ? '<i>' + esc(x.SecurityTypeName) + '</i>' : '') + '</button>';
            }).join('');
            sug.hidden = false;
          }).catch(function () {
            sug.innerHTML = '<div class="q-sug-empty">搜索接口暂时不可用。</div>';
            sug.hidden = false;
          });
        }, 350);
      });
      sug.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-theme-add]');
        if (!b) return;
        var k = b.dataset.qThemeAdd;
        if (!picks.some(function (p) { return p.key === k; }) && picks.length < 12) picks.push({ key: k, name: b.dataset.qThemeAddname });
        searchEl.value = '';
        sug.hidden = true;
        renderPicked();
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.q-theme-create')) sug.hidden = true;
      });
    }
    if (pickedEl) {
      pickedEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q-theme-unpick]');
        if (!b) return;
        picks = picks.filter(function (p) { return p.key !== b.dataset.qThemeUnpick; });
        renderPicked();
      });
    }
    var save = $('[data-q-theme-save]');
    if (save) {
      save.addEventListener('click', function () {
        var nm = (nameEl && nameEl.value || '').trim();
        if (!nm || picks.length < 2) {
          if (pickedEl) pickedEl.insertAdjacentHTML('beforeend', '<span class="q-na">　起个名字，至少加 2 只股票。</span>');
          return;
        }
        custom = custom.filter(function (t) { return t.name !== nm; });
        custom.push({ name: nm, ids: picks.map(function (p) { return p.key; }), custom: true });
        storeSet('quantThemes', custom);
        picks = [];
        if (nameEl) nameEl.value = '';
        renderPicked();
        open(nm);
      });
    }
    renderPicked();
    renderCards();
    renderDetail();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
