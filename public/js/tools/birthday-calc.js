(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const ZODIAC = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
  const CONSTELLATIONS = [
    ['摩羯', 1, 20], ['水瓶', 2, 19], ['双鱼', 3, 21], ['白羊', 4, 20],
    ['金牛', 5, 21], ['双子', 6, 22], ['巨蟹', 7, 23], ['狮子', 8, 24],
    ['处女', 9, 24], ['天秤', 10, 24], ['天蝎', 11, 23], ['射手', 12, 23],
    ['摩羯', 12, 22],
  ];
  window.__toolInit['birthday-calc'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.type = 'date';
    const out = mk('pre', 'tool-output');
    const calc = () => {
      const v = inp.value;
      if (!v) { out.textContent = '结果会显示在这里'; return; }
      const b = new Date(v);
      const now = new Date();
      let age = now.getFullYear() - b.getFullYear();
      const anniversary = (now.getMonth() > b.getMonth()) || (now.getMonth() === b.getMonth() && now.getDate() >= b.getDate());
      if (!anniversary) age--;
      const days = Math.floor((now - b) / 86400000);
      const zodiac = ZODIAC[(b.getFullYear() - 4) % 12 + 12 % 12];
      const year = b.getMonth() + 1;
      const day = b.getDate();
      let constellation = '摩羯';
      for (let i = CONSTELLATIONS.length - 1; i >= 0; i--) {
        const [name, m, d] = CONSTELLATIONS[i];
        if (year > m || (year === m && day >= d)) { constellation = name; break; }
      }
      out.textContent =
        `周岁年龄：${age} 岁\n虚岁：${age + 2} 岁\n已活：${days} 天\n生肖：${zodiac}\n星座：${constellation}`;
    };
    inp.addEventListener('change', calc);
    root.append(inp, out);
    calc();
  };
})();
