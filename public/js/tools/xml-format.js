(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  function pretty(node, indent) {
    const pad = '  '.repeat(indent);
    if (node.nodeType === 3) {
      const text = node.textContent.trim();
      return text ? pad + text : '';
    }
    if (node.nodeType === 4) return pad + '<![CDATA[' + node.textContent + ']]>';
    if (node.nodeType === 8) return pad + '<!--' + node.textContent + '-->';
    if (node.nodeType !== 1) return '';
    const attrs = [...node.attributes].map((a) => ` ${a.name}="${a.value}"`).join('');
    const children = [...node.childNodes].map((c) => pretty(c, indent + 1)).filter(Boolean);
    if (!children.length) return `${pad}<${node.nodeName}${attrs}/>`;
    return `${pad}<${node.nodeName}${attrs}>\n${children.join('\n')}\n${pad}</${node.nodeName}>`;
  }

  window.__toolInit['xml-format'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 7;
    inp.value = '<note><to>Tove</to><from>Jani</from><body><p>Reminder</p></body></note>';
    inp.placeholder = '粘贴 XML 文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function run() {
      const src = inp.value.trim();
      if (!src) { out.textContent = ''; return; }
      const doc = new DOMParser().parseFromString(src, 'text/xml');
      const err = doc.querySelector('parsererror');
      if (err) { out.textContent = '⚠ XML 解析失败：\n' + err.textContent.slice(0, 300); return; }
      out.textContent = pretty(doc.documentElement, 0) + '\n';
    }

    btns.appendChild(btn('格式化', run));
    btns.appendChild(btn('压缩为一行', () => { out.textContent = inp.value.replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim(); }));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
    run();
  };
})();
