(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };
  const kb = (n) => (n / 1024).toFixed(1) + ' KB';

  window.__toolInit['image-compress'] = function (root) {
    root.textContent = '';
    const file = mk('input', 'tool-input'); file.type = 'file'; file.accept = 'image/*';
    const quality = mk('input'); quality.type = 'range'; quality.min = '10'; quality.max = '100'; quality.value = '70';
    const qv = mk('span', 'tool-hint', '70');
    const qrow = row('质量', quality); qrow.appendChild(qv);
    const maxW = mk('input', 'tool-input'); maxW.type = 'number'; maxW.value = '1600'; maxW.min = '0';
    const format = mk('select', 'tool-select');
    [['image/jpeg', 'JPEG'], ['image/webp', 'WebP'], ['image/png', 'PNG']].forEach(([v, t]) => { const o = mk('option', '', t); o.value = v; format.appendChild(o); });
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const preview = mk('img'); preview.alt = '压缩结果预览'; preview.style.cssText = 'max-width:100%;border-radius:var(--radius-card);border:1px solid var(--color-border);display:none;margin-bottom:.5rem';
    let blobUrl = '';

    function run() {
      qv.textContent = quality.value;
      const f = file.files && file.files[0];
      if (!f) { out.textContent = '选择一张图片开始压缩，全程在浏览器本地处理。'; return; }
      const img = new Image();
      img.onload = () => {
        let w = img.naturalWidth; let h = img.naturalHeight;
        const limit = Number(maxW.value);
        if (limit > 0 && w > limit) { h = Math.round(h * limit / w); w = limit; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob((blob) => {
          if (!blob) { out.textContent = '⚠ 该格式无法在当前浏览器输出'; return; }
          if (blobUrl) URL.revokeObjectURL(blobUrl);
          blobUrl = URL.createObjectURL(blob);
          preview.src = blobUrl; preview.style.display = '';
          const rate = ((1 - blob.size / f.size) * 100).toFixed(1);
          out.textContent =
            `原图：${f.name}\n` +
            `原始尺寸：${img.naturalWidth}×${img.naturalHeight}　${kb(f.size)}\n` +
            `输出尺寸：${w}×${h}　${kb(blob.size)}（${format.value}）\n` +
            `体积变化：${rate > 0 ? '减少 ' + rate + '%' : '增大 ' + Math.abs(rate) + '%'}`;
          const dl = btn('下载压缩图', () => {
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = f.name.replace(/\.[^.]+$/, '') + '-min.' + format.value.split('/')[1];
            a.click();
          });
          btns.querySelectorAll('[data-dl]').forEach((b) => b.remove());
          dl.dataset.dl = '1';
          btns.appendChild(dl);
        }, format.value, Number(quality.value) / 100);
      };
      img.onerror = () => { out.textContent = '⚠ 无法读取这张图片'; };
      img.src = URL.createObjectURL(f);
    }

    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    [file, quality, maxW, format].forEach((el) => el.addEventListener('input', run));
    root.append(file, qrow, row('最大宽度 px', maxW), row('输出格式', format), btns, preview, out);
    run();
  };
})();
