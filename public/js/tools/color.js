(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const hex2rgb = (hex) => {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  };
  const rgb2hsl = ([r, g, b]) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h /= 6;
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  };
  window.__toolInit['color'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.value = '#9c6b4a';
    inp.placeholder = '输入 HEX，如 #9c6b4a';
    const preview = mk('div', 'tool-color-preview');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const run = () => {
      const hex = inp.value.trim();
      if (!/^#?[0-9a-f]{6}$/i.test(hex)) { out.textContent = '⚠ 请输入 6 位 HEX 颜色（可带 #）'; preview.style.background = 'transparent'; return; }
      const rgb = hex2rgb(hex);
      const hsl = rgb2hsl(rgb);
      const full = hex.startsWith('#') ? hex : '#' + hex;
      preview.style.background = full;
      out.textContent =
        `HEX：${full}\nRGB：rgb(${rgb.join(', ')})\nHSL：hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`;
    };
    inp.addEventListener('input', run);
    root.append(inp, preview, out);
    run();
  };
})();
