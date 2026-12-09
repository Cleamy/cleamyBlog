(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  const NAMES = { min: '分钟', hour: '小时', dom: '日期', mon: '月份', dow: '星期' };
  const DOW = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function match(field, value, min, max, names) {
    if (field === '*' || field === '?') return true;
    return field.split(',').some((part) => {
      let step = 1;
      const [range, s] = part.split('/');
      if (s) step = Number(s);
      let lo = min; let hi = max;
      if (range !== '*' && range !== '') {
        if (range.includes('-')) {
          const [a, b] = range.split('-');
          lo = names ? names.indexOf(a.toUpperCase()) : Number(a);
          hi = names ? names.indexOf(b.toUpperCase()) : Number(b);
          if (lo < 0) lo = Number(a);
          if (hi < 0) hi = Number(b);
        } else {
          const v = names && names.indexOf(range.toUpperCase()) >= 0 ? names.indexOf(range.toUpperCase()) : Number(range);
          lo = v; hi = step > 1 ? max : v;
        }
      }
      if (!isFinite(lo) || !isFinite(hi) || lo < min || hi > max || step <= 0) return false;
      if (value < lo || value > hi) return false;
      return (value - lo) % step === 0;
    });
  }

  function describe(field, min, max, names, unit) {
    if (field === '*') return '每' + unit;
    return field.split(',').map((part) => {
      const [range, step] = part.split('/');
      if (step) return `${range === '*' ? '每' + unit : range + unit}的第 ${step} 个`;
      if (range.includes('-')) return `${range.split('-').map((x) => (names ? names[Number.isNaN(Number(x)) ? names.indexOf(x.toUpperCase()) : Number(x)] : x)).join(' 到 ')}`;
      const v = names && names.indexOf(range.toUpperCase()) >= 0 ? names[names.indexOf(range.toUpperCase())] : range;
      return v + unit;
    }).join('、');
  }

  window.__toolInit['cron-parse'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input'); inp.value = '0 9 * * 1-5'; inp.placeholder = '5 位 Cron 表达式，如 0 9 * * 1-5';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const dowNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const pad = (n) => String(n).padStart(2, '0');
    const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}（${DOW[d.getDay()]}）`;

    function run() {
      const parts = inp.value.trim().split(/\s+/);
      if (parts.length !== 5) { out.textContent = '⚠ 需要 5 个字段：分 时 日 月 周，例如 0 9 * * 1-5'; return; }
      const [fmin, fhour, fdom, fmon, fdow] = parts;
      const lines = parts.map((f, i) => `${NAMES[Object.keys(NAMES)[i]]}：${describe(f, [0, 0, 1, 1, 0][i], [59, 23, 31, 12, 6][i], [null, null, null, null, dowNames][i], ['分', '点', '日', '月', ''][i])}`);
      const hits = [];
      const now = new Date();
      const cur = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes() + 1, 0, 0);
      const limit = 24 * 60 * 400;
      for (let i = 0; i < limit && hits.length < 5; i++) {
        const d = new Date(cur.getTime() + i * 60000);
        if (match(fmin, d.getMinutes(), 0, 59) &&
            match(fhour, d.getHours(), 0, 23) &&
            match(fdom, d.getDate(), 1, 31) &&
            match(fmon, d.getMonth() + 1, 1, 12) &&
            match(fdow, d.getDay(), 0, 6, dowNames)) hits.push(fmt(d));
      }
      out.textContent =
        `表达式：${inp.value.trim()}\n\n字段含义：\n${lines.join('\n')}\n\n` +
        (hits.length ? '接下来 5 次执行：\n' + hits.join('\n') : '未来一年内没有匹配的执行时间');
    }

    btns.appendChild(btn('解析', run));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    ['0 9 * * 1-5', '*/15 * * * *', '0 0 1 * *', '30 18 * * 5'].forEach((s) => btns.appendChild(btn(s, () => { inp.value = s; run(); })));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
    run();
  };
})();
