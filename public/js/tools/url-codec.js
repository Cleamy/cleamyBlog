(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  window.__toolInit['url-codec'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 4;
    inp.placeholder = '输入 URL 或文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    out.style.wordBreak = 'break-all';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    btns.append(
      mkBtn('encodeURI', () => { try { out.textContent = encodeURI(inp.value); } catch (e) { out.textContent = '⚠ ' + e.message; } }),
      mkBtn('encodeURIComponent', () => { try { out.textContent = encodeURIComponent(inp.value); } catch (e) { out.textContent = '⚠ ' + e.message; } }),
      mkBtn('decodeURI', () => { try { out.textContent = decodeURI(inp.value); } catch (e) { out.textContent = '⚠ 无效编码'; } }),
      mkBtn('decodeURIComponent', () => { try { out.textContent = decodeURIComponent(inp.value.trim()); } catch (e) { out.textContent = '⚠ 无效编码'; } }),
      copyBtn,
    );
    root.append(inp, btns, out);
  };
})();
