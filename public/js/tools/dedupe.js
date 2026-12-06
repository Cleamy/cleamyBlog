(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['dedupe'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 6;
    inp.placeholder = '每行一条，去重 / 排序 / 去空行';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    const run = (mode) => {
      const lines = inp.value.split('\n');
      let result;
      if (mode === 'sort') {
        const sorted = [...new Set(lines)].filter((l) => l.trim());
        result = [...sorted].sort((a, b) => a.localeCompare(b, 'zh')).join('\n');
        if (sorted.length !== [...new Set(lines.filter((l) => l.trim()))].length) { /* noop */ }
      } else if (mode === 'nosort') {
        result = [...new Set(lines)].join('\n');
      } else if (mode === 'alldel') {
        result = lines.filter((l) => l.trim()).join('\n');
      } else {
        result = [...new Set(lines.map((l) => mode === 'lower' ? l.toLowerCase() : mode === 'upper' ? l.toUpperCase() : l))].join('\n');
      }
      out.textContent = result || '（空）';
    };
    btns.append(
      mkBtn('去重（保序）', () => run('nosort')),
      mkBtn('去重 + 排序', () => run('sort')),
      mkBtn('去空行', () => run('alldel')),
      mkBtn('转小写', () => run('lower')),
      mkBtn('转大写', () => run('upper')),
      copyBtn,
    );
    root.append(inp, btns, out);
  };
})();
