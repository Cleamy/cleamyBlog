(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['unit-convert'] = function (root) {
    root.textContent = '';
    const GROUPS = {
      长度: { 米: 1, 千米: 1000, 厘米: 0.01, 毫米: 0.001, 英里: 1609.344, 码: 0.9144, 英尺: 0.3048, 英寸: 0.0254, 海里: 1852 },
      重量: { 千克: 1, 克: 0.001, 毫克: 0.000001, 吨: 1000, 磅: 0.45359237, 盎司: 0.028349523 },
      面积: { 平方米: 1, 平方千米: 1000000, 公顷: 10000, 平方英尺: 0.09290304, 平方英里: 2589988.11, 亩: 666.6667 },
      体积: { 升: 1, 毫升: 0.001, 立方米: 1000, 加仑: 3.785411784, 品脱: 0.473176473, 立方英寸: 0.016387064 },
      数据量: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
      温度: null,
    };
    const group = mk('select', 'tool-select'); Object.keys(GROUPS).forEach((g) => { const o = mk('option', '', g); o.value = g; group.appendChild(o); });
    const val = mk('input', 'tool-input'); val.type = 'number'; val.value = '1'; val.placeholder = '数值';
    const from = mk('select', 'tool-select'); const to = mk('select', 'tool-select');
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    function fill() {
      const g = group.value; from.textContent = ''; to.textContent = '';
      const keys = g === '温度' ? ['摄氏度', '华氏度', '开尔文'] : Object.keys(GROUPS[g]);
      keys.forEach((k, i) => { const a = mk('option', '', k); a.value = k; from.appendChild(a); const b = mk('option', '', k); b.value = k; if (i === 1) b.selected = true; to.appendChild(b); });
      run();
    }
    function run() {
      const n = Number(val.value); const g = group.value;
      if (!isFinite(n)) { out.textContent = '请输入数字'; return; }
      if (g === '温度') {
        const c = from.value === '摄氏度' ? n : from.value === '华氏度' ? (n - 32) * 5 / 9 : n - 273.15;
        const r = to.value === '摄氏度' ? c : to.value === '华氏度' ? c * 9 / 5 + 32 : c + 273.15;
        out.textContent = n + ' ' + from.value + ' = ' + Number(r.toFixed(4)) + ' ' + to.value;
        return;
      }
      const base = n * GROUPS[g][from.value];
      const r = base / GROUPS[g][to.value];
      out.textContent = n + ' ' + from.value + ' = ' + Number(r.toPrecision(10)) + ' ' + to.value;
    }
    btns.append(btn('交换单位', () => { const t = from.value; from.value = to.value; to.value = t; run(); }), copyBtn(() => out.textContent));
    [group, val, from, to].forEach((el) => el.addEventListener('input', () => (el === group ? fill() : run())));
    root.append(group, val, from, to, btns, out);
    fill();
  };
})();
