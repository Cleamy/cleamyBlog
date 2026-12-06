(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['radix'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.placeholder = '输入数值，如 255 或 0xFF 或 0b1010';
    const out = mk('pre', 'tool-output');
    const parse = (v) => {
      v = v.trim().replace(/^0x/i, '0x').replace(/^0b/i, '0b');
      if (/^-?0x[0-9a-f]+$/i.test(v) || /^-?[0-9]+$/.test(v)) return parseInt(v, /x/i.test(v) ? 16 : /b/i.test(v) ? 2 : 10);
      return NaN;
    };
    const run = () => {
      const n = parse(inp.value);
      if (isNaN(n)) { out.textContent = inp.value ? '⚠ 无法解析，支持十进制、0x 十六进制、0b 二进制' : '结果会显示在这里'; return; }
      const num = BigInt(n);
      out.textContent =
        `二进制：${num.toString(2)}\n八进制：${num.toString(8)}\n十进制：${num.toString(10)}\n十六进制：0x${num.toString(16)}`;
    };
    inp.addEventListener('input', run);
    root.append(inp, out);
    run();
  };
})();
