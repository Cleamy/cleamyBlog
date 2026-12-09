(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  window.__toolInit['line-tools'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 7;
    inp.placeholder = '每行一条内容，例如：\nbanana\napple\ncherry';
    const prefix = mk('input', 'tool-input'); prefix.placeholder = '前缀，如 - ';
    const suffix = mk('input', 'tool-input'); suffix.placeholder = '后缀，如 ;';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const lines = () => inp.value.replace(/\r\n?/g, '\n').split('\n');
    const apply = (arr) => { inp.value = arr.join('\n'); stat(); };
    const stat = () => {
      const arr = lines();
      const nonEmpty = arr.filter((l) => l.trim() !== '').length;
      const uniq = new Set(arr.map((l) => l.trim()).filter(Boolean)).size;
      out.textContent = `共 ${arr.length} 行，其中非空 ${nonEmpty} 行，去重后 ${uniq} 条。`;
    };

    const acts = [
      ['升序排序', () => apply(lines().sort((a, b) => a.localeCompare(b, 'zh-CN')))],
      ['降序排序', () => apply(lines().sort((a, b) => b.localeCompare(a, 'zh-CN')))],
      ['按长度排序', () => apply(lines().sort((a, b) => a.length - b.length))],
      ['反转顺序', () => apply(lines().reverse())],
      ['去除空行', () => apply(lines().filter((l) => l.trim() !== ''))],
      ['去重', () => apply([...new Set(lines())])],
      ['去首尾空格', () => apply(lines().map((l) => l.trim()))],
      ['添加行号', () => apply(lines().map((l, i) => `${i + 1}. ${l}`))],
      ['加前缀/后缀', () => apply(lines().map((l) => `${prefix.value}${l}${suffix.value}`))],
      ['转大写', () => apply(lines().map((l) => l.toUpperCase()))],
      ['转小写', () => apply(lines().map((l) => l.toLowerCase()))],
    ];
    acts.forEach(([text, fn]) => btns.appendChild(btn(text, fn)));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(inp.value)));

    inp.addEventListener('input', stat);
    root.append(inp, row('前缀', prefix), row('后缀', suffix), btns, out);
    stat();
  };
})();
