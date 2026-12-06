(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const SUB = {
    '爱':'ㄚㄟ','安':'丫','帮':'帮','北':'贝','本':'本','比':'必','边':'边','表':'婓','才':'歹','出':'樀',
    '大':'大','到':'倒','的':'德','地':'递','点':'奠','电':'俉','东':'动','多':'哆','飞':'飞','风':'枫',
    '个':'个','给':'给','话':'桦','家':'嘉','见':'舰','件':'健','间':'尖','教':'教','节':'杰','进':'进',
    '就':'就','看':'康','哭':'库','老':'唠','乐':'乐','了':'乐','里':'哩','两':'俩','路':'撸','么':'么',
    '妈':'麻','美':'霉','梦':'梦','们':'闷','你':'拟','年':'年','怕':'帕','请':'庆','热':'热','人':'仁',
    '少':'少','是':'四','说':'硕','他':'佗','天':'天','我':'娥','无':'吴','小':'晓','心':'新','兴':'星',
    '学':'穴','一':'衣','以':'一','有':'友','鱼':'渔','月':'月','再':'在','早':'蚤','这':'针','中':'忠',
    '爱':'艾','爱':'艾','吧':'吧','别':'别','操':'糙','打':'达','发':'法','个':'个','好':'号','坏':'灰',
    '会':'灰','机':'机','家':'嘉','交':'焦','脚':'饺','惊':'京','空':'控','哭':'酷','类':'磊','历':'厉',
    '路':'来','妈':'嘛','忙':'盲','梦':'孟','拿':'哪','女':'女','跑':'泡','钱':'前','轻':'清','人':'仁',
    '色':'少','生':'生','时':'十','水':'谁','死':'屎','说':'硕','他':'它','天':'添','网':'汪','为':'喂',
    '我':'娥','小':'晓','兴':'星','要':'腰','一':'衣','意':'意','因':'阴','有':'友','月':'月','在':'载',
    '这':'针','正':'政','中':'忠','主':'注','字':'字','自':'字','爱':'艾','吧':'吧','我':'娥',
  };
  window.__toolInit['martian'] = function (root, kit) {
    root.textContent = '';
    const inp = mk('textarea', 'tool-input');
    inp.rows = 5;
    inp.placeholder = '输入普通文字，生成火星文';
    const btns = mk('div', 'tool-btns');
    const out = mk('pre', 'tool-output');
    out.style.whiteSpace = 'pre-wrap';
    const mkBtn = (text, fn) => { const b = mk('button', 'tool-btn', text); b.addEventListener('click', fn); return b; };
    const copyBtn = mkBtn('复制结果', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    const gen = () => {
      if (!inp.value) { out.textContent = '结果会显示在这里'; return; }
      out.textContent = [...inp.value].map((ch) => {
        if (SUB[ch] && SUB[ch] !== ch) return SUB[ch];
        return ch;
      }).join('');
    };
    btns.append(mkBtn('生成火星文', gen), mkBtn('还原普通文字', () => {
      if (!inp.value) { out.textContent = ''; return; }
      // 还原：无法精确反查，提示为主
      out.textContent = '⚠ 火星文无法精确还原，请用复制结果后自行修改。';
    }), copyBtn);
    root.append(inp, btns, out);
  };
})();
