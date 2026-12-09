(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['date-calc'] = function (root) {
    root.textContent = '';
    const d1 = mk('input', 'tool-input'); d1.type = 'date';
    const d2 = mk('input', 'tool-input'); d2.type = 'date';
    const addN = mk('input', 'tool-input'); addN.type = 'number'; addN.value = '30'; addN.placeholder = '加减天数（负数往前）';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const fmt = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + '日一二三四五六'[d.getDay()];
    const run = () => {
      const lines = [];
      const a = d1.value ? new Date(d1.value + 'T00:00:00') : null;
      const b = d2.value ? new Date(d2.value + 'T00:00:00') : null;
      if (a && b) {
        const days = Math.round((b - a) / 86400000);
        lines.push('相差 ' + days + ' 天（约 ' + (days / 7).toFixed(1) + ' 周）');
        lines.push('相差 ' + (days / 30.44).toFixed(1) + ' 个月 / ' + (days / 365.25).toFixed(2) + ' 年');
      }
      if (a && addN.value !== '') {
        const n = Number(addN.value); const r = new Date(a.getTime() + n * 86400000);
        lines.push(fmt(a) + ' ' + (n >= 0 ? '+' : '') + n + ' 天 = ' + fmt(r));
      }
      out.textContent = lines.length ? lines.join('\n') : '选择日期开始计算';
    };
    btns.append(btn('今天', () => { const t = new Date(); d1.value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); run(); }), copyBtn(() => out.textContent));
    [d1, d2, addN].forEach((el) => el.addEventListener('input', run));
    root.append(d1, d2, addN, btns, out);
    run();
  };
})();
