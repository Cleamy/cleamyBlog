(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };
  const today = () => new Date().toISOString().slice(0, 10);

  window.__toolInit['workday-calc'] = function (root) {
    root.textContent = '';
    const start = mk('input', 'tool-input'); start.type = 'date'; start.value = today();
    const end = mk('input', 'tool-input'); end.type = 'date'; end.value = today();
    const holidays = mk('textarea', 'tool-input'); holidays.rows = 2;
    holidays.placeholder = '额外要排除的日期，每行或用空格分隔，格式 2026-01-01';
    const skip = mk('input'); skip.type = 'checkbox'; skip.checked = true;
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

    function run() {
      if (!start.value || !end.value) { out.textContent = '请选择开始和结束日期'; return; }
      const a = parse(start.value); const b = parse(end.value);
      if (a > b) { out.textContent = '开始日期不能晚于结束日期'; return; }
      const extra = new Set((holidays.value.match(/\d{4}-\d{2}-\d{2}/g) || []));
      let days = 0, workdays = 0, weekends = 0, holidayHits = 0;
      const cur = new Date(a);
      while (cur <= b) {
        days++;
        const wd = cur.getDay();
        const key = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
        const isExtra = extra.has(key);
        if (isExtra) holidayHits++;
        if (wd === 0 || wd === 6) weekends++;
        else if (skip.checked && !isExtra) workdays++;
        cur.setDate(cur.getDate() + 1);
      }
      out.textContent =
        `自然日：${days} 天\n` +
        `周末：${weekends} 天\n` +
        `额外排除的日期命中：${holidayHits} 天\n` +
        `工作日：${workdays} 天` +
        (skip.checked ? '' : '\n（未勾选“排除周末”，工作日按自然日计）');
    }

    btns.appendChild(btn('计算', run));
    btns.appendChild(btn('复制结果', () => {
      window.__toolKit.copy(out.textContent);
      out.textContent += '\n\n（已复制到剪贴板）';
    }));
    [start, end, holidays, skip].forEach((el) => el.addEventListener('input', run));
    root.append(row('开始日期', start), row('结束日期', end), row('排除日期', holidays), row('排除周末', skip), btns, out);
    run();
  };
})();
