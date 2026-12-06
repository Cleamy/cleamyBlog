(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['timestamp'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.type = 'text';
    inp.placeholder = '输入 Unix 时间戳，如 1700000000 或 1700000000000';
    const out = mk('pre', 'tool-output');
    const hint = mk('p', 'tool-hint');
    const calc = () => {
      const v = inp.value.trim();
      if (!v) { out.textContent = '结果会显示在这里'; hint.textContent = ''; return; }
      let n = Number(v);
      if (isNaN(n)) { out.textContent = '⚠ 请输入纯数字时间戳'; hint.textContent = ''; return; }
      if (Math.abs(n) > 1e12) n = Math.round(n / 1000);
      const d = new Date(Math.abs(n) < 1e12 ? n * 1000 : n);
      if (isNaN(d.getTime())) { out.textContent = '⚠ 无法解析'; return; }
      const iso = n < 0 ? '-' : '';
      const body = d.toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC');
      out.textContent = `${iso}${body}`;
      hint.textContent = '本地时间：' + d.toLocaleString('zh-CN');
    };
    inp.addEventListener('input', calc);
    root.append(inp, out, hint);
    const d = new Date();
    inp.value = Math.floor(d.getTime() / 1000);
    calc();
  };
})();
