(function () {
  window.__toolInit = window.__toolInit || {};
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // 常用汉字拼音映射（覆盖常用 3500 字中高频字，未命中字原样保留）
  const MAP = {
    阿:'ā',爱:'ài',安:'ān',按:'àn',奥:'ào',八:'bā',巴:'bā',白:'bái',百:'bǎi',班:'bān',般:'bān',版:'bǎn',半:'bàn',包:'bāo',宝:'bǎo',保:'bǎo',报:'bào',北:'běi',备:'bèi',本:'běn',笔:'bǐ',比:'bǐ',必:'bì',边:'biān',变:'biàn',表:'biǎo',别:'bié',宾:'bīn',并:'bìng',病:'bìng',不:'bù',步:'bù',部:'bù',猜:'cāi',才:'cái',采:'cǎi',参:'cān',层:'céng',差:'chā',产:'chǎn',长:'cháng',场:'chǎng',超:'chāo',陈:'chén',成:'chéng',城:'chéng',程:'chéng',持:'chí',出:'chū',处:'chù',穿:'chuān',传:'chuán',创:'chuàng',词:'cí',从:'cóng',存:'cún',寸:'cùn',达:'dá',打:'dǎ',大:'dà',代:'dài',带:'dài',单:'dān',当:'dāng',档:'dàng',到:'dào',道:'dào',的:'de',得:'dé',等:'děng',低:'dī',地:'dì',点:'diǎn',电:'diàn',调:'diào',定:'dìng',东:'dōng',动:'dòng',都:'dōu',读:'dú',段:'duàn',对:'duì',多:'duō',二:'èr',发:'fā',法:'fǎ',翻:'fān',方:'fāng',防:'fáng',访:'fǎng',放:'fàng',非:'fēi',分:'fēn',风:'fēng',服:'fú',复:'fù',该:'gāi',改:'gǎi',盖:'gài',干:'gān',感:'gǎn',高:'gāo',告:'gào',给:'gěi',根:'gēn',更:'gèng',工:'gōng',公:'gōng',共:'gòng',构:'gòu',古:'gǔ',故:'gù',关:'guān',观:'guān',管:'guǎn',光:'guāng',规:'guī',国:'guó',过:'guò',海:'hǎi',好:'hǎo',号:'hào',合:'hé',何:'hé',和:'hé',黑:'hēi',很:'hěn',红:'hóng',后:'hòu',候:'hòu',互:'hù',户:'hù',花:'huā',华:'huá',化:'huà',坏:'huài',还:'hái',回:'huí',会:'huì',活:'huó',或:'huò',机:'jī',基:'jī',及:'jí',即:'jí',极:'jí',集:'jí',级:'jí',计:'jì',记:'jì',技:'jì',际:'jì',系:'xì',加:'jiā',家:'jiā',价:'jià',架:'jià',间:'jiān',见:'jiàn',建:'jiàn',剑:'jiàn',江:'jiāng',将:'jiāng',交:'jiāo',角:'jiǎo',脚:'jiǎo',教:'jiào',接:'jiē',节:'jié',结:'jié',解:'jiě',介:'jiè',届:'jiè',紧:'jǐn',进:'jìn',近:'jìn',经:'jīng',精:'jīng',景:'jǐng',就:'jiù',居:'jū',局:'jú',举:'jǔ',句:'jù',具:'jù',据:'jù',局:'jú',卷:'juǎn',觉:'jué',决:'jué',军:'jūn',开:'kāi',看:'kàn',考:'kǎo',靠:'kào',科:'kē',可:'kě',克:'kè',空:'kōng',控:'kòng',口:'kǒu',库:'kù',块:'kuài',快:'kuài',宽:'kuān',况:'kuàng',关:'guān',理:'lǐ',力:'lì',立:'lì',利:'lì',例:'lì',连:'lián',联:'lián',练:'liàn',两:'liǎng',亮:'liàng',量:'liàng',料:'liào',列:'liè',林:'lín',临:'lín',零:'líng',领:'lǐng',另:'lìng',令:'lìng',流:'liú',留:'liú',六:'liù',龙:'lóng','路':'lù',录:'lù',率:'lǜ',绿:'lǜ',论:'lùn',落:'luò',码:'mǎ',马:'mǎ',买:'mǎi',卖:'mài',满:'mǎn',慢:'màn',忙:'máng',毛:'máo',么:'me',美:'měi',门:'mén',梦:'mèng',米:'mǐ',密:'mì',面:'miàn',秒:'miǎo',民:'mín',名:'míng',明:'míng',模:'mó',末:'mò',目:'mù',拿:'ná',那:'nà',纳:'nà',乃:'nǎi',南:'nán',难:'nán',内:'nèi',能:'néng',你:'nǐ',年:'nián',念:'niàn',鸟:'niǎo',您:'nín',平:'píng',评:'píng',破:'pò',期:'qī',其:'qí',奇:'qí',起:'qǐ',气:'qì',器:'qì',千:'qiān',前:'qián',钱:'qián',浅:'qiǎn',强:'qiáng',请:'qǐng','青':'qīng','轻':'qīng','清':'qīng','情':'qíng','晴':'qíng' ,请:'qǐng',秋:'qiū',区:'qū',取:'qǔ','趣':'qù','全':'quán','权':'quán','劝':'quàn','确':'què','然':'rán','让':'ràng','人':'rén','认':'rèn','任':'rèn','日':'rì','容':'róng','入':'rù','如':'rú','软':'ruǎn','若':'ruò','赛':'sài','三':'sān','色':'sè','森':'sēn','杀':'shā','沙':'shā','山':'shān','上':'shàng','少':'shǎo','绍':'shào','设':'shè','身':'shēn','深':'shēn','生':'shēng','声':'shēng','省':'shěng','十':'shí','实':'shí','识':'shí','始':'shǐ','士':'shì','示':'shì','是':'shì','事':'shì','收':'shōu','手':'shǒu','数':'shù','双':'shuāng','水':'shuǐ','说':'shuō','丝':'sī','思':'sī','死':'sǐ','四':'sì','寺':'sì','似':'sì','送':'sòng','速':'sù','算':'suàn','虽':'suī','所':'suǒ','他':'tā','它':'tā','她':'tā','台':'tái','太':'tài','谈':'tán','弹':'tán','汤':'tāng','堂':'táng','糖':'táng','套':'tào','特':'tè','题':'tí','体':'tǐ','天':'tiān','田':'tián','条':'tiáo','铁':'tiě','通':'tōng','同':'tóng','铜':'tóng','统':'tǒng','图':'tú','团':'tuán','推':'tuī','退':'tuì','外':'wài','完':'wán','王':'wáng','网':'wǎng','往':'wǎng','忘':'wàng','望':'wàng','为':'wéi','维':'wéi','位':'wèi','文':'wén','问':'wèn','我':'wǒ','握':'wò','五':'wǔ','午':'wǔ','物':'wù','务':'wù','西':'xī','希':'xī','息':'xī','习':'xí','喜':'xǐ','系':'xì','下':'xià','夏':'xià','先':'xiān','现':'xiàn','线':'xiàn','相':'xiāng','香':'xiāng','响':'xiǎng','想':'xiǎng','向':'xiàng','像':'xiàng','小':'xiǎo','些':'xiē','写':'xiě','新':'xīn','心':'xīn','信':'xìn','星':'xīng','行':'xíng','型':'xíng','幸':'xìng','性':'xìng','修':'xiū','许':'xǔ','学':'xué','雪':'xuě','血':'xuè','选':'xuǎn','学':'xué','寻':'xún','亚':'yà','研':'yán','盐':'yán','眼':'yǎn','演':'yǎn','羊':'yáng','阳':'yáng','样':'yàng','腰':'yāo','要':'yào','也':'yě','业':'yè','叶':'yè','页':'yè','一':'yī','衣':'yī','医':'yī','移':'yí','已':'yǐ','以':'yǐ','意':'yì','义':'yì','易':'yì','因':'yīn','音':'yīn','银':'yín','应':'yìng','英':'yīng','营':'yíng','赢':'yíng','影':'yǐng','应':'yìng','用':'yòng','优':'yōu','由':'yóu','油':'yóu','游':'yóu','有':'yǒu','又':'yòu','右':'yòu','于':'yú','余':'yú','鱼':'yú','语':'yǔ','育':'yù','预':'yù','元':'yuán','原':'yuán','圆':'yuán','远':'yuǎn','院':'yuàn','月':'yuè','约':'yuē','阅':'yuè','云':'yún','运':'yùn','再':'zài','在':'zài','咱':'zán','赞':'zàn','早':'zǎo','造':'zào','责':'zé','怎':'zěn','增':'zēng','展':'zhǎn','占':'zhàn','战':'zhàn','张':'zhāng','章':'zhāng','掌':'zhǎng','找':'zhǎo','照':'zhào','真':'zhēn','正':'zhèng','证':'zhèng','支':'zhī','知':'zhī','职':'zhí','直':'zhí','值':'zhí','只':'zhǐ','纸':'zhǐ','至':'zhì','制':'zhì','质':'zhì','中':'zhōng','终':'zhōng','种':'zhǒng','重':'zhòng','周':'zhōu','珠':'zhū','主':'zhǔ','住':'zhù','注':'zhù','祝':'zhù','专':'zhuān','状':'zhuàng','准':'zhǔn','资':'zī','子':'zǐ','字':'zì','自':'zì','总':'zǒng','走':'zǒu','组':'zǔ','最':'zuì','左':'zuǒ','作':'zuò','做':'zuò','坐':'zuò','座':'zuò','足':'zú','罪':'zuì','尊':'zūn','昨':'zuó','左':'zuǒ',
  };
  const TONE = { ā:'a', á:'a', ǎ:'a', à:'a', ē:'e', é:'e', ě:'e', è:'e', ī:'i', í:'i', ǐ:'i', ì:'i', ō:'o', ó:'o', ǒ:'o', ò:'o', ū:'u', ú:'u', ǔ:'u', ù:'u', ǖ:'ü', ǘ:'ü', ǚ:'ü', ǜ:'ü', 'ń':'n', 'ň':'n', 'ǹ':'n' };

  window.__toolInit['pinyin'] = function (root, kit) {
    root.textContent = '';
    const inp = document.createElement('textarea');
    inp.className = 'tool-input';
    inp.rows = 5;
    inp.placeholder = '输入要转拼音的中文，支持多行';
    const toneBtn = document.createElement('button');
    toneBtn.className = 'tool-btn';
    toneBtn.textContent = '带声调';
    let tone = true;
    toneBtn.addEventListener('click', () => { tone = !tone; toneBtn.textContent = tone ? '带声调' : '不带声调'; calc(); });
    const out = document.createElement('pre');
    out.className = 'tool-output';
    const copyBtn = document.createElement('button');
    copyBtn.className = 'tool-btn';
    copyBtn.textContent = '复制结果';
    copyBtn.addEventListener('click', () => { kit.copy(out.textContent); copyBtn.textContent = '已复制'; setTimeout(() => copyBtn.textContent = '复制结果', 1500); });
    const calc = () => {
      const text = inp.value;
      if (!text) { out.textContent = '结果会显示在这里'; return; }
      out.textContent = [...text].map((ch) => {
        if (MAP[ch]) return tone ? MAP[ch] : MAP[ch].split('').map((c) => TONE[c] || c).join('');
        return ch;
      }).join(' ');
    };
    inp.addEventListener('input', calc);
    toneBtn.addEventListener('click', calc);
    root.append(inp, toneBtn, out, copyBtn);
    calc();
  };
})();
