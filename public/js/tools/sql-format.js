(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  const MAJOR = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'UNION ALL', 'UNION', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'CROSS JOIN', 'JOIN', 'ON'];
  const KEYWORDS = ['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'LIKE', 'BETWEEN', 'EXISTS', 'AS', 'DISTINCT', 'GROUP', 'BY', 'ORDER', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'CROSS', 'ON', 'UNION', 'ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'ASC', 'DESC', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'WITH', 'CREATE', 'TABLE', 'INDEX', 'DROP', 'ALTER', 'ADD', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES'];

  function tokenize(sql) {
    const tokens = [];
    const re = /'(?:[^']|'')*'|"(?:[^"]|"")*"|`[^`]*`|\s+|[(),;]|[^\s(),;'"`]+/g;
    let m;
    while ((m = re.exec(sql))) tokens.push(m[0]);
    return tokens;
  }

  function isSubquery(tokens, start) {
    let depth = 0;
    for (let i = start; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === '(') depth++;
      else if (t === ')') { depth--; if (depth === 0) return false; }
      else if (t.toUpperCase() === 'SELECT') return true;
    }
    return false;
  }

  function format(sql, upper) {
    const tokens = tokenize(sql);
    const out = [];
    const stack = [];
    let indent = 0;
    let line = '';
    let pendingSub = false;
    const flush = () => {
      if (line.trim()) {
        out.push('  '.repeat(indent) + line.trim());
        if (pendingSub) { indent++; pendingSub = false; }
      }
      line = '';
    };
    const kw = (t) => (upper ? t.toUpperCase() : t.toLowerCase());
    const inPlainParen = () => stack.some((s) => !s);
    const nextNonSpace = (i) => { let j = i + 1; while (j < tokens.length && /^\s+$/.test(tokens[j])) j++; return j; };
    const add = (t, idx) => {
      const nx = tokens[nextNonSpace(idx)];
      const noAfter = nx === ')' || nx === ',' || nx === ';';
      if (line && !line.endsWith(' ') && !line.endsWith('(')) line += ' ';
      line += t + (noAfter ? '' : ' ');
    };
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (/^\s+$/.test(t)) continue;
      if (t === '(') {
        if (isSubquery(tokens, i)) { line = line.trimEnd() + ' ('; pendingSub = true; stack.push(true); } else { line = line.trimEnd() + '('; stack.push(false); }
        continue;
      }
      if (t === ')') {
        const sub = stack.pop();
        if (sub) { flush(); indent = Math.max(0, indent - 1); line = ') '; } else line = line.trimEnd() + ') ';
        continue;
      }
      if (t === ',') {
        if (inPlainParen()) { line = line.trimEnd() + ', '; continue; }
        flush();
        out[out.length - 1] = (out[out.length - 1] || '') + ',';
        continue;
      }
      if (t === ';') { flush(); if (out.length) out[out.length - 1] += ';'; else out.push(';'); continue; }
      const j = nextNonSpace(i);
      const pair = (t + ' ' + (tokens[j] || '')).toUpperCase();
      if (MAJOR.includes(pair)) { flush(); line = kw(pair) + ' '; i = j; continue; }
      if (MAJOR.includes(t.toUpperCase())) { flush(); line = kw(t) + ' '; continue; }
      add(KEYWORDS.includes(t.toUpperCase()) ? kw(t) : t, i);
    }
    flush();
    return out.join('\n').replace(/[ \t]+$/gm, '');
  }

  window.__toolInit['sql-format'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 7;
    inp.value = "select u.id, u.name, count(o.id) as total from users u left join orders o on o.user_id = u.id where u.status = 'active' and o.amount > 100 group by u.id, u.name order by total desc limit 10;";
    inp.placeholder = '粘贴 SQL 语句';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const run = (upper) => { out.textContent = format(inp.value, upper); };
    btns.appendChild(btn('格式化（关键字大写）', () => run(true)));
    btns.appendChild(btn('格式化（关键字小写）', () => run(false)));
    btns.appendChild(btn('压缩为一行', () => { out.textContent = inp.value.replace(/\s+/g, ' ').trim(); }));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    inp.addEventListener('input', () => run(true));
    root.append(inp, btns, out);
    run(true);
  };
})();
