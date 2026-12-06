(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['regex-test'] = function (root) {
    root.textContent = '';
    const pat = mk('input', 'tool-input');
    pat.placeholder = '输入正则表达式，如 \\d+';
    const flags = mk('input', 'tool-input');
    flags.value = 'g';
    flags.placeholder = '标志位，如 gi';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 4;
    inp.placeholder = '输入要匹配的文本';
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const run = () => {
      let re;
      try { re = new RegExp(pat.value, flags.value); }
      catch (e) { out.textContent = '⚠ 正则语法错误：' + e.message; return; }
      const groups = [];
      let m;
      let count = 0;
      while ((m = re.exec(inp.value)) !== null) {
        groups.push(m[0]);
        count++;
        if (m.index === re.lastIndex) re.lastIndex++;
        if (count > 99) break;
      }
      out.textContent = groups.length ? `命中 ${count} 次：\n${groups.join('\n')}` : '无匹配';
    };
    [pat, flags, inp].forEach((el) => el.addEventListener('input', run));
    root.append(pat, flags, inp, out);
    run();
  };
})();
