(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };

  window.__toolInit['text-clean'] = function (root) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input'); inp.rows = 7;
    inp.placeholder = '粘贴需要清洗的文本';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');

    const half = (s) => s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
    const full = (s) => s.replace(/[\u0021-\u007E]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0)).replace(/ /g, '\u3000');
    const map = { '，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '（': '(', '）': ')', '“': '"', '”': '"', '‘': "'", '’': "'", '、': ',' };

    const acts = [
      ['去除首尾空格（每行）', (s) => s.split('\n').map((l) => l.trim()).join('\n')],
      ['合并多余空格', (s) => s.replace(/[ \t]{2,}/g, ' ')],
      ['去除零宽与控制字符', (s) => s.replace(/[\u200B-\u200D\uFEFF\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')],
      ['去除空行', (s) => s.split('\n').filter((l) => l.trim() !== '').join('\n')],
      ['全角转半角', half],
      ['半角转全角', full],
      ['中文标点转英文', (s) => s.replace(/[，。！？：；（）“”‘’、]/g, (c) => map[c] || c)],
      ['统一换行符', (s) => s.replace(/\r\n?/g, '\n')],
      ['去除所有换行', (s) => s.replace(/\s*\n\s*/g, '')],
    ];

    const stat = () => {
      const s = inp.value;
      const spaces = (s.match(/[ \t]/g) || []).length;
      const zeros = (s.match(/[\u200B-\u200D\uFEFF]/g) || []).length;
      const fullWidth = (s.match(/[\uFF01-\uFF5E\u3000]/g) || []).length;
      out.textContent =
        `字符数：${s.length}\n` +
        `行数：${s.split('\n').length}\n` +
        `空格 / 制表符：${spaces}\n` +
        `全角字符：${fullWidth}\n` +
        `零宽字符：${zeros}`;
    };

    acts.forEach(([text, fn]) => btns.appendChild(btn(text, () => { inp.value = fn(inp.value); stat(); })));
    btns.appendChild(btn('复制结果', () => window.__toolKit.copy(inp.value)));

    inp.addEventListener('input', stat);
    root.append(inp, btns, out);
    stat();
  };
})();
