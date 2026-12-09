(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
  const copyBtn = (getText) => { const b = btn('复制结果', () => { window.__toolKit.copy(getText()); b.textContent = '已复制'; setTimeout(() => (b.textContent = '复制结果'), 1400); }); return b; };
  window.__toolInit['http-status'] = function (root) {
    root.textContent = '';
    const DATA = { 100: '继续', 101: '切换协议', 200: '成功', 201: '已创建', 202: '已接受', 204: '无内容', 206: '部分内容', 301: '永久重定向', 302: '临时重定向', 304: '未修改（协商缓存）', 307: '临时重定向（保持方法）', 308: '永久重定向（保持方法）', 400: '错误请求', 401: '未认证', 403: '禁止访问', 404: '未找到', 405: '方法不允许', 408: '请求超时', 409: '冲突', 410: '已删除', 413: '请求体过大', 415: '不支持的媒体类型', 418: '我是茶壶', 422: '无法处理的实体', 429: '请求过多', 500: '服务器内部错误', 501: '未实现', 502: '网关错误', 503: '服务不可用', 504: '网关超时', 505: 'HTTP 版本不支持' };
    const inp = mk('input', 'tool-input'); inp.placeholder = '输入状态码或关键字，如 404 / 重定向 / 缓存';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    const run = () => {
      const q = inp.value.trim().toLowerCase();
      const rows = Object.entries(DATA).filter(([code, name]) => !q || code.includes(q) || name.toLowerCase().includes(q));
      out.textContent = rows.length ? rows.map(([c, n]) => c + '  ' + n).join('\n') : '没有匹配的状态码';
    };
    btns.append(copyBtn(() => out.textContent));
    inp.addEventListener('input', run);
    root.append(inp, btns, out);
    run();
  };
})();
