(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['box-shadow'] = function (root) {
    root.textContent = '';
    const mkRange = (label, min, max, val) => { const w = mk('div', 'tool-row'); w.appendChild(mk('label', 'tool-label', label)); const i = mk('input', 'tool-input'); i.type = 'range'; i.min = min; i.max = max; i.value = val; w.appendChild(i); return { w, i }; };
    const x = mkRange('水平偏移', -50, 50, 0); const y = mkRange('垂直偏移', -50, 50, 8);
    const blur = mkRange('模糊', 0, 80, 24); const spread = mkRange('扩散', -30, 30, 0);
    const alpha = mkRange('不透明度', 0, 100, 18);
    const preview = mk('div'); preview.style.cssText = 'height:80px;border-radius:10px;background:var(--color-surface);border:1px solid var(--color-border);margin:.75rem 0';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const run = () => {
      const css = 'box-shadow: ' + x.i.value + 'px ' + y.i.value + 'px ' + blur.i.value + 'px ' + spread.i.value + 'px rgba(0, 0, 0, ' + (alpha.i.value / 100).toFixed(2) + ');';
      preview.style.boxShadow = css.replace('box-shadow: ', '').replace(';', '');
      out.textContent = css;
    };
    btns.append(copyBtn(() => out.textContent));
    [x, y, blur, spread, alpha].forEach((r) => r.i.addEventListener('input', run));
    root.append(x.w, y.w, blur.w, spread.w, alpha.w, preview, btns, out);
    run();
  };
})();
