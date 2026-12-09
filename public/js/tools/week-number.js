(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };
  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}（周${'日一二三四五六'[d.getDay()]}）`;

  window.__toolInit['week-number'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input'); inp.type = 'date';
    const d0 = new Date(); inp.value = `${d0.getFullYear()}-${pad(d0.getMonth() + 1)}-${pad(d0.getDate())}`;
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function isoWeek(d) {
      const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
      const day = t.getUTCDay() || 7;
      t.setUTCDate(t.getUTCDate() + 4 - day);
      const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
      const week = Math.ceil(((t - yearStart) / 86400000 + 1) / 7);
      return { week, year: t.getUTCFullYear() };
    }

    function run() {
      if (!inp.value) { out.textContent = '请选择日期'; return; }
      const [y, m, d] = inp.value.split('-').map(Number);
      const date = new Date(y, m - 1, d);
      const { week, year } = isoWeek(date);
      const dayOfYear = Math.round((date - new Date(y, 0, 0)) / 86400000);
      const quarter = Math.floor((m - 1) / 3) + 1;
      const day = date.getDay() || 7;
      const mon = new Date(date); mon.setDate(date.getDate() - (day - 1));
      const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
      out.textContent =
        `日期：${fmt(date)}\n` +
        `ISO 周数：${year} 年第 ${week} 周\n` +
        `年内第 ${dayOfYear} 天\n` +
        `季度：第 ${quarter} 季度\n` +
        `本周范围：${fmt(mon)} ~ ${fmt(sun)}\n` +
        `今天是周${'日一二三四五六'[date.getDay()]}`;
    }

    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    inp.addEventListener('input', run);
    root.append(row('日期', inp), btns, out);
    run();
  };
})();
