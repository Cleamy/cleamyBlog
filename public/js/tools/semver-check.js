(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const row = (label, el) => { const r = mk('div', 'tool-row'); r.appendChild(mk('label', 'tool-label', label)); r.appendChild(el); return r; };

  const RE = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/;

  function parse(v) {
    const m = String(v).trim().match(RE);
    if (!m) return null;
    return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] ? m[4].split('.') : [], build: m[5] ? m[5].split('.') : [] };
  }

  function cmpPre(a, b) {
    if (!a.length && !b.length) return 0;
    if (!a.length) return 1;
    if (!b.length) return -1;
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const x = a[i]; const y = b[i];
      if (x === undefined) return -1;
      if (y === undefined) return 1;
      const nx = /^\d+$/.test(x); const ny = /^\d+$/.test(y);
      if (nx && ny) { if (+x !== +y) return +x > +y ? 1 : -1; } else if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }

  function cmp(a, b) {
    const A = parse(a); const B = parse(b);
    if (!A || !B) return null;
    for (const k of ['major', 'minor', 'patch']) if (A[k] !== B[k]) return A[k] > B[k] ? 1 : -1;
    return cmpPre(A.pre, B.pre);
  }

  window.__toolInit['semver-check'] = function (root) {
    root.textContent = '';
    const a = mk('input', 'tool-input'); a.value = '1.2.3'; a.placeholder = '版本 A，如 1.2.3';
    const b = mk('input', 'tool-input'); b.value = '1.3.0-beta.1'; b.placeholder = '版本 B，如 1.3.0-beta.1';
    const list = mk('textarea', 'tool-input'); list.rows = 4;
    list.placeholder = '批量排序：每行一个版本号';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const desc = (v) => {
      const p = parse(v);
      if (!p) return `${v}：⚠ 不是合法的语义化版本`;
      return `${v}\n  主版本 ${p.major} · 次版本 ${p.minor} · 修订 ${p.patch}` +
        (p.pre.length ? `\n  预发布：${p.pre.join('.')}` : '') +
        (p.build.length ? `\n  构建信息：${p.build.join('.')}` : '');
    };

    function run() {
      const r = cmp(a.value, b.value);
      const head = r === null ? '⚠ 版本号格式不正确，需要 MAJOR.MINOR.PATCH' : r === 0 ? '两个版本完全相同' : r > 0 ? `${a.value} 大于 ${b.value}` : `${a.value} 小于 ${b.value}`;
      out.textContent = `${head}\n\n${desc(a.value)}\n\n${desc(b.value)}`;
    }

    function sortList() {
      const items = list.value.split('\n').map((s) => s.trim()).filter(Boolean);
      const good = items.filter((s) => parse(s));
      const bad = items.filter((s) => !parse(s));
      good.sort((x, y) => cmp(x, y));
      out.textContent = `升序结果：\n${good.join('\n') || '（无）'}` + (bad.length ? `\n\n无法解析：\n${bad.join('\n')}` : '');
    }

    btns.appendChild(btn('比较', run));
    btns.appendChild(btn('批量排序', sortList));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(out.textContent)));
    [a, b].forEach((el) => el.addEventListener('input', run));
    root.append(row('版本 A', a), row('版本 B', b), list, btns, out);
    run();
  };
})();
