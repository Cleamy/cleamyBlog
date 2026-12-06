(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['wordcount'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 6;
    inp.placeholder = '粘贴要统计的文本';
    const out = mk('pre', 'tool-output');
    const calc = () => {
      const t = inp.value;
      if (!t) { out.textContent = '结果会显示在这里'; return; }
      const zh = (t.match(/[一-龥]/g) || []).length;
      const enWords = (t.match(/[a-zA-Z]+/g) || []).length;
      const chars = t.length;
      const lines = t.split('\n');
      const paras = t.split(/\n\s*\n/).filter((p) => p.trim()).length;
      const minutes = Math.max(1, Math.ceil(zh / 300 + enWords / 200));
      out.textContent =
        `字符数：${chars}\n中文字数：${zh}\n英文单词：${enWords}\n行数：${lines.length}\n段落数：${paras}\n估算阅读：约 ${minutes} 分钟`;
    };
    inp.addEventListener('input', calc);
    root.append(inp, out);
    calc();
  };
})();
