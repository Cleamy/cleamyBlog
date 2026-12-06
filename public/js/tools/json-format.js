(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['json-format'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 6;
    inp.placeholder = '粘贴要格式化或压缩的 JSON';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    const set = (text) => { out.textContent = text; out.dataset.ok = '1'; out.style.borderColor = ''; };
    const setErr = (msg) => { out.textContent = '⚠ ' + msg; out.dataset.ok = '0'; out.style.borderColor = 'var(--color-accent)'; };
    btns.append(
      mkBtn('格式化', () => {
        try { set(JSON.stringify(JSON.parse(inp.value), null, 2)); }
        catch (e) { setErr('解析失败：' + e.message); }
      }),
      mkBtn('压缩成一行', () => {
        try { set(JSON.stringify(JSON.parse(inp.value))); }
        catch (e) { setErr('解析失败：' + e.message); }
      }),
      copyBtn,
    );
    root.append(inp, btns, out);
  };
})();
