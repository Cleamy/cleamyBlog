(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['mime-type'] = function (root) {
    root.textContent = '';
    const DATA = { html: 'text/html', htm: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', xml: 'application/xml', txt: 'text/plain', md: 'text/markdown', csv: 'text/csv', pdf: 'application/pdf', zip: 'application/zip', gz: 'application/gzip', tar: 'application/x-tar', wasm: 'application/wasm', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', ico: 'image/x-icon', bmp: 'image/bmp', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mkv: 'video/x-matroska', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', eot: 'application/vnd.ms-fontobject', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', yaml: 'application/yaml', yml: 'application/yaml', sh: 'application/x-sh', py: 'text/x-python', ts: 'text/typescript' };
    const inp = mk('input', 'tool-input'); inp.placeholder = '输入扩展名或 MIME，如 png / image/svg+xml';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const run = () => {
      const q = inp.value.trim().toLowerCase().replace(/^\./, '');
      if (!q) { out.textContent = Object.entries(DATA).map(([e, m]) => e.padEnd(6) + m).join('\n'); return; }
      const rows = Object.entries(DATA).filter(([e, m]) => e === q || m.includes(q));
      out.textContent = rows.length ? rows.map(([e, m]) => e.padEnd(6) + m).join('\n') : '没有匹配的类型';
    };
    btns.append(copyBtn(() => out.textContent));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
    run();
  };
})();
