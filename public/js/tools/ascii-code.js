(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['ascii-code'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input'); inp.placeholder = '输入字符或数字，如 A / 65 / 中';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const run = () => {
      const v = inp.value.trim();
      if (!v) { out.textContent = '输入字符查看编码；输入数字查看对应字符'; return; }
      if (/^\d+$/.test(v)) {
        const n = Number(v);
        out.textContent = '十进制 ' + n + '\n十六进制 0x' + n.toString(16).toUpperCase() + '\n二进制 ' + n.toString(2) + '\n字符 ' + (n >= 32 && n < 127 ? String.fromCharCode(n) : '（不可见或超出 ASCII）');
      } else {
        out.textContent = Array.from(v).map((ch) => { const c = ch.codePointAt(0); return ch + '  十进制 ' + c + '  十六进制 U+' + c.toString(16).toUpperCase().padStart(4, '0') + '  HTML &#' + c + ';'; }).join('\n');
      }
    };
    btns.append(copyBtn(() => out.textContent));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
  };
})();
