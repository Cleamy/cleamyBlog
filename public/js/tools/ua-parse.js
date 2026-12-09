(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  const BROWSERS = [
    ['Edg', 'Edge'], ['OPR', 'Opera'], ['Chrome', 'Chrome'], ['Firefox', 'Firefox'], ['Safari', 'Safari'],
  ];
  const OSES = [
    [/Windows NT ([\d.]+)/, 'Windows'], [/Mac OS X ([\d_.]+)/, 'macOS'], [/Android ([\d.]+)/, 'Android'],
    [/iPhone OS ([\d_]+)/, 'iOS'], [/iPad;.*OS ([\d_]+)/, 'iPadOS'], [/Linux/, 'Linux'],
  ];

  function parse(ua) {
    const res = { browser: '未知', version: '', engine: '未知', os: '未知', device: '桌面设备' };
    BROWSERS.forEach(([key, name]) => {
      const m = ua.match(new RegExp(key + '/([\\d.]+)'));
      if (m && res.browser === '未知') { res.browser = name; res.version = m[1]; }
    });
    if (ua.includes('Chrome/')) res.engine = 'Blink';
    else if (ua.includes('Firefox/')) res.engine = 'Gecko';
    else if (ua.includes('AppleWebKit')) res.engine = 'WebKit';
    OSES.forEach(([re, name]) => { const m = ua.match(re); if (m && res.os === '未知') res.os = name + (m[1] ? ' ' + m[1].replace(/_/g, '.') : ''); });
    if (/Mobile|Android|iPhone|iPod/.test(ua)) res.device = '手机';
    else if (/iPad|Tablet/.test(ua)) res.device = '平板';
    return res;
  }

  window.__toolInit['ua-parse'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 4;
    inp.value = navigator.userAgent;
    inp.placeholder = '粘贴 User-Agent 字符串';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function run() {
      const ua = inp.value.trim();
      if (!ua) { out.textContent = '请输入 User-Agent'; return; }
      const r = parse(ua);
      out.textContent =
        `浏览器：${r.browser}${r.version ? ' ' + r.version : ''}\n` +
        `内核：${r.engine}\n` +
        `系统：${r.os}\n` +
        `设备：${r.device}\n` +
        `是否爬虫：${/bot|spider|crawl/i.test(ua) ? '是' : '否'}\n` +
        `长度：${ua.length} 字符`;
    }

    btns.appendChild(btn('解析', run));
    btns.appendChild(btn('使用当前浏览器 UA', () => { inp.value = navigator.userAgent; run(); }));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
    run();
  };
})();
