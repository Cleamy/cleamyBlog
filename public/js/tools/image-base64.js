(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['image-base64'] = function (root) {
    root.textContent = '';
    const file = mk('input', 'tool-input'); file.type = 'file'; file.accept = 'image/*';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output'); const img = mk('img');
    img.style.cssText = 'max-width:100%;max-height:180px;border-radius:8px;display:none;margin:.5rem 0';
    const run = () => {
      const f = file.files && file.files[0];
      if (!f) { out.textContent = '选择一张图片（全部在本地处理，不上传）'; return; }
      const r = new FileReader();
      r.onload = () => { img.src = r.result; img.style.display = 'block'; out.textContent = r.result; };
      r.readAsDataURL(f);
    };
    btns.append(copyBtn(() => out.textContent), btn('复制 Markdown', () => { window.__toolKit.copy('![' + ((file.files[0] || {}).name || '图片') + '](' + out.textContent + ')'); }));
    file.addEventListener('change', run);
    root.append(file, img, btns, out);
  };
})();
