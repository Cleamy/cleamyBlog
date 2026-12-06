(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['md-table'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 6;
    inp.placeholder = '每行一条记录，用 | 或 Tab 或逗号分隔各列\n例：语文|88\n数学|92';
    const alignSel = mk('select', 'tool-select');
    alignSel.innerHTML = '<option>---</option><option>:--</option><option>--:</option><option>:---</option>';
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制表格', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制表格', 1500); });
    const run = () => {
      const lines = inp.value.split('\n').filter((l) => l.trim());
      if (!lines.length) { out.textContent = '结果会显示在这里'; return; }
      const delim = lines[0].includes('|') ? '|' : lines[0].includes('\t') ? '\t' : ',';
      const rows = lines.map((l) => l.split(delim).map((c) => c.trim()));
      const cols = Math.max(...rows.map((r) => r.length));
      const widths = Array.from({ length: cols }, (_, i) => Math.max(...rows.map((r) => (r[i] || '').length)));
      const pad = (cell, w) => (' ' + (cell || '') + ' ').slice(0, w + 2);
      const header = widths.map((w, i) => pad(rows[0][i] || '', w)).join('|');
      const sep = widths.map((w) => '-'.repeat(w + 2)).join('|');
      const body = rows.slice(1).map((r) => widths.map((w, i) => pad(r[i] || '', w)).join('|')).join('\n');
      const align = alignSel.value;
      const aligned = lines.length > 1
        ? rows.slice(1).map((r) => widths.map((w, i) => {
            const c = r[i] || '';
            if (align === ':--') return padRight(c, w);
            if (align === '--:') return padLeft(c, w);
            return pad(c, w);
          }).join('|')).join('\n')
        : body;
      const padRight = (c, w) => (c + ' '.repeat(Math.max(0, w - c.length))).padEnd(w + 2, ' ');
      const padLeft = (c, w) => (' '.repeat(Math.max(0, w - c.length)) + c).padStart(w + 2, ' ');
      out.textContent = `${header}\n${sep}\n${aligned}`;
    };
    inp.addEventListener('input', run);
    root.append(inp, alignSel, out, copyBtn);
    run();
  };
})();
