(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['stopwatch'] = function (root) {
    root.textContent = '';
    const disp = mk('pre', 'tool-output'); disp.style.fontSize = '1.6rem'; disp.style.textAlign = 'center';
    const btns = mk('div', 'tool-btns'); const laps = mk('pre', 'tool-output');
    let start = 0, acc = 0, timer = null, lapList = [];
    const fmt = (ms) => { const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), cs = Math.floor((ms % 1000) / 10); return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + String(cs).padStart(2, '0'); };
    const now = () => acc + (timer ? Date.now() - start : 0);
    const tick = () => { disp.textContent = fmt(now()); };
    btns.append(
      btn('开始', () => { if (timer) return; start = Date.now(); timer = setInterval(tick, 50); }),
      btn('暂停', () => { if (!timer) return; acc += Date.now() - start; clearInterval(timer); timer = null; tick(); }),
      btn('计次', () => { lapList.unshift(fmt(now())); laps.textContent = lapList.map((t, i) => '第 ' + (lapList.length - i) + ' 次：' + t).join('\n'); }),
      btn('清零', () => { clearInterval(timer); timer = null; acc = 0; lapList = []; laps.textContent = ''; tick(); }),
    );
    root.append(disp, btns, laps);
    tick();
  };
})();
