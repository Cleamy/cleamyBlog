/* 图表提示：鼠标悬浮 / 手机按住都能看到每个点的数值
 * 任何带 data-qpts 的 <svg> 都会自动生效，格式：
 *   data-qpts='{"w":720,"h":300,"series":[{"name":"收盘","color":"#c0392b","dec":2,
 *     "pre":"","suf":"","pts":[[x, y, "2026-12-10", 1520.33, "开 1510 高 1525"]]}]}'
 * 坐标用 viewBox 里的坐标，x 用来找最近的点。
 */
(function () {
  var SVGNS = 'http://www.w3.org/2000/svg';
  var tip = null;
  var curSvg = null;
  var hideTimer = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement('div');
    tip.className = 'q-tip';
    tip.hidden = true;
    document.body.appendChild(tip);
    return tip;
  }

  function parse(svg) {
    if (svg.__qpts !== undefined) return svg.__qpts;
    var d = null;
    try { d = JSON.parse(svg.getAttribute('data-qpts') || 'null'); } catch (e) { d = null; }
    svg.__qpts = d;
    return d;
  }

  /* pts 按 x 升序，二分找最近点 */
  function nearest(pts, x) {
    var lo = 0;
    var hi = pts.length - 1;
    if (hi < 0) return -1;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (pts[mid][0] < x) lo = mid + 1; else hi = mid;
    }
    if (lo > 0 && Math.abs(pts[lo - 1][0] - x) <= Math.abs(pts[lo][0] - x)) lo--;
    return lo;
  }

  function fmtVal(s, v) {
    if (v == null || v === '') return '--';
    if (typeof v === 'string') return v;
    var n = Number(v);
    if (!isFinite(n)) return '--';
    return (s.pre || '') + n.toFixed(s.dec == null ? 2 : s.dec) + (s.suf || '');
  }

  function clearLayer(svg) {
    if (!svg) return;
    var old = svg.querySelector('.q-tip-layer');
    if (old) old.parentNode.removeChild(old);
  }

  function hide() {
    clearTimeout(hideTimer);
    hideTimer = null;
    if (curSvg) clearLayer(curSvg);
    curSvg = null;
    if (tip) tip.hidden = true;
  }

  function show(svg, cx, cy) {
    var d = parse(svg);
    if (!d || !d.series || !d.series.length) { hide(); return; }
    var ctm = svg.getScreenCTM();
    if (!ctm || !ctm.a) return;
    var vx = (cx - ctm.e) / ctm.a;
    var rows = [];
    var px = null;
    var label = '';
    d.series.forEach(function (s) {
      if (!s || !s.pts || !s.pts.length) return;
      var i = nearest(s.pts, vx);
      if (i < 0) return;
      var p = s.pts[i];
      if (px == null) { px = p[0]; label = p[2] || ''; }
      rows.push({ s: s, p: p });
    });
    if (!rows.length) { hide(); return; }

    if (curSvg && curSvg !== svg) clearLayer(curSvg);
    curSvg = svg;
    clearLayer(svg);
    var g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('class', 'q-tip-layer');
    g.setAttribute('pointer-events', 'none');
    var line = document.createElementNS(SVGNS, 'line');
    line.setAttribute('x1', px);
    line.setAttribute('x2', px);
    line.setAttribute('y1', 0);
    line.setAttribute('y2', d.h);
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('stroke-width', '1');
    line.setAttribute('stroke-dasharray', '3 3');
    line.setAttribute('opacity', '0.45');
    g.appendChild(line);
    rows.forEach(function (r) {
      var c = document.createElementNS(SVGNS, 'circle');
      c.setAttribute('cx', r.p[0]);
      c.setAttribute('cy', r.p[1]);
      c.setAttribute('r', '3.4');
      c.setAttribute('fill', r.s.color || '#c0392b');
      c.setAttribute('stroke', '#fff');
      c.setAttribute('stroke-width', '1');
      g.appendChild(c);
    });
    svg.appendChild(g);

    var t = ensureTip();
    var html = '<div class="q-tip-h">' + esc(label) + '</div>';
    rows.forEach(function (r) {
      html += '<div class="q-tip-row"><i style="background:' + esc(r.s.color || '#c0392b') + '"></i>' +
        '<span>' + esc(r.s.name || '') + '</span><b>' + esc(fmtVal(r.s, r.p[3])) + '</b></div>';
      if (r.p[4]) html += '<div class="q-tip-x">' + esc(r.p[4]) + '</div>';
    });
    t.innerHTML = html;
    t.hidden = false;

    var w = t.offsetWidth || 160;
    var h = t.offsetHeight || 60;
    var left = cx + 16;
    if (left + w > window.innerWidth - 8) left = cx - w - 16;
    if (left < 8) left = 8;
    var top = cy - h - 14;
    if (top < 8) top = cy + 18;
    if (top + h > window.innerHeight - 8) top = window.innerHeight - h - 8;
    t.style.left = left + 'px';
    t.style.top = top + 'px';
  }

  function svgOf(target) {
    var el = target && target.closest ? target.closest('svg[data-qpts]') : null;
    return el && el.getAttribute('data-qpts') ? el : null;
  }

  function onPoint(e) {
    var svg = svgOf(e.target);
    if (!svg) { if (curSvg) hide(); return; }
    clearTimeout(hideTimer);
    hideTimer = null;
    show(svg, e.clientX, e.clientY);
  }

  document.addEventListener('pointermove', onPoint, { passive: true });
  document.addEventListener('pointerdown', onPoint, { passive: true });
  document.addEventListener('pointerup', function (e) {
    /* 手指离开后多留一会儿，方便看清数字 */
    if (e.pointerType === 'touch') {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 1600);
    }
  }, { passive: true });
  document.addEventListener('pointercancel', function () {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 600);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', hide);
  window.addEventListener('scroll', function () { if (curSvg) hide(); }, true);
  window.addEventListener('resize', hide);
})();
