/* 持仓与盈亏：把真实持仓记在浏览器本地，算市值、浮动盈亏、仓位占比和集中度
 * 依赖 quant.js 的 window.QuantAPI。数据只存在本机浏览器，不上传，也不构成任何投资建议。
 */
(function () {
  var API = window.QuantAPI;
  if (!API) return;
  var esc = API.esc, fmt = API.fmt, cls = API.cls, sign = API.sign;
  var KEY = 'quantPos';

  function $(s, el) { return (el || document).querySelector(s); }

  var pos = [];
  try {
    var raw = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(raw)) {
      pos = raw.filter(function (x) { return x && x.id; }).map(function (x) {
        return { id: String(x.id), name: x.name || '', cost: Number(x.cost) || 0, qty: Number(x.qty) || 0 };
      });
    }
  } catch (e) { pos = []; }
  var quotes = {};
  var fresh = {};
  var clearArmed = false;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('quant-pos-change')); } catch (e) {}
  }

  function refresh() {
    var ids = pos.map(function (p) { return p.id; });
    if (!ids.length) { paint(); return; }
    API.fetchQuotes(ids).then(function (rows) {
      (rows || []).forEach(function (r) { quotes[r.f13 + '.' + r.f12] = r; });
      /* 刚加进来的持仓还没填成本价，先用现价顶上，省得盈亏率是空的 */
      var touched = false;
      pos.forEach(function (p) {
        if (!fresh[p.id]) return;
        var q = quotes[p.id];
        var price = q && Number(q.f2) > 0 ? Number(q.f2) : 0;
        if (price && !p.cost) { p.cost = price; touched = true; }
        delete fresh[p.id];
      });
      if (touched) save();
      paintSafe();
    }).catch(function () { paintSafe(); });
  }

  /* 正在输入成本价/数量时不要重绘，否则会把输入框刷掉 */
  function paintSafe() {
    var a = document.activeElement;
    if (a && a.closest && a.closest('[data-q-pos]') && a.tagName === 'INPUT') return;
    paint();
  }

  function sum(arr) {
    var s = 0;
    var ok = false;
    arr.forEach(function (v) { if (v != null && isFinite(v)) { s += v; ok = true; } });
    return ok ? s : null;
  }

  function paint() {
    var box = $('[data-q-pos]');
    if (!box) return;
    if (!pos.length) {
      box.innerHTML = '<div class="q-na">还没有持仓记录：在上面的搜索框里搜一只股票或指数加进来，然后填成本价和数量。</div>';
      return;
    }
    var rows = pos.map(function (p) {
      var q = quotes[p.id];
      var price = q && isFinite(Number(q.f2)) && Number(q.f2) > 0 ? Number(q.f2) : null;
      var chg = q && isFinite(Number(q.f3)) ? Number(q.f3) : null;
      var mv = price != null ? price * p.qty : null;
      var cost = p.cost * p.qty;
      var pnl = mv != null ? mv - cost : null;
      var pnlPct = pnl != null && cost > 0 ? pnl / cost * 100 : null;
      var today = mv != null && chg != null ? mv - mv / (1 + chg / 100) : null;
      return { p: p, price: price, chg: chg, mv: mv, cost: cost, pnl: pnl, pnlPct: pnlPct, today: today, name: p.name || (q && q.f14) || p.id };
    });
    var totalMv = sum(rows.map(function (r) { return r.mv; }));
    var totalCost = sum(rows.map(function (r) { return r.cost; }));
    var totalPnl = totalMv != null && totalCost != null ? totalMv - totalCost : null;
    var totalPct = totalPnl != null && totalCost > 0 ? totalPnl / totalCost * 100 : null;
    var totalToday = sum(rows.map(function (r) { return r.today; }));

    var weights = rows.map(function (r) { return totalMv && r.mv != null ? r.mv / totalMv * 100 : null; });
    var sorted = weights.filter(function (w) { return w != null; }).sort(function (a, b) { return b - a; });
    var top1 = sorted[0] == null ? null : sorted[0];
    var top3 = sorted.length ? sorted.slice(0, 3).reduce(function (a, b) { return a + b; }, 0) : null;

    var items = [
      ['持仓市值', totalMv == null ? '--' : '¥' + fmt(totalMv, 2), ''],
      ['总成本', totalCost == null ? '--' : '¥' + fmt(totalCost, 2), ''],
      ['浮动盈亏', totalPnl == null ? '--' : (totalPnl >= 0 ? '+' : '') + '¥' + fmt(totalPnl, 2), cls(totalPnl)],
      ['总盈亏率', totalPct == null ? '--' : sign(totalPct) + '%', cls(totalPct)],
      ['今日盈亏', totalToday == null ? '--' : (totalToday >= 0 ? '+' : '') + '¥' + fmt(totalToday, 2), cls(totalToday)],
      ['持仓只数', rows.length + ' 只', ''],
      ['最大单只占比', top1 == null ? '--' : top1.toFixed(1) + '%', top1 != null && top1 > 50 ? 'q-warn' : ''],
      ['前三集中度', top3 == null ? '--' : top3.toFixed(1) + '%', top3 != null && top3 > 80 ? 'q-warn' : ''],
    ];

    box.innerHTML =
      '<div class="q-d-grid q-d-grid-6">' + items.map(function (it) {
        return '<div class="q-d-item"><span class="q-d-label">' + it[0] + '</span><span class="q-d-val ' + it[2] + '">' + it[1] + '</span></div>';
      }).join('') + '</div>' +
      '<div class="q-table-wrap mt-3"><table class="q-table q-pos-tb"><thead><tr>' +
      '<th>名称</th><th>成本价</th><th>现价</th><th>数量</th><th>市值</th><th>浮动盈亏</th>' +
      '<th>盈亏率</th><th class="q-hide-sm">今日盈亏</th><th class="q-hide-sm">仓位</th><th></th>' +
      '</tr></thead><tbody>' +
      rows.map(function (r, i) {
        return '<tr data-q-pos-row="' + esc(r.p.id) + '">' +
          '<td class="q-pos-nm"><button type="button" class="q-pos-open" data-q-pos-open="' + esc(r.p.id) + '">' + esc(r.name) + '</button>' +
          '<i class="q-ev-w">' + esc(r.p.id.split('.').pop()) + '</i></td>' +
          '<td><input type="number" class="tool-input q-pos-in" data-q-pos-cost="' + esc(r.p.id) + '" min="0" step="0.001" value="' + r.p.cost + '" /></td>' +
          '<td class="q-num ' + cls(r.chg) + '">' + (r.price == null ? '--' : fmt(r.price, 3)) +
          (r.chg == null ? '' : '<i class="q-ev-w">' + sign(r.chg) + '%</i>') + '</td>' +
          '<td><input type="number" class="tool-input q-pos-in" data-q-pos-qty="' + esc(r.p.id) + '" min="0" step="100" value="' + r.p.qty + '" /></td>' +
          '<td class="q-num">' + (r.mv == null ? '--' : '¥' + fmt(r.mv, 2)) + '</td>' +
          '<td class="q-num ' + cls(r.pnl) + '">' + (r.pnl == null ? '--' : (r.pnl >= 0 ? '+' : '') + '¥' + fmt(r.pnl, 2)) + '</td>' +
          '<td class="q-num ' + cls(r.pnlPct) + '">' + (r.pnlPct == null ? '--' : sign(r.pnlPct) + '%') + '</td>' +
          '<td class="q-num q-hide-sm ' + cls(r.today) + '">' + (r.today == null ? '--' : (r.today >= 0 ? '+' : '') + '¥' + fmt(r.today, 2)) + '</td>' +
          '<td class="q-num q-hide-sm">' + (weights[i] == null ? '--' : weights[i].toFixed(1) + '%') + '</td>' +
          '<td><button type="button" class="q-add" data-q-pos-del="' + esc(r.p.id) + '" title="删除这条持仓">×</button></td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<p class="q-note mt-2">成本价和数量直接改，改完自动存在这台电脑的浏览器里。' +
      '没有算佣金、印花税、分红和拆股，<strong>不构成任何投资建议</strong>。</p>';
  }

  function add(id, name) {
    if (!id) return;
    var hit = pos.filter(function (p) { return p.id === id; })[0];
    if (hit) { hit.name = name || hit.name; } else {
      var q = quotes[id];
      var price = q && Number(q.f2) > 0 ? Number(q.f2) : 0;
      pos.push({ id: id, name: name || (q && q.f14) || id, cost: price, qty: 100 });
      if (!price) fresh[id] = true;
    }
    save();
    refresh();
  }

  var MARKETS = { '0': 1, '1': 1, '100': 1, '105': 1, '106': 1, '107': 1, '116': 1 };

  function suggest(q) {
    var u = 'https://searchapi.eastmoney.com/api/suggest/get?type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=8&input=' + encodeURIComponent(q);
    return API.jsonp(u, 'cb', 12000).then(function (r) {
      var d = (r && r.QuotationCodeTable && r.QuotationCodeTable.Data) || [];
      return d.map(function (x) {
        var id = x.QuoteID || ((x.MarketType === '1' ? '1' : '0') + '.' + x.Code);
        return { key: id, name: x.Name || '', tip: x.SecurityTypeName || '', code: x.Code || '' };
      }).filter(function (x) {
        return x.key && x.name && MARKETS[x.key.split('.')[0]];
      });
    });
  }

  function bindSearch() {
    var input = $('[data-q-pos-search]');
    var box = $('[data-q-pos-suggest]');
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
            box.innerHTML = '<div class="q-sug-empty">没找到「' + esc(q) + '」，换个关键词试试。</div>';
            box.hidden = false;
            return;
          }
          box.innerHTML = list.map(function (x) {
            return '<button type="button" class="q-sug" data-q-pos-add="' + esc(x.key) + '" data-q-pos-addname="' + esc(x.name) + '">' +
              '<span>' + esc(x.name) + '</span><span class="q-code">' + esc(x.code) + '</span>' +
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
      var b = e.target.closest('[data-q-pos-add]');
      if (!b) return;
      add(b.dataset.qPosAdd, b.dataset.qPosAddname);
      input.value = '';
      close();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-q-pos-root] .q-search-wrap')) close();
    });
  }

  function bind() {
    var root = $('[data-q-pos-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var del = e.target.closest('[data-q-pos-del]');
      if (del) {
        pos = pos.filter(function (p) { return p.id !== del.dataset.qPosDel; });
        delete fresh[del.dataset.qPosDel];
        save();
        paint();
        return;
      }
      var open = e.target.closest('[data-q-pos-open]');
      if (open && API.openDetail) { API.openDetail(open.dataset.qPosOpen); return; }
      var clear = e.target.closest('[data-q-pos-clear]');
      if (clear) {
        if (!clearArmed) {
          clearArmed = true;
          clear.textContent = '再点一次确认清空';
          setTimeout(function () { clearArmed = false; clear.textContent = '清空'; }, 4000);
          return;
        }
        clearArmed = false;
        clear.textContent = '清空';
        pos = [];
        fresh = {};
        save();
        paint();
      }
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      var id = t.dataset.qPosCost || t.dataset.qPosQty;
      if (!id) return;
      var hit = pos.filter(function (p) { return p.id === id; })[0];
      if (!hit) return;
      var v = Number(t.value);
      if (!isFinite(v) || v < 0) v = 0;
      if (t.dataset.qPosCost) hit.cost = v; else hit.qty = v;
      save();
      paint();
    });
    bindSearch();
  }

  function boot() {
    if (!$('[data-q-pos-root]')) return;
    bind();
    paint();
    refresh();
    setInterval(refresh, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
