(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['percentage'] = function (root) {
    root.textContent = '';
    const mkRow = (label, ph) => { const wrap = mk('div', 'tool-row'); wrap.appendChild(mk('label', 'tool-label', label)); const i = mk('input', 'tool-input'); i.type = 'number'; i.placeholder = ph; wrap.appendChild(i); return { wrap, i }; };
    const a = mkRow('A（数值）', '如 200'); const b = mkRow('B（数值）', '如 15'); const c = mkRow('百分比 %', '如 20');
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const run = () => {
      const A = Number(a.i.value), B = Number(b.i.value), C = Number(c.i.value);
      const lines = [];
      if (isFinite(A) && isFinite(B) && B !== 0) lines.push('A 是 B 的 ' + ((A / B) * 100).toFixed(2) + '%');
      if (isFinite(A) && isFinite(B)) lines.push('A 比 B ' + (A >= B ? '多' : '少') + ' ' + Math.abs(((A - B) / B) * 100).toFixed(2) + '%');
      if (isFinite(A) && isFinite(C)) lines.push('A 的 ' + C + '% = ' + ((A * C) / 100).toFixed(4));
      if (isFinite(B) && isFinite(C) && C !== 0) lines.push('B 是 A 的 ' + C + '% → A = ' + ((B * 100) / C).toFixed(4));
      out.textContent = lines.length ? lines.join('\n') : '填任意两项即可计算';
    };
    btns.append(copyBtn(() => out.textContent));
    [a, b, c].forEach((r) => r.i.addEventListener('input', run));
    root.append(a.wrap, b.wrap, c.wrap, btns, out);
  };
})();
