(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['random-pick'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 5; inp.placeholder = '每行一个候选项';
    const n = mk('input', 'tool-input'); n.type = 'number'; n.min = '1'; n.value = '1'; n.placeholder = '抽几个';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const run = () => {
      const items = inp.value.split('\n').map((s) => s.trim()).filter(Boolean);
      if (!items.length) { out.textContent = '先填候选项'; return; }
      const k = Math.min(items.length, Math.max(1, Number(n.value) || 1));
      const pool = items.slice(); const picked = [];
      while (picked.length < k) picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      out.textContent = picked.join('\n');
    };
    btns.append(btn('🎲 抽一下', run), copyBtn(() => out.textContent));
    root.append(inp, n, btns, out);
  };
})();
