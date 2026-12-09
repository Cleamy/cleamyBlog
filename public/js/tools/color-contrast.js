(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['color-contrast'] = function (root) {
    root.textContent = '';
    const fg = mk('input', 'tool-input'); fg.type = 'color'; fg.value = '#3b2f25';
    const bg = mk('input', 'tool-input'); bg.type = 'color'; bg.value = '#fdfbf4';
    const preview = mk('div'); preview.style.cssText = 'padding:1rem;border-radius:10px;border:1px solid var(--color-border);margin:.5rem 0;font-size:15px';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const run = () => {
      const a = lum(fg.value), b = lum(bg.value);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      preview.style.background = bg.value; preview.style.color = fg.value; preview.textContent = '对比度示例文字 Aa 123';
      out.textContent = '对比度：' + ratio.toFixed(2) + ':1\n正文 AA（4.5）：' + (ratio >= 4.5 ? '通过' : '不通过') + '\n大字 AA（3.0）：' + (ratio >= 3 ? '通过' : '不通过') + '\nAAA（7.0）：' + (ratio >= 7 ? '通过' : '不通过');
    };
    btns.append(btn('互换颜色', () => { const t = fg.value; fg.value = bg.value; bg.value = t; run(); }), copyBtn(() => out.textContent));
    [fg, bg].forEach((el) => el.addEventListener('input', run));
    root.append(fg, bg, preview, btns, out);
    run();
  };
})();
