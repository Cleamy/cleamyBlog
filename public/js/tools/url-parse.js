(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['url-parse'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input'); inp.placeholder = 'https://example.com:8080/a/b?x=1&y=2#top';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const run = () => {
      const v = inp.value.trim();
      if (!v) { out.textContent = '结果会显示在这里'; return; }
      try {
        const u = new URL(v);
        const q = [...u.searchParams.entries()].map(([k, val]) => '  ' + k + ' = ' + val).join('\n');
        out.textContent = '协议：' + u.protocol + '\n主机：' + u.hostname + '\n端口：' + (u.port || '默认') + '\n路径：' + (u.pathname || '/') + '\n查询参数：\n' + (q || '  （无）') + '\n锚点：' + (u.hash || '（无）') + '\n来源：' + (u.origin || '');
      } catch (e) { out.textContent = '⚠ 无法解析：' + e.message; }
    };
    btns.append(btn('解析', run), copyBtn(() => out.textContent));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
  };
})();
