(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['case-convert'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 4; inp.placeholder = '每行一个单词或句子，支持中英文混合';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const words = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean);
    const maps = {
      'camelCase': (l) => l.map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join(''),
      'PascalCase': (l) => l.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(''),
      'snake_case': (l) => l.map((w) => w.toLowerCase()).join('_'),
      'kebab-case': (l) => l.map((w) => w.toLowerCase()).join('-'),
      'CONSTANT_CASE': (l) => l.map((w) => w.toUpperCase()).join('_'),
      'Train-Case': (l) => l.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('-'),
      '全小写': (l) => l.join(' ').toLowerCase(),
      '全大写': (l) => l.join(' ').toUpperCase(),
      '首字母大写': (l) => l.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' '),
    };
    const run = (fn) => { out.textContent = inp.value.split('\n').filter((l) => l.trim()).map((l) => fn(words(l))).join('\n') || '结果会显示在这里'; };
    Object.keys(maps).forEach((k) => btns.appendChild(btn(k, () => run(maps[k]))));
    btns.appendChild(copyBtn(() => out.textContent));
    inp.addEventListener('input', () => run(maps['camelCase']));
    root.append(inp, btns, out);
  };
})();
