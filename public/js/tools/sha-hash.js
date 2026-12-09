(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['sha-hash'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 3; inp.placeholder = '输入要计算哈希的文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
    async function run(algo) {
      if (!window.crypto || !crypto.subtle) { out.textContent = '⚠ 当前环境不支持 Web Crypto（需要 https 或 localhost）'; return; }
      const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(inp.value));
      out.textContent = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    algos.forEach((a) => btns.appendChild(btn(a, () => run(a))));
    btns.appendChild(btn('全部', async () => {
      const lines = [];
      for (const a of algos) {
        if (!window.crypto || !crypto.subtle) { lines.push('⚠ 当前环境不支持 Web Crypto'); break; }
        const buf = await crypto.subtle.digest(a, new TextEncoder().encode(inp.value));
        lines.push(a + '：' + Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join(''));
      }
      out.textContent = lines.join('\n');
    }));
    btns.appendChild(copyBtn(() => out.textContent));
    inp.addEventListener('input', () => run('SHA-256'));
    root.append(inp, btns, out);
  };
})();
