(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['image-resize'] = function (root) {
    root.textContent = '';
    const file = mk('input', 'tool-input'); file.type = 'file'; file.accept = 'image/*';
    const scale = mk('input', 'tool-input'); scale.type = 'range'; scale.min = '10'; scale.max = '100'; scale.value = '60';
    const quality = mk('input', 'tool-input'); quality.type = 'range'; quality.min = '10'; quality.max = '100'; quality.value = '80';
    const info = mk('pre', 'tool-output'); const img = mk('img');
    img.style.cssText = 'max-width:100%;max-height:200px;border-radius:8px;display:none;margin:.5rem 0';
    const link = mk('a', 'tool-btn', '下载压缩后的图片'); link.style.display = 'none';
    let src = null;
    const run = () => {
      if (!src) return;
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(src.width * scale.value / 100));
      cv.height = Math.max(1, Math.round(src.height * scale.value / 100));
      cv.getContext('2d').drawImage(src, 0, 0, cv.width, cv.height);
      cv.toBlob((blob) => {
        if (!blob) { info.textContent = '⚠ 处理失败'; return; }
        link.href = URL.createObjectURL(blob); link.download = 'resized.jpg'; link.style.display = '';
        info.textContent = '原始：' + src.width + ' × ' + src.height + '\n输出：' + cv.width + ' × ' + cv.height + '\n大小：' + (blob.size / 1024).toFixed(1) + ' KB';
      }, 'image/jpeg', quality.value / 100);
    };
    file.addEventListener('change', () => {
      const f = file.files && file.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { src = new Image(); src.onload = () => { img.src = r.result; img.style.display = 'block'; run(); }; src.src = r.result; };
      r.readAsDataURL(f);
    });
    [scale, quality].forEach((el) => el.addEventListener('input', run));
    root.append(file, scale, quality, img, info, link);
  };
})();
