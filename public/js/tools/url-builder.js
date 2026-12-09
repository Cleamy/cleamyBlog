(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  window.__toolInit['url-builder'] = function (root) {
    root.textContent = '';
    const base = mk('input', 'tool-input'); base.value = 'https://example.com/search'; base.placeholder = '基础地址，如 https://example.com/search';
    const pairs = mk('div');
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    function addPair(k, v) {
      const r = mk('div', 'tool-row');
      const key = mk('input', 'tool-input'); key.placeholder = '参数名'; key.value = k || '';
      const val = mk('input', 'tool-input'); val.placeholder = '参数值'; val.value = v || '';
      const del = btn('删除', () => { r.remove(); run(); });
      key.addEventListener('input', run);
      val.addEventListener('input', run);
      r.append(key, val, del);
      pairs.appendChild(r);
    }

    function run() {
      const raw = base.value.trim();
      if (!raw) { out.textContent = '请输入基础地址'; return; }
      let url;
      try { url = new URL(raw); } catch (err) { out.textContent = '⚠ 基础地址不是合法 URL（需要包含协议，如 https://）'; return; }
      const lines = [];
      url.search = '';
      pairs.querySelectorAll('.tool-row').forEach((r) => {
        const [key, val] = r.querySelectorAll('input');
        if (!key.value) return;
        url.searchParams.append(key.value, val.value);
        lines.push(`${key.value} = ${val.value}`);
      });
      out.textContent = `完整地址：\n${url.toString()}\n\n参数（共 ${lines.length} 个）：\n${lines.join('\n') || '（无）'}`;
    }

    btns.appendChild(btn('添加参数', () => { addPair('', ''); run(); }));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    base.addEventListener('input', run);
    addPair('q', 'astro');
    addPair('page', '1');
    root.append(row('基础地址', base), pairs, btns, out);
    run();
  };
})();
