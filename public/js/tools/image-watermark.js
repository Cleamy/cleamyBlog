(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  const POS = { '右下': [1, 1], '左下': [0, 1], '右上': [1, 0], '左上': [0, 0], '居中': [0.5, 0.5] };

  window.__toolInit['image-watermark'] = function (root) {
    root.textContent = '';
    const file = mk('input', 'tool-input'); file.type = 'file'; file.accept = 'image/*';
    const text = mk('input', 'tool-input'); text.value = 'Cleamy'; text.placeholder = '水印文字';
    const size = mk('input', 'tool-input'); size.type = 'number'; size.value = '32'; size.min = '8';
    const opacity = mk('input'); opacity.type = 'range'; opacity.min = '10'; opacity.max = '100'; opacity.value = '60';
    const ov = mk('span', 'tool-hint', '60');
    const orow = row('不透明度', opacity); orow.appendChild(ov);
    const pos = mk('select', 'tool-select');
    Object.keys(POS).forEach((p) => { const o = mk('option', '', p); o.value = p; pos.appendChild(o); });
    const color = mk('input', 'tool-input'); color.type = 'color'; color.value = '#ffffff';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const preview = mk('img'); preview.alt = '水印预览'; preview.style.cssText = 'max-width:100%;border-radius:var(--radius-card);border:1px solid var(--color-border);display:none;margin-bottom:.5rem';
    let url = '';

    function run() {
      ov.textContent = opacity.value;
      const f = file.files && file.files[0];
      if (!f) { out.textContent = '选择一张图片，水印在浏览器本地绘制。'; return; }
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const px = Number(size.value) * (img.naturalWidth / 800 > 1 ? img.naturalWidth / 800 : 1);
        ctx.font = `600 ${Math.round(px)}px sans-serif`;
        ctx.globalAlpha = Number(opacity.value) / 100;
        ctx.fillStyle = color.value;
        ctx.shadowColor = 'rgba(0,0,0,.35)';
        ctx.shadowBlur = Math.round(px / 8);
        const w = ctx.measureText(text.value).width;
        const [ax, ay] = POS[pos.value];
        const margin = Math.round(px * 0.6);
        const x = ax === 1 ? canvas.width - w - margin : ax === 0 ? margin : (canvas.width - w) / 2;
        const y = ay === 1 ? canvas.height - margin : ay === 0 ? margin + px : canvas.height / 2;
        ctx.fillText(text.value, x, y);
        if (url) URL.revokeObjectURL(url);
        canvas.toBlob((blob) => {
          if (!blob) { out.textContent = '⚠ 导出失败'; return; }
          url = URL.createObjectURL(blob);
          preview.src = url; preview.style.display = '';
          out.textContent = `原图：${f.name}（${img.naturalWidth}×${img.naturalHeight}）\n水印：${text.value || '（空）'} · ${pos.value} · ${opacity.value}% · ${Math.round(px)}px\n输出：${(blob.size / 1024).toFixed(1)} KB`;
          const dl = btn('下载图片', () => {
            const a = document.createElement('a');
            a.href = url;
            a.download = f.name.replace(/\.[^.]+$/, '') + '-watermark.png';
            a.click();
          });
          btns.querySelectorAll('[data-dl]').forEach((b) => b.remove());
          dl.dataset.dl = '1';
          btns.appendChild(dl);
        }, 'image/png');
      };
      img.onerror = () => { out.textContent = '⚠ 无法读取这张图片'; };
      img.src = URL.createObjectURL(f);
    }

    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    [file, text, size, opacity, pos, color].forEach((el) => el.addEventListener('input', run));
    root.append(file, row('水印文字', text), row('字号 px', size), orow, row('位置', pos), row('颜色', color), btns, preview, out);
    run();
  };
})();
