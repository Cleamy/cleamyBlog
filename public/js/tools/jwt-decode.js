(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['jwt-decode'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 4; inp.placeholder = '粘贴 JWT（形如 xxxxx.yyyyy.zzzzz）';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const dec = (s) => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return decodeURIComponent(Array.from(b).map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')); };
    const run = () => {
      const parts = inp.value.trim().split('.');
      if (parts.length < 2) { out.textContent = '⚠ 不是有效的 JWT（至少需要 header.payload）'; return; }
      try {
        const header = JSON.parse(dec(parts[0]));
        const payload = JSON.parse(dec(parts[1]));
        let exp = '';
        if (payload.exp) exp = '\n\n过期时间：' + new Date(payload.exp * 1000).toLocaleString() + (payload.exp * 1000 < Date.now() ? '（已过期）' : '（未过期）');
        out.textContent = 'Header：\n' + JSON.stringify(header, null, 2) + '\n\nPayload：\n' + JSON.stringify(payload, null, 2) + exp;
      } catch (e) { out.textContent = '⚠ 解析失败：' + e.message; }
    };
    btns.append(btn('解析', run), copyBtn(() => out.textContent));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
  };
})();
