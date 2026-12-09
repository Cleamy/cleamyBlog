(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  window.__toolInit['border-radius'] = function (root) {
    root.textContent = '';
    const names = ['左上', '右上', '右下', '左下'];
    const sliders = names.map((n) => {
      const s = mk('input'); s.type = 'range'; s.min = '0'; s.max = '100'; s.value = '24';
      const v = mk('span', 'tool-hint', '24');
      s.addEventListener('input', () => { v.textContent = s.value; run(); });
      const r = row(n, s); r.appendChild(v); return { s, v };
    });
    const unit = mk('select', 'tool-select');
    ['px', '%'].forEach((u) => { const o = mk('option', '', u); o.value = u; unit.appendChild(o); });
    const size = mk('input', 'tool-input'); size.type = 'number'; size.value = '220'; size.min = '80'; size.max = '480';
    const preview = mk('div');
    preview.style.cssText = 'width:220px;height:220px;background:linear-gradient(135deg,var(--color-accent),color-mix(in srgb,var(--color-accent) 55%,#fff));margin:0 auto 0.75rem;border:1px solid var(--color-border)';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function run() {
      const u = unit.value;
      const v = sliders.map((x) => x.s.value);
      preview.style.width = size.value + 'px';
      preview.style.height = size.value + 'px';
      preview.style.borderRadius = v.map((x) => x + u).join(' ');
      const simple = v.every((x) => x === v[0]);
      out.textContent = simple
        ? `border-radius: ${v[0]}${u};`
        : `border-radius: ${v[0]}${u} ${v[1]}${u} ${v[2]}${u} ${v[3]}${u};\n/* 简写：${v[0]}${u} ${v[1]}${u} ${v[2]}${u} ${v[3]}${u} */`;
    }

    btns.appendChild(btn('统一圆角', () => { sliders.forEach((x) => { x.s.value = sliders[0].s.value; x.v.textContent = x.s.value; }); run(); }));
    btns.appendChild(btn('圆形', () => { sliders.forEach((x) => { x.s.value = 50; x.v.textContent = '50'; }); unit.value = '%'; run(); }));
    btns.appendChild(btn('药丸形', () => { sliders.forEach((x) => { x.s.value = 999; x.v.textContent = '999'; }); unit.value = 'px'; run(); }));
    btns.appendChild(btn('清零', () => { sliders.forEach((x) => { x.s.value = 0; x.v.textContent = '0'; }); run(); }));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    unit.addEventListener('input', run);
    size.addEventListener('input', run);
    root.append(...sliders.map((x) => x.s.parentElement), row('单位', unit), row('预览边长', size), preview, btns, out);
    run();
  };
})();
