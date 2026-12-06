(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['base64'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 4;
    inp.placeholder = '输入要编码或解码的文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    out.style.wordBreak = 'break-all';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    const encode = () => {
      try { out.textContent = btoa(unescape(encodeURIComponent(inp.value))); }
      catch (e) { out.textContent = '⚠ 编码失败：' + e.message; }
    };
    const decode = () => {
      try { out.textContent = decodeURIComponent(escape(atob(inp.value.trim()))); }
      catch (e) { out.textContent = '⚠ 解码失败：输入不是有效的 Base64'; }
    };
    btns.append(mkBtn('编码 → Base64', encode), mkBtn('← 解码', decode), copyBtn);
    root.append(inp, btns, out);
  };
})();
