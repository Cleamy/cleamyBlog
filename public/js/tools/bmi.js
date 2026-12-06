(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['bmi'] = function (root) {
    root.textContent = '';
    const h = mk('input', 'tool-input');
    h.type = 'number'; h.placeholder = '身高（cm）'; h.step = '0.1';
    const w = mk('input', 'tool-input');
    w.type = 'number'; w.placeholder = '体重（kg）'; w.step = '0.1';
    const out = mk('pre', 'tool-output');
    const run = () => {
      const hv = Number(h.value), wv = Number(w.value);
      if (!hv || !wv) { out.textContent = '结果会显示在这里'; return; }
      const bmi = wv / ((hv / 100) ** 2);
      const level =
        bmi < 18.5 ? '偏瘦' :
        bmi < 24 ? '正常' :
        bmi < 28 ? '超重' : '肥胖';
      const bmr = 10 * wv + 6.25 * hv - 5 * new Date().getFullYear() + 5;
      out.textContent =
        `BMI：${bmi.toFixed(1)}（${level}）\n参考：18.5 以下偏瘦，18.5-24 正常，24-28 超重，28 以上肥胖\n基础代谢：约 ${Math.round(bmr)} 千卡/天`;
    };
    [h, w].forEach((el) => el.addEventListener('input', run));
    root.append(h, w, out);
    run();
  };
})();
