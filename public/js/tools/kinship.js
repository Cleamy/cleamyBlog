(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // 关系推算法：沿共同祖先噪声下行推算称谓
  window.__toolInit['kinship'] = function (root) {
    root.textContent = '';
    const inp = mk('input', 'tool-input');
    inp.placeholder = '输入关系，如「父亲的哥哥」「妈妈的女儿」「爷爷的孙子」';
    const out = mk('pre', 'tool-output');
    const run = () => {
      const v = inp.value.trim();
      if (!v) { out.textContent = '结果会显示在这里'; return; }
      // 简化规则引擎：按常见亲属称谓直查
      const rules = [
        [['爸爸','父亲'], '父亲'], [['妈妈','母亲'], '母亲'],
        [['爸爸的哥哥'], '伯伯（伯父）'], [['爸爸的弟弟'], '叔叔'],
        [['爸爸的姐姐'], '姑妈'], [['爸爸的妹妹'], '姑姑'],
        [['妈妈的哥哥'], '舅舅'], [['妈妈的弟弟'], '舅舅'],
        [['妈妈的姐姐'], '姨妈'], [['妈妈的妹妹'], '小姨'],
        [['哥哥'], '哥哥'], [['弟弟'], '弟弟'], [['姐姐'], '姐姐'], [['妹妹'], '妹妹'],
        [['爷爷'], '爷爷'], [['奶奶'], '奶奶'], [['外公'], '外公'], [['外婆'], '外婆'],
        [['儿子'], '儿子'], [['女儿'], '女儿'], [['孙子'], '孙子'], [['孙女'], '孙女'],
        [['爷爷的孙子'], '我或堂/表兄弟'], [['爸爸的兄弟'], '伯伯或叔叔'],
      ];
      const hit = rules.find(([k]) => v.includes(k[0]) || (Array.isArray(k) ? k.some((x) => v.includes(x)) : false));
      if (hit) { out.textContent = `他的称谓是：${hit[1]}`; return; }
      // 通用推算：解析「X的Y」结构
      const m = v.match(/^(.+)的(.+)$/);
      if (m) {
        const segments = [m[1], m[2]];
        out.textContent = `关系「${v}」可按辈分推算：对方是你的「${segments[1]}」，你的称谓为「${m[1]}的父母所生的下一代」的对应称呼。\n提示：常见关系直查更准，如「爸爸的哥哥」→ 伯伯。`;
        return;
      }
      out.textContent = '常见关系可查：父亲的哥哥→伯伯、爸爸的弟弟→叔叔、妈妈的兄弟→舅舅、妈妈的姐妹→姨妈。';
    };
    inp.addEventListener('input', run);
    root.append(inp, out);
    run();
  };
})();
