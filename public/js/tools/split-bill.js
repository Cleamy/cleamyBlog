(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  window.__toolInit['split-bill'] = function (root) {
    root.textContent = '';
    const total = mk('input', 'tool-input'); total.type = 'number'; total.value = '268'; total.min = '0';
    const people = mk('input', 'tool-input'); people.type = 'number'; people.value = '4'; people.min = '1';
    const tip = mk('input', 'tool-input'); tip.type = 'number'; tip.value = '0'; tip.min = '0'; tip.max = '100';
    const extra = mk('textarea', 'tool-input'); extra.rows = 3;
    extra.placeholder = '不参与均摊的金额，每行一条，格式：名称 金额\n例如：酒水 120';
    const round = mk('select', 'tool-select');
    [['none', '不取整'], ['up', '向上取整到元'], ['yuan', '四舍五入到元'], ['jiao', '四舍五入到角']].forEach(([v, t]) => { const o = mk('option', '', t); o.value = v; round.appendChild(o); });
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function run() {
      const t = Number(total.value); const n = Math.floor(Number(people.value));
      if (!isFinite(t) || t < 0) { out.textContent = '请输入总金额'; return; }
      if (!n || n < 1) { out.textContent = '人数至少为 1'; return; }
      const tipRate = Number(tip.value) || 0;
      const extras = extra.value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
        const m = l.match(/^(.*?)[\s:：]+([\d.]+)$/);
        return m ? { name: m[1].trim(), amount: Number(m[2]) } : null;
      }).filter(Boolean);
      const extraSum = extras.reduce((s, e) => s + e.amount, 0);
      const base = t - extraSum;
      if (base < 0) { out.textContent = '不参与均摊的金额已超过总金额'; return; }
      const withTip = base * (1 + tipRate / 100);
      let each = withTip / n;
      if (round.value === 'up') each = Math.ceil(each);
      else if (round.value === 'yuan') each = Math.round(each);
      else if (round.value === 'jiao') each = Math.round(each * 10) / 10;
      const collected = each * n + extraSum;
      const lines = [
        `总金额：${t.toFixed(2)}`,
        `不参与均摊：${extraSum.toFixed(2)}`,
        `均摊基数：${base.toFixed(2)}${tipRate ? `（含小费 ${tipRate}%，合计 ${withTip.toFixed(2)}）` : ''}`,
        `人数：${n}`,
        '',
        `每人应付：${each.toFixed(2)}`,
        `实际收齐：${(collected).toFixed(2)}`,
      ];
      if (extras.length) {
        lines.push('', '单独结算：');
        extras.forEach((e) => lines.push(`  ${e.name}：${e.amount.toFixed(2)}`));
      }
      out.textContent = lines.join('\n');
    }

    btns.appendChild(btn('计算', run));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    [total, people, tip, extra, round].forEach((el) => el.addEventListener('input', run));
    root.append(row('总金额', total), row('人数', people), row('小费 %', tip), row('取整方式', round), row('单独结算', extra), btns, out);
    run();
  };
})();
