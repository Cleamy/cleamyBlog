(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  const hex2rgb = (hex) => { const h = hex.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  const rgb2hex = ([r, g, b]) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const rgb2hsl = ([r, g, b]) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b); const min = Math.min(r, g, b);
    let h = 0; let s = 0; const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  };
  const hsl2rgb = ([h, s, l]) => {
    h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  };

  window.__toolInit['color-palette'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input'); inp.value = '#9c6b4a'; inp.placeholder = '输入 HEX 颜色，如 #9c6b4a';
    const preview = mk('div', 'tool-color-preview');
    const swatches = mk('div'); swatches.style.cssText = 'display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.5rem';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function run() {
      const hex = inp.value.trim();
      if (!/^#?[0-9a-f]{6}$/i.test(hex)) { out.textContent = '⚠ 请输入 6 位 HEX 颜色'; swatches.textContent = ''; return; }
      const full = hex.startsWith('#') ? hex : '#' + hex;
      preview.style.background = full;
      const hsl = rgb2hsl(hex2rgb(full));
      const groups = [
        ['互补色', [hsl[0] + 180]],
        ['三角配色', [hsl[0] + 120, hsl[0] + 240]],
        ['类似色', [hsl[0] - 30, hsl[0] + 30]],
        ['分裂互补', [hsl[0] + 150, hsl[0] + 210]],
      ];
      const lines = [`主色：${full}　HSL(${Math.round(hsl[0])}, ${Math.round(hsl[1])}%, ${Math.round(hsl[2])}%)`, ''];
      swatches.textContent = '';
      const add = (label, color) => {
        const b = mk('button', 'tool-btn', color);
        b.style.cssText = `background:${color};color:#fff;border:1px solid var(--color-border);font-family:"JetBrains Mono",monospace;font-size:12px;padding:.5rem .7rem`;
        b.title = `${label} ${color}（点击复制）`;
        b.addEventListener('click', () => window.__toolKit.copy(color));
        swatches.appendChild(b);
        lines.push(`${label}：${color}`);
      };
      groups.forEach(([name, hues]) => {
        hues.forEach((h, i) => add(hues.length > 1 ? `${name} ${i + 1}` : name, rgb2hex(hsl2rgb([h, hsl[1], hsl[2]]))));
      });
      lines.push('');
      [90, 75, 60, 45, 30, 18].forEach((l) => add(`明度 ${l}%`, rgb2hex(hsl2rgb([hsl[0], hsl[1], l]))));
      out.textContent = lines.join('\n');
    }

    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    inp.addEventListener('input', run);
    root.append(inp, preview, swatches, btns, out);
    run();
  };
})();
