(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const NAMED = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', ' ': '&nbsp;' };
  const UNESC = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
  window.__toolInit['html-entity'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 4;
    inp.placeholder = '输入要转义或反转义的文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    btns.append(
      mkBtn('转义 HTML', () => { out.textContent = [...inp.value].map((c) => NAMED[c] || c).join(''); }),
      mkBtn('反转义 HTML', () => {
        out.textContent = inp.value.replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (m) => UNESC[m] || m);
      }),
      copyBtn,
    );
    root.append(inp, btns, out);
  };
})();
