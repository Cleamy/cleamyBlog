(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const DIGITS = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const UNITS = ['', '拾', '佰', '仟'];
  const SEC_UNITS = ['', '万', '亿'];
  window.__toolInit['money-upper'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.placeholder = '输入金额，如 1234.56';
    const out = mk('pre', 'tool-output');
    const convert = (numStr) => {
      const [intPart, decPart] = String(numStr).split('.');
      const int = String(Math.trunc(Math.abs(Number(numStr)))).replace(/\B(?=(\d{4})+(?!\d))/g, ',');
      let result = '';
      const groups = int ? int.split(',') : ['0'];
      let zeroPending = false;
      groups.forEach((g, gi) => {
        let groupOut = '';
        g.split('').reverse().forEach((d, di) => {
          const pos = g.length - 1 - di;
          if (d === '0') { if (groupOut) zeroPending = true; }
          else {
            groupOut = DIGITS[Number(d)] + UNITS[pos] + groupOut;
            zeroPending = false;
          }
        });
        if (groupOut) {
          result = groupOut + SEC_UNITS[groups.length - 1 - gi] + result;
        } else if (result && !zeroPending) {
          // 组全零，不输出
        }
        if (groupOut || (gi > 0 && result)) zeroPending = false;
      });
      result = result || DIGITS[0];
      const yuan = `${result}元`;
      const dec = decPart ? `${DIGITS[Number(decPart[0])]}角${Number(decPart[1] || 0) ? DIGITS[Number(decPart[1])] + '分' : '整'}` : '整';
      return (Number(numStr) < 0 ? '负' : '') + yuan + dec;
    };
    const run = () => {
      const v = inp.value.trim();
      if (!/^-?\d+(\.\d{1,2})?$/.test(v)) { out.textContent = v ? '⚠ 请输入合法金额（最多两位小数）' : '结果会显示在这里'; return; }
      out.textContent = convert(v);
    };
    inp.addEventListener('input', run);
    root.append(inp, out);
    run();
  };
})();
