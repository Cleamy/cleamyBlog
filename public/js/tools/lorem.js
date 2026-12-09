(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['lorem'] = function (root) {
    root.textContent = '';
    const lang = mk('select', 'tool-select'); [['中文', 'zh'], ['English', 'en']].forEach(([n, v]) => { const o = mk('option', '', n); o.value = v; lang.appendChild(o); });
    const count = mk('input', 'tool-input'); count.type = 'number'; count.min = '1'; count.max = '20'; count.value = '3';
    const btns = mk('div', 'tool-btns'); const out = mk('pre', 'tool-output');
    const ZH = '天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏闰余成岁律吕调阳云腾致雨露结为霜金生丽水玉出昆冈剑号巨阙珠称夜光果珍李奈菜重芥姜海咸河淡鳞潜羽翔龙师火帝鸟官人皇始制文字乃服衣裳推位让国有虞陶唐';
    const EN = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat';
    const run = () => {
      const n = Math.min(20, Math.max(1, Number(count.value) || 1));
      if (lang.value === 'zh') {
        const paras = Array.from({ length: n }, () => Array.from({ length: 60 + Math.floor(Math.random() * 40) }, () => ZH[Math.floor(Math.random() * ZH.length)]).join('').replace(/(.{28})/g, '$1，').replace(/，$/, '。'));
        out.textContent = paras.join('\n\n');
      } else {
        const w = EN.split(' ');
        const paras = Array.from({ length: n }, () => { const s = Array.from({ length: 40 + Math.floor(Math.random() * 30) }, () => w[Math.floor(Math.random() * w.length)]).join(' '); return s.charAt(0).toUpperCase() + s.slice(1) + '.'; });
        out.textContent = paras.join('\n\n');
      }
    };
    btns.append(btn('生成', run), copyBtn(() => out.textContent));
    [lang, count].forEach((el) => el.addEventListener('input', run));
    root.append(lang, count, btns, out);
    run();
  };
})();
