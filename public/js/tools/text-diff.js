(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['text-diff'] = function (root, kit) {
    root.textContent = '';
    const a = mk('textarea', 'tool-input');
    a.rows = 5; a.placeholder = '旧文本';
    const b = mk('textarea', 'tool-input');
    b.rows = 5; b.placeholder = '新文本';
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const run = () => {
      const A = a.value.split('\n'), B = b.value.split('\n');
      if (!a.value && !b.value) { out.textContent = '结果会显示在这里'; return; }
      const n = Math.max(A.length, B.length);
      const lines = [];
      for (let i = 0; i < n; i++) {
        const x = A[i], y = B[i];
        if (x === y) lines.push('  ' + (x ?? ''));
        else {
          if (x !== undefined) lines.push('- ' + x);
          if (y !== undefined) lines.push('+ ' + y);
        }
      }
      out.textContent = lines.join('\n') || '两段文本完全相同';
    };
    a.addEventListener('input', run);
    b.addEventListener('input', run);
    root.append(a, b, out);
  };
})();
