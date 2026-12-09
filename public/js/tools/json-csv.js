(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['json-csv'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 6; inp.placeholder = '粘贴 JSON 数组，或 CSV 文本';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const esc = (v) => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const toCsv = () => {
      try {
        const data = JSON.parse(inp.value);
        const rows = Array.isArray(data) ? data : [data];
        const keys = [...new Set(rows.flatMap((r) => Object.keys(r || {})))];
        out.textContent = [keys.join(','), ...rows.map((r) => keys.map((k) => esc(r ? r[k] : '')).join(','))].join('\n');
      } catch (e) { out.textContent = '⚠ JSON 解析失败：' + e.message; }
    };
    const toJson = () => {
      const lines = inp.value.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) { out.textContent = '⚠ 至少需要表头和一行数据'; return; }
      const split = (line) => { const res = []; let cur = '', q = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (ch === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; } else if (ch === ',' && !q) { res.push(cur); cur = ''; } else cur += ch; } res.push(cur); return res; };
      const head = split(lines[0]);
      const data = lines.slice(1).map((l) => { const v = split(l); const o = {}; head.forEach((h, i) => (o[h] = v[i] ?? '')); return o; });
      out.textContent = JSON.stringify(data, null, 2);
    };
    btns.append(btn('JSON → CSV', toCsv), btn('CSV → JSON', toJson), copyBtn(() => out.textContent));
    root.append(inp, btns, out);
  };
})();
