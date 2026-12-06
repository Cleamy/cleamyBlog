(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // 二十四节气近似算法（通式寿星法，21 世纪 C 值，分钟级近似精度）
  // [名称, 月份, C值]；小寒/大寒按上一年计算
  const INFO = [
    ['小寒', 1, 5.4055], ['大寒', 1, 20.12], ['立春', 2, 3.87], ['雨水', 2, 18.73],
    ['惊蛰', 3, 5.63], ['春分', 3, 20.646], ['清明', 4, 4.81], ['谷雨', 4, 20.1],
    ['立夏', 5, 5.52], ['小满', 5, 21.04], ['芒种', 6, 5.675], ['夏至', 6, 21.37],
    ['小暑', 7, 7.108], ['大暑', 7, 22.83], ['立秋', 8, 7.5], ['处暑', 8, 23.13],
    ['白露', 9, 7.646], ['秋分', 9, 23.042], ['寒露', 10, 8.318], ['霜降', 10, 23.438],
    ['立冬', 11, 7.438], ['小雪', 11, 22.36], ['大雪', 12, 7.18], ['冬至', 12, 21.94],
  ];
  const termDay = (year, name, month, c) => {
    const y = month <= 2 ? year - 1 : year;
    const day = Math.floor((y % 100) * 0.2422 + c) - Math.floor((y % 100) / 4);
    return new Date(year, month - 1, day);
  };

  window.__toolInit['solar-terms'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.type = 'number';
    inp.value = new Date().getFullYear();
    inp.min = 2000; inp.max = 2099;
    const out = mk('pre', 'tool-output');
    const calc = () => {
      const y = Number(inp.value);
      if (!y) { out.textContent = '结果会显示在这里'; return; }
      const seasons = { 1: '春', 3: '春', 5: '夏', 7: '秋', 10: '秋', 12: '冬' };
      let last = '';
      const lines = INFO.map(([name, month, c]) => {
        const d = termDay(y, name, month, c);
        const line = `${name}：${d.getMonth() + 1}月${d.getDate()}日`;
        return line;
      });
      out.textContent = lines.join('\n');
    };
    inp.addEventListener('change', calc);
    root.append(inp, out);
    calc();
  };
})();
