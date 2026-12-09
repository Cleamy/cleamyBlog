(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['css-gradient'] = function (root) {
    root.textContent = '';
    const c1 = mk('input', 'tool-input'); c1.type = 'color'; c1.value = '#9c6b4a';
    const c2 = mk('input', 'tool-input'); c2.type = 'color'; c2.value = '#f5d0a9';
    const angle = mk('input', 'tool-input'); angle.type = 'range'; angle.min = '0'; angle.max = '360'; angle.value = '135';
    const preview = mk('div'); preview.style.cssText = 'height:90px;border-radius:10px;border:1px solid var(--color-border);margin-bottom:.5rem';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const run = () => {
      const css = 'linear-gradient(' + angle.value + 'deg, ' + c1.value + ', ' + c2.value + ')';
      preview.style.background = css; out.textContent = 'background: ' + css + ';';
    };
    btns.append(btn('随机配色', () => { const r = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'); c1.value = r(); c2.value = r(); run(); }), copyBtn(() => out.textContent));
    [c1, c2, angle].forEach((el) => el.addEventListener('input', run));
    root.append(c1, c2, angle, preview, btns, out);
    run();
  };
})();
