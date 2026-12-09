(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['uuid-gen'] = function (root) {
    root.textContent = '';
    const count = mk('input', 'tool-input'); count.type = 'number'; count.min = '1'; count.max = '100'; count.value = '5';
    const upper = mk('label', '', ''); const cb = mk('input'); cb.type = 'checkbox'; upper.append(cb, mk('span', '', ' 大写'));
    const hy = mk('label', '', ''); const cb2 = mk('input'); cb2.type = 'checkbox'; cb2.checked = true; hy.append(cb2, mk('span', '', ' 保留连字符'));
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16); }));
    const run = () => {
      const n = Math.min(100, Math.max(1, Number(count.value) || 1));
      const list = Array.from({ length: n }, uuid).map((u) => { let s = u; if (!cb2.checked) s = s.replace(/-/g, ''); if (cb.checked) s = s.toUpperCase(); return s; });
      out.textContent = list.join('\n');
    };
    btns.append(btn('生成 UUID', run), btn('生成 ULID', () => {
      const t = Date.now(); const rand = Array.from({ length: 16 }, () => '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[Math.floor(Math.random() * 32)]).join('');
      out.textContent = t.toString(32).toUpperCase().padStart(10, '0') + rand;
    }), copyBtn(() => out.textContent));
    [count, cb, cb2].forEach((el) => el.addEventListener('input', run));
    root.append(count, upper, hy, btns, out);
    run();
  };
})();
