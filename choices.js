// Short statements and calculations are taken from the numbered questions.
// A card links to its full solution. The printed part is also used to check that link.
const choices=[
 {tab:'占谁的',color:1,question:'同样是 1 人，要除以谁？',
  clue:'200 人评价，28 人给差评。其中 1 人说质量差。',rule:'先圈出范围，再找这个范围的总数。',
  items:[
   ['占全部评论者的百分之几？','全体有 200 人','1 ÷ 200 ＝ 0.5%','my2023','五.30②'],
   ['占差评人数的百分之几？','只在 28 人里比','1 ÷ 28 ≈ 3.6%','sy2025','四.30②'],
   ['好评占 80%，有多少人？','用全部人数乘好评率','200 × 80% ＝ 160（人）','sy2025','四.30①']
  ],check:'把分母读成一句话。每 200 位评论者中有 1 人，每 28 位差评者中也有这 1 人。'},
 {tab:'乘还是除',color:2,question:'求的是部分、整体，还是多了多少？',
  clue:'把“谁的几分之几”里的“谁”看作 1。',rule:'部分 ＝ 整体 × 对应的分率',
  items:[
   ['96 所学校，1/3 有指定长度的跑道。几所？','求部分，用乘法','96 × 1/3 ＝ 32（所）','ft2023','五.28'],
   ['已走 3600 步，占目标的 60%。目标多少步？','求整体，用除法','3600 ÷ 60% ＝ 6000（步）','dc2025','六.1'],
   ['今年 24 万人次，比原来多 50%。原来有多少？','今年占原来的 150%','24 ÷（1＋50%）＝ 16（万人次）','ft2023','五.29'],
   ['私家车 72 人，比电瓶车 48 人多百分之几？','差除以比较标准','（72－48）÷ 48 ＝ 50%','cp2025','28③']
  ],check:'把答案乘回去。16 的一半是 8。16 加 8 正好是 24。'},
 {tab:'怎么省钱',color:0,question:'选哪张卡，还是几次一样贵？',
  clue:'游一次 30 元。会员先交 240 元，每次 14 元。',rule:'先分清只交一次的钱和每次都要交的钱。',
  items:[
   ['全年游 24 次，哪张卡更省钱？','各算一笔全年总价','30×24＝720（元）｜240＋14×24＝576（元）｜会员卡省 144 元','my2023','五.28①'],
   ['游多少次，两种卡一样贵？','会费 ÷ 每次少付的钱','240 ÷（30－14）＝ 15（次）','my2023','五.28②'],
   ['换成购物。九折，或交 90 元打八五折。原价多少时花费相同？','会费 ÷ 每元多省的钱','90 ÷（90%－85%）＝ 1800（元）','fs2026','27②']
  ],check:'代回两边。游 15 次时，30×15 和 240＋14×15 都是 450 元。'},
 {tab:'加还是减',color:5,question:'两个人在动，速度加还是减？',
  clue:'想象只过了 1 秒、1 分钟或 1 天。',rule:'看这一小段时间里，两人合起来改变了多少。',
  items:[
   ['两人从同一端同时出发，每秒跑 4.2 米、3.8 米。跑道长 50 米，到头折返。几秒后首次相遇？','两人共跑两个 50 米，用速度和','50×2 ÷（4.2＋3.8）＝ 12.5（秒）','cp2025','27②'],
   ['同向追赶，相差 270 米。哥哥每分钟走 72 米，弟弟走 63 米。几分钟追上？','每分钟追回 72－63 米，用速度差','270 ÷（72－63）＝ 30（分钟）','sy2026','27'],
   ['铺路，单独做要 30 天、20 天。合作要多久？','把路分成 60 份，每天合做 2＋3 份','60 ÷（2＋3）＝ 12（天）','pg2025','三.16(2)']
  ],check:'再看最后一问。顺义卷还要写哥哥走了 72×30＝2160（米）。'},
 {tab:'水有多深',color:4,question:'底面积到底要乘哪段高？',
  clue:'画出原水面、现在的水面和容器口。',rule:'问哪一层的体积，就找哪一层的厚度。',
  items:[
   ['木桶内直径 8 分米，最短板高 6 分米。平放最多装几升水？','水到最短板就流出，水深 6 分米','3.14 × 4² × 6 ＝ 301.44（升）','sy2025','四.26'],
   ['缸内底长 30 厘米、宽 15 厘米。物体浸没，水深从 8 到 12 厘米，没溢出。物体多大？','只算升高的 4 厘米','30×15×（12－8）＝1800（立方厘米）','dx2023','四.27'],
   ['缸内长 8 分米、宽 6 分米、高 4 分米。原水深 2.5 分米。石头浸没，溢出 2 升。石头多大？','原来的空位，再加流出去的水','8×6×（4－2.5）＋2＝74（立方分米）','fs2026','19'],
   ['斜口桶内半径 20 厘米，长短板相差 20 厘米。斜放后最多比平放多装多少水？','两份多装的水拼成一个圆柱，再除以 2','3.14×20²×20÷2＝12560（立方厘米）','ft2025','33③']
  ],check:'桶的内半径是 20 厘米。算水量用内尺寸，算外面的铁箍才用外尺寸。'},
 {tab:'方格作图',color:3,question:'点怎么走？边长变不变？',
  clue:'先标关键点。最后按原来的顺序连线。',rule:'平移看方向，旋转看中心，放缩看边长比。',
  items:[
   ['把 A（0，1）、B（4，1）、C（0，3）向右平移 5 格。新顶点在哪儿？','每个点的列数加 5，行数不变','A（0，1）→ A′（5，1）｜B（4，1）→ B′（9，1）｜C（0，3）→ C′（5，3）','my2023','四.24②'],
   ['B 在 A 右方 4 格，C 在 A 上方 7 格。绕 A 顺时针转 90° 后，B 和 C 在哪儿？','A 不动。到 A 的距离不变','从 A 向下数 4 格标 B′｜从 A 向右数 7 格标 C′','cp2025','23②'],
   ['按 1∶2 缩小，直角边原来是 4 格、2 格。','每条直角边都除以 2','4 ÷ 2 ＝ 2（格）｜2 ÷ 2 ＝ 1（格）','my2023','四.24③']
  ],check:'平移和旋转前后，面积不变。两条直角边都缩成一半，三角形面积变成原来的 1/4。'}
];

function mapTabs(byAsk){
  const tabs=[['mind','知识点'],['choose','易混题'],['routes','大题解法'],['cards','12 张卡']];
  const current=byAsk==='cards'?3:byAsk==='routes'?2:byAsk?1:0;
  return `<div class="switch modes">${tabs.map(([page,name],i)=>`<a href="#${page}" ${current===i?'aria-current="page"':''}>${name}</a>`).join('')}</div>`;
}
function chooseMap(i){
  const c=choices[i];
  main.innerHTML=`<section class="decide mind t${c.color}">
    ${mapTabs(true)}
    <div class="paths">${choices.map((g,j)=>`<a href="#choose/${j}" ${i===j?'aria-current="page"':''}>${g.tab}</a>`).join('')}</div>
    <div class="fork">
      <div class="trunk"><h1>${c.question}</h1><p>${math(c.clue)}</p>    <button class="cover" type="button">遮住解法，自己试试</button></div>
      <div class="forks">${c.items.map(([q,h,a,pid,n],j)=>{
        const no=code(pid,n);
        return `<div class="sprig">
          <p>${math(q)}</p>
          <details open><summary>${h}</summary>
          <strong>${a.split('｜').map(math).join('<br>')}</strong>
          <a class="go" href="#paper/${pid}/${no}/from-${i}">${nameOf(pid)} · ${label(pid,no)}${partSuffix(n)}${arrow}</a></details>
        </div>`;
      }).join('')}</div>
    </div>
<a class="swap" href="#try/${i}">换张卷子，自己做一题${arrow}</a>
    <div class="say"><b>${math(c.rule)}</b><p>${math(c.check)}</p></div>

  </section>`;
  const root=main.querySelector('.decide'),btn=root.querySelector('.cover');
  btn.onclick=()=>{
    const hide=root.classList.toggle('hidden');
    root.querySelectorAll('details').forEach(el=>el.open=!hide);
    btn.textContent=hide?'显示全部解法':'遮住解法，自己试试';
    root.querySelector('.trunk').scrollIntoView({block:'nearest'});
  };
}


// Each follow-up comes from a different paper from the worked examples on that branch.
const transfers=[
 ['sy2026','30②','视力抽查中，84 人视力正常，占抽查人数的 70%。轻度近视有 18 人。轻度近视占抽查人数的百分之几？','先找到抽查人数。84 人只占 70%。','84÷70%＝120（人）。18÷120＝15%。扇形图轻度近视处填 15。','18 人是抽查的 120 人里的一部分。'],
 ['dc2024','七.1','饭店交了 1.4 万元税款，占上月营业额的 5%。上月营业额是多少万元？','读成“营业额 × 5% ＝ 1.4 万元”。'],
 ['dx2023','四.28','健身单次卡每次 50 元。会员卡年费 500 元，每次另付 20 元。连续一年，每月锻炼 4 次。哪种方式更省钱？省多少？','先算一年去几次，再按这个次数分别算钱。'],
 ['cp2026','26','甲队单独修一条路要 8 天，乙队单独修要 12 天。甲先修 2 天，剩下的两队合作。还要合修多少天？','把路分成 24 份。先扣掉甲队已经修好的部分。'],
 ['cp2026','27','圆柱杯内直径 6 厘米，高 15 厘米。放进 30 颗一样大的玻璃珠，全部浸没，水深从 10 厘米升到 12 厘米。每颗体积是多少？','先判断有没有溢水。看看水面上升了几厘米。'],
 ['dc2024','六.1','A 在 O 正上方 3 格，B 在 O 正右方 2 格。把三角形 AOB 绕 O 逆时针转 90°。画出新三角形。','把从 O 指向 A 的方向转过一个直角。长度不变。']
];
function transfer(i){
  const [pid,n,q,tip,answer,check]=transfers[i];
  const [,,,lines,verify,page]=solutions[pid].find(r=>r[0]===n);
  const no=code(pid,n);
  main.innerHTML=`<section class="narrow focus quick">
   ${back('#choose/'+i,'回到问法导图')}
   <h1>换张卷子，自己做</h1>
   <article class="example">
    <div class="tag"><b>真题简述</b>${nameOf(pid)} · ${label(pid,no)}${partSuffix(n)}${pdf(pid,page)}</div>
    <p>${math(q)}</p>
    <details class="reveal hint"><summary>只看第一步</summary><p>${math(tip)}</p></details>
    <details class="reveal solution"><summary>对照卷面写法</summary>
      ${answer?'':figure(pid+'/'+n,true)}
      ${work(answer?[answer]:lines)}${proof('检查',check||verify)}
      <a class="go" href="#paper/${pid}/${no}/from-${i}">放回试卷看${arrow}</a>
    </details>
   </article>
   <div class="pager">${back('#choose/'+i,'再看这张图')}<a class="go" href="#choose/${(i+1)%choices.length}">下一张图${arrow}</a></div>
  </section>`;
}
