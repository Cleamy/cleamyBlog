(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const fmt = (n) => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  window.__toolInit['mortgage'] = function (root, kit) {
    root.textContent = '';
    const sel = mk('select', 'tool-select');
    sel.innerHTML = '<option value="equal-payment">等额本息</option><option value="equal-principal">等额本金</option>';
    const amt = mk('input', 'tool-input');
    amt.type = 'number'; amt.placeholder = '贷款总额（万元）'; amt.step = '0.1';
    const rate = mk('input', 'tool-input');
    rate.type = 'number'; rate.placeholder = '年利率（%，如 3.6）'; rate.step = '0.05';
    const years = mk('input', 'tool-input');
    years.type = 'number'; years.placeholder = '年限（年）'; years.step = '1';
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const run = () => {
      const P = Number(amt.value) * 10000;
      const annualRate = Number(rate.value) / 100;
      const n = Number(years.value) * 12;
      if (!P || !annualRate || !n) { out.textContent = '结果会显示在这里'; return; }
      const r = annualRate / 12;
      if (sel.value === 'equal-payment') {
        const m = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        const total = m * n;
        out.textContent =
          `方式：等额本息\n月供：${fmt(m)} 元\n总利息：${fmt(total - P)} 元\n总还款：${fmt(total)} 元\n首月月供与末月相同`;
      } else {
        const principal = P / n;
        const first = principal + P * r;
        const last = principal + principal * r;
        let total = 0;
        for (let i = 0; i < n; i++) total += principal + (P - principal * i) * r;
        out.textContent =
          `方式：等额本金\n首月月供：${fmt(first)} 元\n末月月供：${fmt(last)} 元\n每月递减：${fmt(P / n * r)} 元\n总利息：${fmt(total - P)} 元\n总还款：${fmt(total)} 元`;
      }
    };
    [amt, rate, years, sel].forEach((el) => el.addEventListener('input', run));
    root.append(sel, amt, rate, years, out);
    run();
  };
})();
