(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['password-gen'] = function (root, kit) {
    root.textContent = '';
    const len = mk('input', 'tool-input');
    len.type = 'number'; len.value = 16; len.min = 4; len.max = 64;
    const opts = mk('div', 'tool-opts');
    const mkOpt = (label, key, def) => {
      const b = mk('button', 'tool-btn', label);
      b.dataset.key = key; b.dataset.on = def ? '1' : '0';
      b.addEventListener('click', () => { b.dataset.on = b.dataset.on === '1' ? '0' : '1'; run(); });
      return b;
    };
    const upper = mkOpt('大写 A-Z', 'upper', true);
    const lower = mkOpt('小写 a-z', 'lower', true);
    const digit = mkOpt('数字 0-9', 'digit', true);
    const sym = mkOpt('符号 !@#', 'sym', true);
    const out = mk('pre', 'tool-output');
    out.style.wordBreak = 'break-all';
    const copyBtn = mk('button', 'tool-btn', '复制密码');
    copyBtn.addEventListener('click', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制密码', 1500); });
    const run = () => {
      let pool = '';
      if (upper.dataset.on === '1') pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (lower.dataset.on === '1') pool += 'abcdefghijklmnopqrstuvwxyz';
      if (digit.dataset.on === '1') pool += '0123456789';
      if (sym.dataset.on === '1') pool += '!@#$%^&*()-_=+[]{};:,.?';
      if (!pool) { out.textContent = '⚠ 请至少选择一种字符类型'; return; }
      const n = Math.max(4, Math.min(64, Number(len.value) || 16));
      const arr = new Uint32Array(n);
      crypto.getRandomValues(arr);
      out.textContent = Array.from(arr, (x) => pool[x % pool.length]).join('');
    };
    len.addEventListener('input', run);
    root.append(len, mk('div', 'tool-btns', ''), upper, lower, digit, sym, out, copyBtn);
    run();
  };
})();
