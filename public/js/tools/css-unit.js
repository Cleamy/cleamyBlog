(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  window.__toolInit['css-unit'] = function (root) {
    root.textContent = '';
    const val = mk('input', 'tool-input'); val.type = 'number'; val.value = '16';
    const unit = mk('select', 'tool-select');
    ['px', 'rem', 'em', 'pt', 'vw', 'vh', '%'].forEach((u) => { const o = mk('option', '', u); o.value = u; unit.appendChild(o); });
    const base = mk('input', 'tool-input'); base.type = 'number'; base.value = '16';
    const vw = mk('input', 'tool-input'); vw.type = 'number'; vw.value = '1440';
    const vh = mk('input', 'tool-input'); vh.type = 'number'; vh.value = '900';
    const parent = mk('input', 'tool-input'); parent.type = 'number'; parent.value = '400';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const r4 = (n) => Number(n.toFixed(4));

    function run() {
      const n = Number(val.value); const b = Number(base.value);
      if (!isFinite(n) || !b) { out.textContent = '请输入数值和根字号'; return; }
      let px;
      switch (unit.value) {
        case 'px': px = n; break;
        case 'rem': px = n * b; break;
        case 'em': px = n * b; break;
        case 'pt': px = n * 96 / 72; break;
        case 'vw': px = n * Number(vw.value) / 100; break;
        case 'vh': px = n * Number(vh.value) / 100; break;
        case '%': px = n * Number(parent.value) / 100; break;
        default: px = n;
      }
      out.textContent =
        `换算基准：根字号 ${b}px · 视口 ${vw.value}×${vh.value} · 父元素 ${parent.value}px\n\n` +
        `px：${r4(px)}\n` +
        `rem：${r4(px / b)}\n` +
        `em：${r4(px / b)}\n` +
        `pt：${r4(px * 72 / 96)}\n` +
        `vw：${r4(px / Number(vw.value) * 100)}\n` +
        `vh：${r4(px / Number(vh.value) * 100)}\n` +
        `%（相对 ${parent.value}px）：${r4(px / Number(parent.value) * 100)}\n` +
        `2 倍屏 px：${r4(px * 2)}\n` +
        `3 倍屏 px：${r4(px * 3)}`;
    }

    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    [val, unit, base, vw, vh, parent].forEach((el) => el.addEventListener('input', run));
    root.append(row('数值', val), row('单位', unit), row('根字号 px', base), row('视口宽 px', vw), row('视口高 px', vh), row('父元素宽 px', parent), btns, out);
    run();
  };
})();
