(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['countdown'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.type = 'date';
    const out = mk('pre', 'tool-output');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const calc = () => {
      const v = inp.value;
      if (!v) { out.textContent = '结果会显示在这里'; return; }
      const target = new Date(v + 'T00:00:00');
      const diff = Math.round((target - today) / 86400000);
      if (diff === 0) { out.textContent = `今天就是 ${v}！`; return; }
      const dir = diff > 0 ? '距离' : '已过';
      out.textContent = `${v} ${dir} ${Math.abs(diff)} 天`;
    };
    inp.valueAsDate = new Date(Date.now() + 30 * 86400000);
    inp.addEventListener('change', calc);
    root.append(inp, out);
    calc();
  };
})();
