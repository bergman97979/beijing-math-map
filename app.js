'use strict';

const main = document.querySelector('main');
const nav = document.querySelectorAll('nav a');
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>';
const external = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 18 6M7 6h11v11"/></svg>';
const lens = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';
const art = [
  `<g transform="rotate(-10 50 40)">
    <rect x="26" y="9" width="49" height="62" rx="8" fill="#78abff"/>
    <rect x="26" y="6" width="49" height="61" rx="8" fill="#a5caff"/>
    <rect x="33" y="13" width="35" height="13" rx="3" fill="white"/>
    <path d="M53 17h3v5m5-5h4l-4 5h4" stroke-width="1.9"/>
    <g stroke-width="2"><rect x="33" y="33" width="14" height="11" rx="3" fill="white"/>
    <rect x="54" y="33" width="14" height="11" rx="3" fill="white"/>
    <rect x="33" y="50" width="14" height="11" rx="3" fill="white"/>
    <rect x="54" y="50" width="14" height="11" rx="3" fill="#ffd056"/>
    <path d="M37 38.5h6m-3-3v6m18-3h6M38 53.5l4 4m0-4-4 4m20-4h6m-6 4h6"/></g></g>`,
  `<g transform="rotate(9 50 40)">
    <circle cx="47" cy="43" r="28" fill="#ffe8ad"/>
    <path d="M47 43V15a28 28 0 0 0-28 28Z" fill="#ffc457"/>
    <path d="M47 43h28M47 43v28"/>
    <path d="M54 36V7a29 29 0 0 1 29 29Z" fill="#ff946e"/>
    <path d="M29 55a21 21 0 0 0 10 8" stroke="#fff" stroke-width="4"/>
    </g>`,
  `<g transform="rotate(-8 50 40)">
    <path d="M17 30 32 14H77Q82 14 82 20V60Q82 66 77 66H32L17 50Z" fill="#51bb9a"/>
    <path d="M13 37 31 14H74Q79 14 79 19V57Q79 62 74 62H31Z" fill="#a1ebce"/>
    <circle cx="28" cy="38" r="4" fill="#fff"/><path d="M28 38Q6 40 8 25T27 19" fill="none"/>
    <path d="m45 26 9 11 9-11M45 37h18M45 43h18M54 37v13" stroke-width="3"/>
    </g>`,
  `<circle cx="64" cy="31" r="22" fill="#ffc85b"/>
    <path d="M13 65 43 14 72 65Z" fill="#bca6ff"/>
    <path d="M30 55 43 33 55 55Z" fill="#fff"/>
    <path d="m22 52 5 3m1-12 4 3m1-12 5 3m31 20-5 3" stroke-width="2"/>`,
  `<path d="M14 32 37 20 59 32 59 57 37 70 14 57Z" fill="#ffab91"/>
    <path d="M14 32 37 45 59 32 37 20Z" fill="#ffdfcc"/>
    <path d="M37 45v25l22-13V32Z" fill="#f68b72"/>
    <path d="M54 17v31a16 7 0 0 0 32 0V17Z" fill="#90caff"/>
    <ellipse cx="70" cy="17" rx="16" ry="7" fill="#d1eaff"/>
    <path d="M61 29v15" stroke="#eefaff" stroke-width="3.5"/>`,
  `<rect x="19" y="44" width="14" height="20" rx="3" fill="#f8a1ad"/>
    <rect x="43" y="33" width="14" height="31" rx="3" fill="#ffce61"/>
    <rect x="67" y="22" width="14" height="42" rx="3" fill="#78d3c4"/>
    <path d="M14 65h73M18 32 38 17l10 4L68 7m-12 1 12-1-3 11"/>`
];

function picture(i) {
  return `<svg class="art" viewBox="0 0 100 80" aria-hidden="true">
    <ellipse cx="50" cy="42" rx="45" ry="33" fill="var(--tint)" stroke="none"/>
    ${art[i]}</svg>`;
}
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const back = (url,text) => `<a class="back" href="${url}">${arrow}${esc(text)}</a>`;
const link = (href,body) => `<a class="row" href="${href}">${body}${arrow}</a>`;
const rows = arr => `<div class="rows">${arr.join('')}</div>`;
const tidy = s => s.normalize("NFKC").toLowerCase().replace(/(\d)[:：](?=\d|x)/g,'$1∶').replace(/x[:：](?=\d)/g,'x∶').replace(/[\s、，。？?！!（）()“”‘’：:的与]/g,'');
function guideForSearch(name,key){
  if(name==='按比分配'&&/[一二三四五六七八九十0-9]比[一二三四五六七八九十0-9]|昼夜|白天.{0,3}黑夜/.test(key))return true;
  if(name==='找规律'&&/第[一二三四五六七八九十0-9n]+[个幅排组行项]/.test(key))return true;
  if(name==='增加或减少后的量'&&/退票|手续费|票.{0,4}退|退.{0,4}票|赚.*赔|盈亏/.test(key))return true;
  if(name==='切开和拼起来'&&/圆柱.*[切锯截拼]|拼.*(体积|面[积变])|[切锯截].*(圆柱|几段|两半|两段)/.test(key))return true;
  if(name==='容积和水深'&&/盒子.*(多大|装|至少)|装.{0,6}盒子|能装下/.test(key))return true;
  if(name==='奇偶、质数和整除'&&/珠子|算盘|拨珠|计数器/.test(key)&&/倍数|整除|奇偶/.test(key))return true;
  if(name==='剪拼和阴影面积'&&/斜线|阴影|涂色部分面积/.test(key))return true;
  if(name==='比较大小'&&/哪个最大|哪个最小|哪个更大|哪个更小/.test(key))return true;
  if(name==='多百分之几、少百分之几'&&/(提高|降低|多|少|增[长加]|减少|下降)(了|约)?百分之几/.test(key))return true;
  if(name==='估算和选单位'&&/一张纸|纸.{0,3}厚|毫米尺|页数.*厚/.test(key))return true;
  if(name==='推理、列举和反例'&&/反例|一定.*吗|是不是一定|越大.{0,10}越大/.test(key))return true;
  if(name==='平均数'&&/人均|平均每人|平均每天|均值/.test(key))return true;
  if(name==='增加或减少后的量'&&/[一二三四五六七八九十0-9]成|现价比|增长前|减少前|原价比/.test(key))return true;
  if(name==='解方程'&&/倍.{0,4}(加|减|多|少).{0,5}(等于|是)|求[xyz]|几倍等于/.test(key))return true;
  if(name==='正比例和反比例'&&/匀速|影长|影子|漏.{0,4}(多少|几|沙|分钟)|每月.{0,4}(相同|一样)/.test(key))return true;
  if(name==='正数和负数'&&/相反数|负号|零下|负分数/.test(key))return true;
  if(name==='分数、小数和百分数互化'&&/分数/.test(key)&&/百分数|小数|化成比|写成比/.test(key)&&!/乘|减|加|除以/.test(key))return true;
  if(name==='小数计算' && /数位|百分位|十分位|千分位|数字|计数单位/.test(key) && /小数|涂色|[0-9]\.[0-9]/.test(key))return true;
  if(name==='求角的度数' && /底角|顶角|角度|几度|求角|多少度/.test(key))return true;
  if(name==='选统计图' && /选图|哪种图|什么图|选哪种统计图|哪种统计图/.test(key))return true;
  if(name==='找规律' && /规律|发现|探究|每次多|下一幅/.test(key) && /表|图|数|圆|几|哪些|接着/.test(key))return true;
  return false;
}
const broadWords = new Set('面积 时间 单位 几个 长度 多少 大小 关系 加减 乘除 比值 数量 总数'.split(' '));
function rankTopic(t,group,key){
  const name=tidy(t.name), words=[...new Set(t.keys.split(' ').map(tidy))];
  if(!key) return -1;
  // Use the operations a child actually typed, including common keyboard symbols.
  if(/[0-9]/.test(key)){
    if(/[∶]/.test(key)&&/[0-9x]∶[0-9x]/.test(key)&&t.name==='化简比和解比例')return key.length<=9?0:5.04;
    const arithmetic=/^[\d.√×+÷/·=\-*x%−π²³^]+$/i.test(key);
    if(/[a-z]/.test(key) && /[=∶]/.test(key) && t.name==='解方程' && !/[∶]/.test(key))return .1;
    if(/\d[a-z]|[a-z][+×−]/.test(key) && !key.includes('=') && t.name==='用字母写算式' && !arithmetic)return .2;
    if(/\d+÷\d+/.test(key) && !arithmetic && /问题|意思|意义|解答/.test(key) && t.name.includes('每份多少'))return .3;
    if(arithmetic){
      const count=(key.match(/[+×−÷*\-]/g)||[]).length;
      const type=count>=2?'混合运算和简算':key.includes('/')?'分数计算':key.includes('.')?'小数计算':'整数口算和竖式';
      if(t.name===type)return 0;
    }
  }
  if(name===key) return 0;
  if(guideForSearch(t.name,key))return 5.003;
  if(words.includes(key)) return name.includes(key)?0.5:1;
  if(name.includes(key)) return 2;
  if(words.some(w=>w.includes(key))) return 3;
  if(tidy(group).includes(key)) return 4;
  // Let a child paste a short question, even with quantities between the clues.
  const phrases=[name,...words].filter(w=>w.length>=2 && key.includes(w));
  const titles=t.name.split(/[、和与或]/).map(tidy);
  for(const w of titles) if(w.length>=2 && key.includes(w) && !phrases.includes(w)) phrases.push(w);
  const clues=phrases.filter(w=>!phrases.some(v=>v!==w && v.includes(w)));
  const points=clues.reduce((n,w)=>n+w.length*w.length*(broadWords.has(w)?0.3:1),0);
  if(points>0) return 5+1/points;
  if([...t.lines,...(t.detail||[])].some(s=>tidy(s).includes(key))) return 7;
  return -1;
}
const target = (i,j) => `#topic/${i}/${j}`;


const math=s=>esc(s).replace(/(\d+|x)\/(\d+|x)/g,(_,a,b)=>`<span class="frac" aria-label="${b}分之${a}"><span>${a}</span><span>${b}</span></span>`);
const number=n=>parseInt(n.split('.').pop(),10);
// Some districts restart at 1 in every section. Keep the printed section in the URL.
const sections={
  dc2024:['','口算','填空','选择','计算','方程和比例','作图','解决问题'],
  dc2025:['','填空','选择','计算','方程和比例','作图','解决问题','','口算']
};
const sectionName='零一二三四五六七八九十';
const sectionOf=part=>part.startsWith('口算.')?8:sectionName.indexOf(part.split('.')[0]);
function code(pid,part){
  return (sections[pid]?sectionOf(part)+'-':'')+number(part);
}
function label(pid,no){
  const [s,n]=String(no).split('-');
  return (n?sections[pid][s]+' · ':'')+'第'+(n||s)+'题';
}
const partSuffix=part=>part.replace(/^(?:[^.]+\.)?\d+/,'');
const byNumber=Object.fromEntries(Object.entries(solutions).map(([pid,qs])=>{
  const index=new Map();
  for(const q of qs){
    const no=code(pid,q[0]);
    if(!index.has(no))index.set(no,[]);
    index.get(no).push(q);
  }
  return [pid,index];
}));
function answerMatches(pid,q,request){
  const head=nameOf(pid);
  if(!request)return [link('#paper/'+pid,head+' · '+stamp(pid))];
  const sec=q.match(/([一二三四五六七])(?:大题|、|[.．]|[ \u3000]+|第)/)?.[1];
  return [...byNumber[pid]].filter(([no,[part]])=>{
    const s=sectionOf(part[0]);
    if(sections[pid]){
      if(sec&&s!==sectionName.indexOf(sec))return false;
      const type=sections[pid].find(t=>t&&q.includes(t));
      if(type&&type!==sections[pid][s])return false;
    }
    return number(part[0])===+request;
  }).map(([no,[part]])=>link('#paper/'+pid+'/'+no,`<span>${head} · ${label(pid,no)}<small>${esc(plans[pid+'/'+no]?.[0]||part[2])}</small></span>`));
}

const topicAt=id=>{const [i,j]=id.split('.');return groups[i].topics[j]};
const byId=id=>'#topic/'+id.replace('.','/');
const pathTo=(id,i)=>id.includes('/')?'#paper/'+id+'/via-'+i:byId(id)+'/via-'+i;
const nameOf=pid=>papers[pid].year+' 年'+papers[pid].district;
const pdf=(pid,page,label='原卷')=>`<a class="pdf" href="${esc(papers[pid].url)}${page?'#page='+page:''}" target="_blank" rel="noopener">${esc(label)}${external}</a>`;
const labelOf=x=>x.no.replace(/^([一二三四五六七八九十]+)\.(\d+)/,'$1 · 第$2题');
const proof=(title,text)=>`<div class="check"><b>${title}</b><span>${math(text)}</span></div>`;
const work=lines=>`<ol class="work">${lines.map(s=>`<li>${math(s)}</li>`).join('')}</ol>`;
const entry=(i,j,from='')=>link(target(i,j)+from,`<span>${esc(groups[i].topics[j].name)}<small>${esc(firstMoves[i][j])}</small></span>`);
// Focus on deciding between methods, without asking the child to memorize both.
const chooseWay={
  part:'直接给好评率，乘一次就够。只给中评和差评，就先从全部里减掉这两类。',
  whole:'分率不好拆，直接除。看到 10% 可以想成十份里的一份，乘 10 更快。',
  new:'想知道多了多少，分两步算。分率是几分之一，也可以直接数总份数。',
  old:'百分数能直接算就用除法。换成简单分数时可以画份数。题目要求列方程就先设 x。',
  rate:'问占全部的多少，直接除以总人数。手头只有差评中的比例，还要乘差评率。',
  change:'通常先求差。人数能约成很小的比，也可以求相差的份数再除以原份数。',
  share:'有好几样都要求，先算每份。只问锡有多重，就只化简铜和锡的比。',
  pace:'用时相同，直接比速度。看到有人已经折返，也可以比较谁先跑过折返点。',
  meet:'还要算多天的进度，先用公倍数分份。只问十天够不够，算两队十天各修了几分之几。',
  catch:'每次省的钱相同，用会费除以每次省的钱。说不清哪边减哪边，就写两种总价相等。',
  fixed:'问新的次数，先算总吨数。只问次数比，把每次运量的比反过来。',
  unit:'知道任意一组数据，先找倍数。只接着表格填一列，可以看输入每多 1，结果多多少。',
  eq:'题目指定列方程，先设 x。没有指定时，可以从已知结果倒着算回去。',
  ratio:'熟悉比例就用内外项。分数容易放反时，把两边相等的部分画成同样多的份。',
  tiers:'按段计算最容易检查。只有两档时，也可以先全按低价算，再给超出的部分补差。',
  trade:'要列出两种总价，分别算。只问能省多少，先求全年差价再扣会费。',
  round:'先用差额除以每分钟的量。担心要不要进一，就把相邻两个整分钟都代回去。',
  scale:'选图上更长、更容易量准的一边。再用另一边核对，别把长和宽配错。',
  paper:'单位不同，先换到同一单位。已经知道每厘米代表多远，就直接除。',
  real:'问几点到，按顺序加时间。只问能否按时到，也可以从截止时刻倒推。',
  convert:'记得进率就直接乘。小数刚好能化成几分之一，也可以把进率平均分。',
  point:'先列后行。把读到的两个数重新标回图上，应落在原点位。',
  move:'图形不规则，逐点移动。长方形可以先移一个角，再按原来的长宽画。',
  turn:'有公共顶点，先转邻边。沿边走时，每次都按同一方向转，最后应回到起点。',
  zoom:'给了边长就分别乘。长和宽都变成两倍时，还能用四块原图拼大图。',
  compass:'印刷尺寸准确，按比例尺量。图被缩放过，就借图中已知线段来定长度。',
  arc:'先找能当圆心的直角。两端都满足条件时，选作图空间更充足的一端即可。',
  equal:'知道三角形的底，先求高。方格图上能凑出两倍面积的长方形，也可以沿对角线分。',
  edge:'长宽高齐全，把三条棱的和乘 4。怕少算一条，就画上下两框和四根立柱。',
  flat:'能看清垂直的高，用底乘高。方格里不易数底和高，先补成长方形再减去两角。',
  circle:'知道角度，算它占整圆的几分之几。两个角恰好拼直角，就先算四分之一圆再平分。',
  solid:'给了直径，先求半径最直接。如果已知周长，也可以用半周长乘半径求底面积。',
  cone:'记得圆锥公式就倒推。容易漏掉 3，可以先把它换成同底、等体积的圆柱。',
  water:'已知水面上升多少，直接算增加的一层。只给前后水深，也可分别求体积再相减。',
  join:'先考虑两块对拼。只想用原图说明，就画出中间高度，标出高处怎样补到低处。',
  fill:'题给占比和总人数，直接乘。只缺最后一项，用总数减去其余各项。',
  fair:'要列各校优秀率就分别算。只要判断谁最高，还能找一个比例，把最高的学校和其余学校分开。',
  advice:'先回应顾客最在意的事情。支持购买要说明数据，建议暂缓也要指出还缺什么信息。',
  test:'相邻编号重复，举一处就行。也可以从第一站数到第一个对不上的位置。',
  pattern:'能看到重复顺序，除以周期看余数。只问乘积个位，还能把相同因数两两配对。',
  ask:'保留剪法，改问周长。也可以保留正方形边长，研究每行圆数和半径的关系。',
  explain:'问怎么拼，写切、排、拼。问公式怎么来，还要逐一写出长、宽、高对应什么。'
};

// Recommendations are teaching choices. Point values belong to a specific paper.
const clearFengtai='https://cdn.xschu.com/zixunzhan/17507337518222025丰台6年级数学_答案.pdf';
function markFor(key){
  const mark=paperMarks[key];
  if(!mark)return '';
  const [pid,no]=key.split('/');
  const page=mark.match(/第 (\d+)/)?.[1]||1;
  const url=pid==='ft2025'?clearFengtai:papers[pid].url;
  const clean=pid==='ft2025'&&({7:2,13:3,25:5,26:5})[no];
  const source=(text,page)=>`<a href="${esc(url)}#page=${page}" target="_blank" rel="noopener">${text}${external}</a>`;
  return `<div class="rubric"><strong>${pid==='ft2025'?'这题怎么给分':'原卷比重'}</strong>${esc(mark)}
    <div>${source(pid==='ft2025'?'查看评分参考':'查看原卷',page)}${clean?source('看清晰题面',clean):''}</div></div>`;
}
function refAt(pid,part){
  const no=code(pid,part);
  return pid+'/'+no+'/'+(byNumber[pid].get(no).findIndex(q=>q[0]===part)+1);
}
function partURL(ref,show=false){
  const [pid,no,n]=ref.split('/');
  return stepsByPart[ref]&&!show?partLink(ref):'#paper/'+pid+'/'+no+'/part-'+n;
}
function otherWays(w){
  let html='';
  for(let i=3;i<w.length;i+=3){
    const label=w[i].startsWith('另一种')?w[i]:'换个方法 · '+w[i];
    html+=`<details class="alternative"><summary>${esc(label)}</summary>
      ${work(w[i+1])}${proof('留意',w[i+2])}</details>`;
  }
  return html;
}
function written(w,lines,key,illustration='',extra=''){
  return `<div class="why"><b>${esc(w[0])}</b><span>${math(w[1])}</span></div>
    ${illustration}${work(lines)}${proof('检查',w[2])}${otherWays(w)}${extra}${markFor(key)}`;
}
function notes(...messages){
  return `<details class="more audit"><summary>再核对一下</summary>${[...new Set(messages)].filter(Boolean).map(m=>`<p>${math(m)}</p>`).join('')}</details>`;
}
function writtenPart(pid,part,lines,extra){
  const ref=refAt(pid,part);
  return written(ways[ref],lines,ref.slice(0,ref.lastIndexOf('/')),figure(pid+'/'+part,true),extra);
}
const patternIndex=patterns.map((p,i)=>({i:i+1,p}));
const caseLinks=(id,key)=>patternIndex.filter(({p})=>p[0]===id).map(({p,i})=>
  link('#case/'+i,`<span>${esc(p[1])}<small>${esc(p[3])}</small></span>`));
function patternSearch(key){
  if(key.length<2)return [];
  return patternIndex.map(({p,i})=>{
    const keywords=[p[1],...p[2].split(' ')].map(tidy);
    const weight=Math.max(...keywords.map(s=>s===key?100:key.includes(s)?s.length:0));
    return {i,p,weight};
  }).filter(x=>x.weight).sort((a,b)=>b.weight-a.weight).slice(0,3)
    .map(({p,i})=>({id:p[0],html:link('#case/'+i,`<span>${esc(p[1])}<small>${esc(pathParts(p[0]).join(' › '))}</small></span>`)}));
}
function patternFigure(n){
  const dot=[34,35,36,37,38];
  const frame=(desc,d,h=105)=>`<svg class="smallplot" viewBox="0 -3 340 ${h+6}" role="img" aria-label="${desc}" fill="none" stroke="#345279" stroke-width="1.8"><g>${d}</g></svg>`;
  const txt=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="#1d3961" font-size="15">${t}</text>`;
  if(n===26)return frame('现价四份，原价多一份，共五份',
    [0,1].map(j=>Array.from({length:4+j},(_,i)=>`<rect x="${63+51*i}" y="${11+j*49}" width="51" height="30" fill="${i===4?'#ffd690':'#d2e7ff'}"/>`).join('')+txt(31,32+49*j,j?'原价':'现价')+(j?txt(293,81,'多 1 份'):txt(293,32,'共 4 份'))).join(''));
  if(n===10)return frame('第一个正方形四根，以后每次多三根',`<g stroke-width="4"><path d="M40 70V14H96V70ZM96 14H152V70H96M152 14H208V70H152M208 14H264V70H208"/><path stroke="#da7920" d="M264 14H320V70H264"/></g>${txt(68,97,'4 根')}${txt(292,97,'添 3 根')}`);
  if(dot.includes(n))return twoCircles(0.33)+(n===36?twoCircles(0.67):'');
  return '';
}
function twoCircles(share){
  const x=20+300*share,r=150*share,R=150-r,H=2*Math.max(r,R)+32,y=H/2;
  const point=(x,label)=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#233b5a"/><text x="${x}" y="${y+21}" text-anchor="middle" stroke="none" fill="#163560" font-size="15">${label}</text>`;
  return `<svg class="smallplot" viewBox="0 0 340 ${H}" role="img" aria-label="P 把 AB 分成两条直径，每个圆心都在自己的直径中点。">
    <circle cx="${20+r}" cy="${y}" r="${r}" stroke="#3978c8" fill="#e9f3ff"/>
    <circle cx="${320-R}" cy="${y}" r="${R}" fill="#e1f6ee" stroke="#21826c"/>
    <path d="M20 ${y}H320" stroke="#345279"/>${point(20,'A')}${point(320,'B')}
    ${point(x,Math.min(r,R)<7?'':'P')}${point(20+r,'')}${point(320-R,'')}</svg>`;
}
function exampleFor(ref,n){
  const [pid,no,j]=ref.split('/'),[part,id,title,lines,test,page]=byNumber[pid].get(no)[j-1];
  const w=ways[ref],stem=questions[pid+'/'+no],caseEq=n===27&&ref==='sy2025/27/1';
  const ask=stem?(stem.length===1?stem[0]:stem[0]+' '+stem[j]):'';
  const write=caseEq?w[7]:lines;
  const name=caseEq?w[6]:w[0];
  return `<details class="reveal related">
    <summary><span>${esc(title)}<small>${esc(partName(ref))} · ${esc(name)}</small></span></summary>
    ${ask?`<p>${math(ask)}</p>`:''}${figure(pid+'/'+part,true)}
    ${work(write)}${proof('检查',caseEq?w[8]:w[2])}
    <a class="go" href="${partURL(ref,true)}">看完整解法和原卷${arrow}</a></details>`;
}
function showPattern(n){
  const [id,title,,cue,steps,check,refs]=patterns[n-1];
  const t=topicAt(id);
  const near=patternIndex.filter(({p,i})=>p[0]===id&&i!==n);
  const extra={
    16:['列方程','设左边最后有 x 颗，共有 N 颗，右边就有 N－x 颗。','左距离×x＝右距离×（N－x）。求出 x，再与原左边颗数比较。'],
    25:['先求倍数','先用新数÷原数，得出新数是原数的几倍。','再减去 1，化成百分数，按题目要求保留小数。'],
    28:['列方程','设经过 x 分钟相遇。先把两段实际路程都换成米。','甲速度×x＋乙速度×x＝总路程。合并后两边同除以速度和，再写答案。'],
    30:['合成一步','把优惠后价格看作 1，加上税以后占 1＋税率。','（标价－直降金额）×（1＋税率）＝总费用。题目另问税额时要单列。'],
    35:['先合并两个平方','先分别求半径 r 和 R，把共同的 π 提出来。','两圆面积和＝π×（r²＋R²）。不能把两半径相加再平方。']
  }[n];
  main.innerHTML=`<section class="narrow focus lessoncase t${id[0]}">
    ${back(byId(id),t.name)}
    ${trail(id)}<h1>${esc(title)}</h1>
    <div class="rule"><div>第一步</div><strong>${math(cue)}</strong></div>
    <article class="example">
      ${patternFigure(n)}${work(steps)}${proof('检查',check)}${paperTool(n)}
      ${extra?`<details class="alternative"><summary>换个方法 · ${extra[0]}</summary>${work(extra.slice(1))}</details>`:''}
    </article>
    <h2>相关真题 · 看这一步怎么写</h2>
    <article class="example relatives">${refs.map(r=>exampleFor(r,n)).join('')}</article>
    ${near.length?`<details class="more sheet"><summary>相关问法</summary>${rows(near.map(({p,i})=>link('#case/'+i,esc(p[1]))))}</details>`:''}
  </section>`;
  wireTool(n);
}

// Optional scratch work for a few easily confused questions. No defaults or saved inputs.
const sheetInputs={
  10:['共边正方形个数'],
  15:['左边距离（格）','左边珠数','右边距离（格）'],
  16:['左边距离（格）','左边珠数','右边距离（格）','右边珠数'],
  25:['原数','现在的数'],
  27:['原价（元）','原价比现价多的分率'],
  28:['第一段（厘米）','第二段（厘米）','比例尺 1∶几','甲每分钟走几米','乙每分钟走几米'],
  29:['去年产量（万吨）','增产几成'],
  30:['标价（万元）','直降（元）','税率'],
  31:['这一类的人数','这一类的占比'],
  33:['抽查总人数','其中符合的人数','全校人数'],
  34:['AB（厘米）','等分成几格','AP（厘米）'],
  35:['AB（厘米）','AP（厘米）','题中 π 取几'],
  36:['AB（厘米）','新的 AP（厘米）','题中 π 取几']
};
function paperTool(n){
  const fields=sheetInputs[n];
  if(!fields)return '';
  return `<details class="alternative helper"><summary>代入题里的数</summary>
    <form class="insert" autocomplete="off">
    ${fields.map((label,j)=>{
       const rate=/分率|税率|占比/.test(label);
       return `<label>${esc(label)}<input aria-label="${esc(label)}" inputmode="${rate?'text':'decimal'}" required maxlength="16" ${rate?'placeholder="带 % 或写分数"':''}></label>`;
    }).join('')}
    <button>看计算过程</button><output aria-live="polite"></output></form></details>`;
}
function substitute(n,inputs){
  const need=(pass,msg)=>{if(!pass)throw new Error(msg)};
  const natural=x=>Number.isInteger(x)&&x>0;
  const f=x=>String(+x.toFixed(10));
  const round=x=>Math.round((x+Number.EPSILON)*1e9)/1e9;
  const exact=(x,places=6)=>Math.abs(Number(x.toFixed(places))-x)<=Math.max(1,Math.abs(x))*Number.EPSILON*3;
  const p=(x,d=6)=>exact(x,d)?'＝'+f(x):'≈'+Number(x.toFixed(d));
  const atLeastZero=(n,j)=>(n===16&&[1,3].includes(j))||(n===30&&j===1)||(n===33&&j===1);
  const clean=inputs.map(x=>x.normalize('NFKC').replace(/\s/g,'').replace('∕','/'));
  const x=clean.map((s,j)=>{
    const rate=/分率|税率|占比/.test(sheetInputs[n][j]);
    const frac=/^(\d{1,6})\/([1-9]\d{0,5})$/.exec(s);
    need(rate?frac||/^\d+(\.\d{1,5})?%$/.test(s):/^\d+(\.\d{1,5})?$/.test(s),rate?'请把分率写成分数，或在数后加 %。':'请按标出的单位填数字，最多写五位小数。');
    const val=frac?Number(frac[1])/Number(frac[2]):rate?Number(s.slice(0,-1))/100:Number(s);
    need(val>0||atLeastZero(n,j),'请填大于 0 的数。');
    need(val<=10000000,'先检查小数点和单位。');
    return val;
  });
  const [a,b,c,d,e]=x,[A,B,C]=clean;
  const limit=(...xs)=>need(xs.every(z=>Math.abs(z)<1e10&&(z===0||Math.abs(z)>=1e-5)),'请检查数字、单位和小数点。');
  if(n===10){
    need(natural(a),'正方形个数要填正整数。');
    return ['一排 '+a+' 个正方形，第一个用 4 根。','4＋3×（'+a+'－1）＝'+(3*a+1)+'（根）。','验算　4×'+a+'－'+(a-1)+'＝'+(3*a+1)+'（根）。'];
  }
  if(n===15||n===16){
    need(x.every(Number.isInteger),'距离按格数填，珠子按颗数填，都用整数。');
    limit(a*b,c*d||0,(b+(d||0))*c);
    if(n===15){
      const y=a*b/c;need(natural(y),'不能正好挂整数颗。检查支点和孔距。');
      return [a+'×'+b+'÷'+c+'＝'+y+'（颗）。','验算　'+c+'×'+y+'＝'+a+'×'+b+'＝'+(a*b)+'。','答　右边要挂 '+y+' 颗。'];
    }
    const total=b+d,left=total*c/(a+c);
    need(total>0&&Number.isInteger(left),'只移动整颗珠子无法按这些数平衡。再数一遍格数。');
    return ['共 '+b+'＋'+d+'＝'+total+'（颗）。','平衡时左∶右＝'+c+'∶'+a+'。','左边应有 '+total+'×'+c+'÷（'+c+'＋'+a+'）＝'+left+'（颗）。',
      left===b?'两边已经平衡，不用移。':'从'+(b>left?'左':'右')+'边向'+(b>left?'右':'左')+'边移 '+Math.max(left,b)+'－'+Math.min(left,b)+'＝'+Math.abs(left-b)+'（颗）。',
      '验算　'+a+'×'+left+'＝'+c+'×'+(total-left)+'＝'+a*left+'。'];
  }
  if(n===25){
    need(b>=a,'现在的数更小。应当求降低百分之几。');
    const t=round((b-a)/a*100);limit(t);
    const ans=Number(t.toFixed(1))===t?t.toFixed(1):(Math.round(round(t*10))/10).toFixed(1);
    return ['增加量为 '+b+'－'+a+'＝'+f(b-a)+'。','（'+b+'－'+a+'）÷'+a+p(t,5)+'%。','百分号前保留一位小数，答　约提高了 '+ans+'%。'];
  }
  if(n===27){
    const y=a/(1+b);limit(y);
    const out=exact(y)?f(y):Number(y.toFixed(6));
    return ['解　设现价为 x 元。','x＋'+B+'×x＝'+A,'（1＋'+B+'）×x＝'+A,'x＝'+A+'÷（1＋'+B+'）'+p(y),'答　现价为'+(exact(y)?'':'约')+out+' 元。',...(!exact(y)?['此处显示六位小数。题目另有精度要求时，按原式重新取舍。']:[])];
  }
  if(n===28){
    const len=+(f(a+b))*c,meters=len/100,t=meters/(d+e);limit(len,t);
    need(natural(c),'比例尺的后项按题意填正整数。');
    return ['图上共 '+a+'＋'+b+'＝'+f(a+b)+'（厘米）。',f(a+b)+'×'+c+'＝'+f(len)+'（厘米）＝'+f(meters)+'（米）。','相遇时间为 '+f(meters)+'÷（'+d+'＋'+e+'）'+p(t)+'（分钟）。','答　两人'+(exact(t)?'':'约')+'经过 '+(exact(t)?f(t):Number(t.toFixed(6)))+' 分钟相遇。'];
  }
  if(n===29){
    const y=a*(1+b/10);limit(y);
    return [b+' 成＝'+f(b*10)+'%。',a+'×（1＋'+f(b*10)+'%）'+p(y)+'（万吨）。','答　今年产量'+(exact(y)?'为':'约为')+(exact(y)?f(y):Number(y.toFixed(6)))+' 万吨。'];
  }
  if(n===30){
    const z=round(a*10000),v=round(z-b),tax=c*v,total=v+tax;
    need(v>0,'标价用万元，直降用元。优惠后价格要大于 0。');
    limit(z,tax,total);
    return [a+' 万元＝'+z+' 元。','优惠后价格为 '+z+'－'+b+'＝'+v+'（元）。','购置税为 '+v+'×'+C+p(tax)+'（元）。',...(exact(tax)?[v+'＋'+f(tax)+p(total)+'（元）。']:[v+'×（1＋'+C+'）'+p(total)+'（元）。']),'答　实际要花'+(exact(total)?'':'约')+(exact(total)?f(total):Number(total.toFixed(6)))+' 元。'];
  }
  if(n===31){
    const total=Math.round(a/b);limit(total);
    need(b<=1&&natural(a)&&natural(total)&&Math.abs(a/b-total)<=Math.max(1,total)*Number.EPSILON*3,'人数要是整数，占比不能超过 100%。若图中占比是约数，请回原图核对。');
    return [a+' 人占总人数的 '+B+'。',a+'÷'+B+'＝'+total+'（人）。','答　共调查 '+total+' 人。'];
  }
  if(n===33){
    need(x.every(Number.isInteger)&&b<=a&&a<=c,'检查三个人数。符合的人数不能超过抽查总人数，抽查总人数不能超过全校人数。');
    const y=c*b/a;limit(y);
    return ['抽查中的占比为 '+b+'÷'+a+p(100*b/a,3)+'%。','全校按原比例估算。'+c+'×（'+b+'÷'+a+'）'+p(y,3)+'（人）。','答　估计有 '+Math.round(y)+' 人。抽查的比例可能与全校不同。'];
  }
  if(n===34){
    need(natural(b)&&a>c,'格数要填正整数。AP 要小于 AB。');
    const j=Math.round(b*c/a);need(natural(j)&&Math.abs(j-b*c/a)<Math.max(1,j)*Number.EPSILON*3,'P 没有落在整格上，请检查长度或等分数。');
    return ['每格长 '+a+'÷'+b+p(a/b)+'（厘米）。','从 A 出发，走 '+b+'×'+c+'÷'+a+'＝'+j+'（格）标出 P。','从 B 倒数 '+(b-j)+' 格，也应到 P。'];
  }
  need(a>b,'P 在线段里面，AP 要小于 AB。');
  need(c>=3&&c<3.15,'按题目给出的 π 值填写。');
  const r=b/2,R=round((a-b)/2),area=c*(r*r+R*R);limit(area);
  return ['PB＝'+a+'－'+b+'＝'+f(a-b)+'（厘米）。','两圆半径分别是 '+b+'÷2＝'+f(r)+'（厘米）、'+f(a-b)+'÷2＝'+f(R)+'（厘米）。',...(n===36?['按这两个半径画圆。圆心分别在 AP、PB 的中点。']:[]),
    C+'×'+f(r)+'²＋'+C+'×'+f(R)+'²'+p(area)+'（平方厘米）。',
    '答　两圆面积和'+(exact(area)?'是':'约为')+(exact(area)?f(area):Number(area.toFixed(6)))+' 平方厘米。',...(n===36?['两条直径若刚好互换，两项相加的顺序改变，和不变。']:[])];
}
function wireTool(n){
  const f=main.querySelector('.insert');
  if(!f)return;
  const out=f.querySelector('output');
  const clear=()=>{out.innerHTML='';out.className=''};
  f.oninput=clear;
  f.onsubmit=e=>{
    e.preventDefault();
    clear();
    try{
      const inputs=Array.from(f.querySelectorAll('input'),el=>el.value);
      const steps=substitute(n,inputs);
      out.innerHTML=work(steps);
      if(n===35||n===36)out.insertAdjacentHTML('afterbegin',twoCircles(Number(inputs[1].normalize('NFKC'))/Number(inputs[0].normalize('NFKC'))));
    }catch(err){out.textContent=err.message;out.className='warn'}
  };
}


function home() {
  main.innerHTML = `<section class="home">
    <h1>这道题<span>先做什么</span>？</h1>
    <div class="search">${lens}<input id="q" type="search" maxlength="500" placeholder="搜打折、圆柱或昌平2025第28题" aria-label="搜题型关键词" autocomplete="off"></div>
    <div id="results"></div>
  </section>`;
  const results = document.querySelector('#results');
  const input = document.querySelector('#q');
  function filter(){
    const q=input.value.trim().slice(0,500),key=tidy(q);
    const where=key ? '#search/'+encodeURIComponent(q) : '#map';
    if(location.hash!==where) history.replaceState(null,'',where);
    if(!key){
      const all=main.dataset.view==='all';
      results.innerHTML=`<div class="switch"><button aria-pressed="${!all}">一招解多题</button><button aria-pressed="${all}">全部题型</button></div>
      <div class="tiles">${(all?groups:methods).map((t,i)=>`<a class="tile t${all?i:[1,5,2,0,4,3][i]}" href="#${all?'group':'method'}/${i}">
      ${all?picture(i):sketch(i)}<strong>${esc(t.name||t.title)}</strong><small>${esc(t.hint)}</small></a>`).join('')}</div>
      <div class="practice-links"><a class="recall" href="#cards">12 张解题卡${arrow}</a>${all?'':`<a href="#start/1" class="challenge">先试 6 个常考小问${arrow}</a>`}</div>`;
      results.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{main.dataset.view=i?'all':'short';filter();results.querySelectorAll('button')[i].focus({preventScroll:true})});
      return;
    }
    const hits = [];
    // A paper and number can bypass a topic search.
    // District names can also be places mentioned in an arithmetic question.
    const paperKey=key.length<=14||/第\d+题|毕业卷|期末卷/.test(key)?key:'';
    const area=paperOrder.filter(pid=>paperKey.includes(papers[pid].district));
    const yr=key.match(/20[12]\d/)?.[0];
    const request=q.normalize('NFKC').replace(/20[12]\d年?/g,'').trim().match(/(?:第)?(\d{1,2})(?:题|$)/)?.[1];
    const upper=/六上|上学期|第一学期|上册/.test(key);
    const lower=/六下|下学期|第二学期|下册|毕业/.test(key);
    const extraPapers=paperResults(paperKey,yr,request,upper?'winter':'summer');
    const direct=upper?[]:area.filter(pid=>!yr||String(papers[pid].year)===yr).flatMap(pid=>answerMatches(pid,q,request));
    const other=upper||lower?[]:paperResults(paperKey,yr,request,'winter');
    if(extraPapers.length||direct.length||other.length){
      const more=other.length&&(extraPapers.length||direct.length)?'<h2>六上 · 期末</h2>':'';
      results.innerHTML=(extraPapers.length||direct.length?rows([...direct,...extraPapers]):'')+(other.length?more+rows(other):'');return
    }
    if(!area.length && yr && /^20[12]\d年?$/.test(key)){
      results.innerHTML=rows(paperOrder.filter(pid=>String(papers[pid].year)===yr).map(pid=>link('#paper/'+pid,nameOf(pid)+' · '+stamp(pid))).concat(Object.entries(practicePapers).filter(([,p])=>String(p.yr)===yr).map(([k,p])=>link('#review/'+k,esc(p.title))),link('#papers','看全部原卷')));return
    }
    const place=Object.keys(papers).find(pid=>paperKey.includes(papers[pid].district)&&(!yr||String(papers[pid].year)===yr));
    if(!upper&&place&&request){
      results.innerHTML=rows([`<a class="row" href="${esc(papers[place].url)}" target="_blank" rel="noopener">${nameOf(place)} · 这道题暂未收录解法，查看原卷${external}</a>`]);return
    }
    if(place&&!area.length){results.innerHTML=rows([link('#papers/'+place,nameOf(place)+' · 原卷')]);return}
    groups.forEach((g,i) => g.topics.forEach((t,j) => {
      const rank=rankTopic(t,g.name,key);
      if(rank>=0) hits.push({rank,i,j});
    }));
    const order=hits.sort((a,b)=>a.rank-b.rank).filter(h=>hits[0].rank>=5 || h.rank<5);
    const best=findFocus(key);
    const candidates=[...patternSearch(key),...order.filter(({i,j})=>i+'.'+j!==best?.[0]).map(({i,j})=>{
      const id=i+'.'+j, [g,m,t]=pathParts(id);
      return {id,html:link(byId(id)+'/'+encodeURIComponent(q),`<span>${esc(t)}<small>${esc(g+' › '+m)}</small></span>`)};
    })];
    if(best){
      const [id,,title]=best,[g,m,t]=pathParts(id);
      candidates.unshift({id,html:link(byId(id)+'/'+encodeURIComponent(q),`<span>${esc(title)}<small>${esc(g+' › '+m+' › '+t)}</small></span>`)});
    }
    if(key.length>=3){
      const present=new Set(candidates.map(x=>x.id));
      for(const [id,rx,title] of focusRules){
        if(present.has(id)||!rx.test(key))continue;
        present.add(id);
        const html=link(byId(id)+'/'+encodeURIComponent(q),`<span>${esc(title)}<small>${esc(pathParts(id).join(' › '))}</small></span>`);
        candidates.push({id,html});
        if(candidates.length>=6)break;
      }
    }
    const items=prioritize(candidates);
    results.innerHTML = items.length ? rows(items.slice(0,5))+(items.length>5?`<details class="more"><summary>更多相关题型</summary>${rows(items.slice(5))}</details>`:'')
      : '<p role="status">再加一个条件。比如“占总数的几分之几”或“每份一样多”。</p><a class="back" href="#mind">从导图里找</a>';
  }
  try { if(location.hash.startsWith('#search/')) input.value=decodeURIComponent(location.hash.slice(8)); } catch {}
  input.oninput=filter;
  input.onkeydown=e=>{if(e.key==='Enter' && !e.isComposing) results.querySelector('.row')?.click()};
  filter();
}
function quick(set,at){
  const [pid,part,question,hint,trap,pictureKey]=quickChecks[set][at];
  const [,id,,lines,test,page]=solutions[pid].find(q=>q[0]===part);
  const linkAt=(s,n,c)=>`<a href="#quick/${s}/${n}" class="go">${c}${arrow}</a>`;
  const last=at===quickChecks[set].length-1;
  main.innerHTML=`<section class="narrow focus quick">
   ${back('#map','找题型')}
   <h1>你会先做哪一步？</h1>
   <div class="lineup" aria-label="选择问题">${quickChecks[set].map((_,n)=>`<a href="#quick/${set}/${n}" ${n===at?'aria-current="step"':''}>${n+1}</a>`).join('')}</div>
   <article class="example">
    <div class="tag"><b>真题简述</b>${nameOf(pid)} · 第${number(part)}题${partSuffix(part)}${pdf(pid,page)}</div>
    <p>${math(question)}</p>${pictureKey?figure(pictureKey,false):''}
    <details class="reveal hint"><summary>只看第一步</summary><p>${math(hint)}</p></details>
    <details class="reveal solution"><summary>对照完整解法</summary>
     ${writtenPart(pid,part,lines,notes(trap,test))}
     <a class="go" href="${byId(id)}">复习 · ${topicAt(id).name}${arrow}</a>
    </details>
   </article>
   <div class="pager">${linkAt(1-set,at,'换一道同类题')}${last?(set?'<a class="go" href="#mind">回到导图</a>':linkAt(1,0,'再看一组')):linkAt(set,at+1,'下一题')}</div>
   <p class="note">先口头列式。会了就跳过。卡住时先看一步，再换一道试试。</p>
  </section>`;
}


function group(i) {
  const g=groups[i];
  main.dataset.view='all';
  main.innerHTML=`<section class="narrow t${i}">
    ${back('#map','全部题型')}
    <h1>${picture(i)}${g.name}</h1>
    ${rows(g.topics.map((t,j)=>entry(i,j)))}
  </section>`;
}
function method(i) {
  const t=methods[i];
  main.dataset.view='short';
  if(+i===0){
    main.innerHTML=`<section class="narrow focus t1">${back('#map','一招解多题')}
      <h1>${sketch(0)}${t.title}</h1>${productView('1.0',true)}
      <details class="more sheet"><summary>题里给的是省下的钱呢？</summary>
        <p>先算省下的占几成，再用省下的钱除以这个比例。</p>
        <a class="go" href="#review/yq23w/39">八五折便宜 27 元${arrow}</a></details>
      </section>`;
    return;
  }
  main.innerHTML=`<section class="narrow focus t${[1,5,2,0,4,3][i]}">
    ${back('#map','一招解多题')}
    <h1>${sketch(i)}${t.title}</h1>
    <div class="rule"><div>${t.cue}</div><strong>${t.rule}</strong></div>
    <h2>先口头列式，再揭开答案</h2>
    <div>
    ${t.cases.map(([tag,q,a,id],n)=>{
      const x=lessons[id], [pid,no]=x?[x.paper,x.no]:id.split('/');
      return `<article class="example">
        <div class="tag"><b>${tag}</b>${nameOf(pid)} · ${label(pid,x?code(pid,no):no)}</div>
        <p>${math(q)}</p>
        <details class="reveal"><summary>看算式</summary>
          <p class="equation">${math(a)}</p>
          <a class="go" href="${pathTo(id,i)}">看完整解法${arrow}</a>
        </details></article>`}).join('')}
    ${proof('检查',t.check)}</div>
  </section>`;
}

// Each number points to an existing topic in the same group.
const branches = [
  [['认识数',[0,1,2,9,12]], ['计算与方程',[8,3,4,5,13,6]], ['计量与时间',[7,10,11]]],
  [['占比与互化',[0,6]], ['看增减',[1,2]], ['折扣与利息',[3,4,5]]],
  [['比和比例',[0,1,2,3]], ['行程与工程',[4,5,6]], ['数量与费用',[9,7,8,10]]],
  [['角与多边形',[7,0,1]], ['圆与剪拼',[2,3,8]], ['位置与变化',[4,5,6]]],
  [['面积和体积',[0,1,2,7]], ['装水与排水',[3,4]], ['看形状',[5,6]]],
  [['图表与平均数',[1,0,8,2,3]], ['机会大小',[4]], ['规律与推理',[5,6,7]]]
];

function mindMap(i,selected) {
  const group=groups[i];
  const overview=!group;
  const center=overview ? '北京小学数学' : group.name;
  const nodes=overview ? groups.map((g,n)=>`
    <div class="arm t${n}" data-from="center">
      <a class="hub" id="hub${n}" href="#mind/${n}">${picture(n)}<b>${g.name}</b></a>
      <span class="twig">${branches[n].map(([name],k)=>`<a class="bud" data-from="hub${n}" href="#mind/${n}/b${k}">${esc(name)}</a>`).join('')}</span>
    </div>`).join('') :
    branches[i].map(([name,ids],n)=>`
      <div class="arm${selected===n?' picked':''}">
        <h2 id="hub${n}" class="hub" data-from="center">${name}</h2>
        <div class="twig">${ids.map(j=>`<a class="bud" data-from="hub${n}" href="#mind/${i}/${j}"><span>${esc(group.topics[j].name)}<small>${esc(firstMoves[i][j])}</small></span>${arrow}</a>`).join('')}</div>
      </div>`).join('');
  main.innerHTML=`<section class="mind ${overview?'overview':'branch t'+i}">
    ${overview ? mapTabs(false) : back('#mind','总图')}
    ${overview?'':'<p class="maphelp">先读题目最后一句，找它要你求什么。</p>'}
    <div class="diagram">
      <svg class="wires" aria-hidden="true"></svg>
      <h1 id="center">${overview?'<img src="icon.svg" alt="">':picture(i)}${center}</h1>
      ${nodes}
    </div>
  </section>`;
  const board=main.querySelector('.diagram');
  const svg=board.querySelector('.wires');
  const curves=[];
  for(const end of board.querySelectorAll('[data-from]')) {
    const start=board.querySelector('#'+end.dataset.from);
    const node=end.matches('.arm') ? end.querySelector('.hub') : end;
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('stroke',getComputedStyle(node).getPropertyValue('--wire'));
    path.setAttribute('stroke-width',start.id==='center'?3.5:2.5);
    svg.append(path);
    curves.push({start,node,path});
  }
  function draw(){
    const origin=board.getBoundingClientRect();
    const compact=getComputedStyle(board).getPropertyValue('--compact').trim()==='1';
    for(const {start,node,path} of curves) {
      const a=start.getBoundingClientRect(), b=node.getBoundingClientRect();
      if(!b.width){path.setAttribute('d','');continue}
      let x=a.left+a.width/2-origin.left, y=a.top+a.height/2-origin.top;
      let u=b.left+b.width/2-origin.left, v=b.top+b.height/2-origin.top;
      if(compact && overview){
        const sign=Math.sign(v-y);
        y+=sign*(a.height/2-4); v-=sign*(b.height/2-4);
        path.setAttribute('d',`M${x},${y} C${x},${(y+v)/2} ${u},${(y+v)/2} ${u},${v}`);
      }else if(compact && start.id==='center'){
        path.setAttribute('d',`M${x},${y} H26 Q10,${y} 10,${y+16} V${v-14} Q10,${v} 24,${v} H${u}`);
      }else{
        const sign=Math.sign(u-x);
        x+=sign*(a.width/2-3);u-=sign*(b.width/2-3);
        const mid=(x+u)/2;
        path.setAttribute('d',`M${x},${y} C${mid},${y} ${mid},${v} ${u},${v}`);
      }
    }
  }
  draw();
  resizeMap=new ResizeObserver(draw);
  resizeMap.observe(board);
  for (const {node} of curves) resizeMap.observe(node);
}
let resizeMap;



function topic(i,j,query,fromMind=false,via) {
  const g=groups[i],t=g.topics[j],id=i+'.'+j,x=lessons[id];
  const key=query ? tidy(decodeURIComponent(query)) : '';
  const showMore=key && t.extra && [t.extra,...t.detail].some(s=>
    tidy(s).includes(key) || key.includes(tidy(s)) ||
    t.keys.split(' ').some(w=>w.length>=2 && key.includes(w) && s.includes(w)));
  const related=caseLinks(id,key);
  const actual=code(x.paper,x.no),current=byNumber[x.paper]?.has(actual)?{no:actual}:null;
  const others=Object.entries(byNumber).flatMap(([pid,index])=>[...index].flatMap(([no,qs])=>
    qs.flatMap(([part,tag,title],n)=>{
      const ref=pid+'/'+no+'/'+(n+1);
      if(tag!==id||pid===x.paper&&no===actual&&(!partSuffix(part)||x.no.endsWith(partSuffix(part))))return [];
      return [link(partURL(ref),`<span>${esc(title)}<small>${partName(ref)} · ${esc(ways[ref][0])}</small></span>`)];
    })));
  const model=location.hash.split('/')[4];
  const from=via?back('#method/'+via+(via==='0'&&/^[1-7]$/.test(model)?'/'+model:''),methods[via].title):fromMind?back('#mind/'+i,g.name+'导图'):query?back('#search/'+query,'搜索结果'):back('#group/'+i,g.name);
  const prompt=figure(id,false),answer=id==='3.8'?figure('cp2025/14①',true):figure(id,true);
  const guide=guideFor(id,key);
  const options=browseRules.filter(r=>r[0]===id && (!key || r!==findFocus(key,id)));
  const hints=options.length?`<div class="extra-tips">${options.map(([,,title,tip])=>`<details><summary>${esc(title)}</summary><p>${math(tip)}</p></details>`).join('')}</div>`:'';
  const general=`<div class="method">${t.lines.map(line=>`<p>${math(line)}</p>`).join('')}
      ${t.extra?`<h3>${esc(t.extra)}</h3>${t.detail.map(s=>`<p>${math(s)}</p>`).join('')}`:''}
      ${proof('检查',t.check)}${hints}</div>`;
  main.innerHTML=`<section class="narrow focus t${i}">
    ${from}
    ${trail(id,true)}<h1>${esc(t.name)}</h1>
    <div class="rule"><div>${esc(guide?guide[0]:firstMoves[i][j])}</div><strong>${math(guide?guide[1]:coreSteps[i][j])}</strong></div>
    ${cardForTopic(id)}
    ${productView(id)}
    ${id==='3.8'?cutGuide(key):''}
    ${['1.0','5.0'].includes(id)?shareExample():''}
    ${guide||query?`<details class="more sheet" ${showMore?'open':''}><summary>看这类题的解法</summary>${general}</details>`:''}
    <article class="example lesson">
      <div class="tag"><b>真题简述</b>${nameOf(x.paper)} · ${id==="3.8"?labelOf(x).replace("①",""):labelOf(x)}${pdf(x.paper,x.page)}</div>
      <p>${math(x.ask)}</p>${prompt}
      <details class="reveal"><summary>看卷面写法 · 两种方法</summary>
        ${written(lessonWays[id],x.work,x.paper+'/'+actual,answer,notes(x.verify,x.trap))}
        ${current?`<a class="go" href="#paper/${x.paper}/${current.no}">放回试卷看${arrow}</a>`:''}
      </details>
    </article>
    ${related.length?`<details class="more sheet patternLinks" ${key?'open':''}><summary>换一种问法怎么算？</summary>${rows(related)}</details>`:''}
    ${query||guide?'':`<details class="more sheet"><summary>${related.length?'这类题的规则':'换一种问法怎么算？'}</summary>${general}</details>`}
    ${mapExample(id)}
    ${others.length?`<details class="more sheet"><summary>同类真题 · ${others.length} 问</summary>${rows(others)}</details>`:''}
  </section>`;
}

const paperOrder=['cp2026','sy2026','fs2026','cp2025','dc2025','ft2025','sy2025','pg2025','fs2025','ft2024','dc2024','ft2023','dx2023','my2023'];
const stamp=pid=>pid==='cp2025'?'第 1–28 题':'全卷解法';
function library(id) {
  const all=Object.keys(papers).sort((a,b)=>papers[b].year-papers[a].year || papers[a].district.localeCompare(papers[b].district,'zh'));
  const winter=id==='winter';
  const allMetadata=[...Object.values(papers),...Object.values(practicePapers)].filter(p=>(p.term==='winter')===winter);
  const districts=[...new Set(allMetadata.map(p=>p.district))].sort((a,b)=>a.localeCompare(b,'zh'));
  const years=[...new Set(allMetadata.map(p=>p.year||p.yr))].sort((a,b)=>(Number(b)||0)-(Number(a)||0));
  const options=arr=>arr.map(v=>`<option>${v}</option>`).join('');
  main.innerHTML=`<section class="narrow library focus"><h1>北京六年级数学真题</h1>
    <div class="terms" aria-label="选择学期"><a href="#papers" ${winter?'':'aria-current="page"'}>六下 · 毕业</a><a href="#papers/winter" ${winter?'aria-current="page"':''}>六上 · 期末</a></div>
    ${winter?'':`<div class="startpair"><a class="swap starter" href="#sample/1">试 10 道大题${arrow}</a><a class="swap second" href="#basic/0/0">试 6 道小题${arrow}</a></div>`}
    <div class="filters">
      <select aria-label="选择地区"><option value="">全部地区</option>${options(districts)}</select>
      <select aria-label="选择年份"><option value="">全部年份</option>${options(years)}</select>
    </div><div id="list"></div></section>`;
  const [district,year]=main.querySelectorAll('select');
  const pick=Object.hasOwn(papers,id)&&papers[id];
  if(pick){district.value=pick.district;year.value=String(pick.year)}
  function show(){
    const matches=winter?[]:all.filter(pid=>(!district.value || district.value===papers[pid].district)&&(!year.value || year.value===String(papers[pid].year)));
    const guided=paperOrder.filter(pid=>matches.includes(pid));
    const extra=replayIndex(district.value,year.value,winter);
    const plain=matches.filter(pid=>!solutions[pid]&&!['2017门头沟','2017朝阳','2022丰台','2022东城'].includes(pid));
    const title=pid=>`<b>${papers[pid].district}</b><span>${papers[pid].year} 年${papers[pid].kind}</span>`;
    document.querySelector('#list').innerHTML=matches.length||extra ?
     (guided.length?'<h2>按题号看解法</h2>'+rows(guided.map(pid=>`<div class="dual"><a class="paper" href="#paper/${pid}">${title(pid)}<small>${stamp(pid)}${arrow}</small></a>${pdf(pid)}</div>`)):'')+
     extra+(plain.length?'<h2>更多原卷</h2>'+rows(plain.map(pid=>`<a class="row paper" href="${esc(papers[pid].url)}" target="_blank" rel="noopener">${title(pid)}${external}</a>`)):'')
      :'<p role="status">这个学期暂时没有匹配的试卷。</p><button type="button">看全部真题</button>';
    const reset=main.querySelector('button');
    if(reset) reset.onclick=()=>{year.value=district.value='';show()};
  }
  district.onchange=year.onchange=show;show();
}
const firstBig={ft2025:27,cp2025:23,fs2025:21,cp2026:23,sy2026:25,fs2026:22,pg2025:13,sy2025:25,my2023:24,dx2023:24,ft2024:27,ft2023:27};
function big(pid,n){
  const s=n.split('-')[0];
  if(sections[pid])return ['作图','解决问题'].includes(sections[pid][s]);
  return +n>=firstBig[pid];
}
function shortList(){
  main.innerHTML=`<section class="narrow focus exam">
    ${back('#papers','全部真题')}
    <h1>先试 10 道大题</h1>
    <p class="short-note">先写算式。卡住只看这一步。数值对了，还要核对过程和单位。</p>
    ${rows(sampler.map(([id,text],i)=>{
      const [pid,no]=id.split('/');
      return link('#sample/'+(i+1),`<span>${i+1}　${text}<small>${nameOf(pid)} · ${label(pid,no)}</small></span>`);
    }))}
  </section>`;
}
function sampleAt(n){
  if(!/^(10|[1-9])$/.test(n))return shortList();
  const [pid,no]=sampler[n-1][0].split('/');
  paper(pid,no,null,null,true,+n);
}

// Keys for practice keep the original paper and question number.
const bridge={
 'fs2026/25/2':'差评共 13＋2＋4＋5＝24（人）。评价总人数＝24÷6%＝400（人）。',
 'cp2025/28/2':'步行 16 人占 10%，总人数＝16÷10%＝160（人）。',
 'fs2025/25/2':'足球 70 人占 35%，总人数＝70÷35%＝200（人）。',
 'fs2025/25/3':'总人数＝70÷35%＝200（人）。排球有 200－70－38－27＝65（人）。',
 'fs2025/27/2':'9÷6＝10.5÷7＝12÷8＝13.5÷9＝1.5。',
 'fs2025/27/3':'9÷6＝10.5÷7＝12÷8＝13.5÷9＝1.5。机身长 a 米时，操作区边长为 1.5a 米。',
 'ft2025/33/3':'桶壁两侧各厚 1 厘米，内直径＝42－1×2＝40（厘米）。',
 'pg2025/18/4':'E 校优秀的有 200 人。一班优秀 200×21%＝42（人），三班优秀 200×12%＝24（人）。',
 'sy2025/29/2':'黏土体积不变，12×5×2＝120（立方厘米）。',
 'sy2025/25/2':'按原图 1 厘米代表 4 米，6÷4＝1.5（厘米）。',
 'cp2026/28/2':'足球 30 人占 25%，总人数＝30÷25%＝120（人）。',
 'sy2026/28/2':'原长减去剩余长度，5、10、15 分钟分别烧掉 1、2、3 厘米。',
 'sy2026/28/3':'每分钟烧掉（10－9）÷5＝0.2（厘米）。',
 'sy2026/30/2':'总人数＝84÷70%＝120（人）。重度近视有 120×5%＝6（人）。',
 'sy2026/30/3':'从扇形图直接读出重度近视占 5%。',
 'dc2025/6-6/2':'步行的 30 人占 20%，总人数＝30÷20%＝150（人）。',
 'dc2024/7-6/2':'地铁 15 分钟占 10%，总用时＝15÷10%＝150（分钟）。',
 'dx2023/30/2':'从两图中找自信心低的一组。调查人数＝15÷3%＝500（人）。',
 'dx2023/30/3':'参加调查的有 15÷3%＝500（人）。自信心较低的占 100%－3%－40%－225÷500＝12%。',
 'ft2023/30/2':'用排开水的体积算手镯体积，3.14×5²×0.04＝3.14（立方厘米）。',
 'fs2026/26/2':'若图中 2 表示半径，上部沙量为 π×2²×3÷3＝4π，下部为 π×3²×3÷3＝9π，单位均为立方厘米。'
};
const priorConditions={
 'fs2025/21/2':1,'ft2025/27/2':1,'pg2025/18/4':3,'sy2026/25/5':4,'sy2025/25/2':1,
 'my2023/24/2':1,'my2023/24/3':1,'my2023/29/2':1,'dx2023/24/2':1,'dx2023/24/3':1,
 'ft2024/27/2':1,'ft2023/34/2':1
};
const routeIndex=new Map(routes.flatMap((r,i)=>r.items.map(a=>[a[0],[i,a]])));
function partLink(ref,tail=''){
  const [pid,no,n]=ref.split('/');
  return '#paper/'+pid+'/'+no+'/ask-'+n+tail;
}
function partName(ref){
  const [pid,no,n]=ref.split('/');
  return nameOf(pid)+' · '+label(pid,no)+partSuffix(byNumber[pid].get(no)[n-1][0]);
}
function routeMap(i,slug){
  const r=routes[i],current=r.items.find(a=>a[0]===slug)||r.items.find(a=>a[0]===['whole','meet','tiers','zoom','solid','fill'][i]);
  main.innerHTML=`<section class="mind decide solve t${r.color}">
    ${mapTabs('routes')}
    <div class="paths">${routes.map((g,j)=>`<a href="#routes/${j}" ${i===j?'aria-current="page"':''}>${g.tab}</a>`).join('')}</div>
    <div class="fork">
      <div class="trunk"><h1>${r.title}</h1><p>${math(r.lead)}</p>
      <button class="cover" type="button" aria-pressed="false">遮住算式</button></div>
      <div class="forks">${r.items.map(a=>{
        const [key,cue,rule,check,refs]=a;
        const pair=refs.find(ref=>ways[ref].length>3);
        const sample=pair&&ways[pair];
        return `<details class="sprig" name="branch" data-key="${key}" ${a===current?'open':''}>
          <summary><b>${cue}</b><strong>${math(rule)}</strong></summary>
          <p class="mini">${math(shortExamples[key][0])}<b>${math(shortExamples[key][1])}</b></p>
          <p>${math(check)}</p>
          <a class="go" href="${partLink(refs[0],'-map')}">看原题 · ${partName(refs[0])}${arrow}</a>
          ${nextPart[refs[0]]?`<a class="go toTry" href="${partLink(nextPart[refs[0]],'-map')}">换卷试一步 · ${partName(nextPart[refs[0]])}${arrow}</a>`:''}
          ${pair?`<details class="more pick"><summary>两种写法，怎么选？</summary>
            <p><b>${esc(sample[0])} · ${esc(sample[3])}</b>${math(chooseWay[key])}</p>
            <a class="go" href="${partURL(pair,true)}">看两种写法 · ${partName(pair)}${arrow}</a>
          </details>`:`<p>${math(chooseWay[key])}</p>`}
          <span class="count">收录的 14 份解答中，有 ${new Set(refs.map(x=>x.split('/')[0])).size} 份用到这一步。</span>
          ${refs.length>1?`<details class="more"><summary>全部真题</summary>${refs.map(x=>`<a class="go" href="${partLink(x,'-map')}"><span>${partName(x)}<small>${esc(ways[x][0])}</small></span>${arrow}</a>`).join('')}</details>`:''}
         </details>`;
      }).join('')}</div>
    </div>
  </section>`;
  const root=main.querySelector('.solve'),btn=root.querySelector('.cover');
  const leaves=[...root.querySelectorAll('.sprig')];
  btn.onclick=()=>{
    const hide=root.classList.toggle('masked');
    if(hide)leaves.forEach(x=>x.open=false);
    btn.textContent=hide?'显示算式':'遮住算式';
    btn.setAttribute('aria-pressed',hide);
  };
  for(const leaf of leaves)leaf.ontoggle=()=>{
    if(leaf.open&&root.isConnected){
      leaves.filter(x=>x!==leaf).forEach(x=>x.open=false);
      history.replaceState(null,'','#routes/'+i+'/'+leaf.dataset.key);
    }
  };
  if(slug)requestAnimationFrame(()=>{
    const active=root.querySelector('.sprig[open]');
    if(active&&root.isConnected&&active.getBoundingClientRect().bottom>innerHeight)active.scrollIntoView({block:'center'});
  });
}
function entryBox(id,ans,unit){
  const choice=/^[ABCD]$/.test(ans);
  return `<form class="entry" data-id="${id}" autocomplete="off">
    <div class="inputrow">${choice?Array.from('ABCD',c=>`<button value="${c}">${c}</button>`).join(''):
     `<input type="text" aria-label="只填结果，单位已给出" inputmode="decimal" placeholder="填结果" maxlength="36">
     <span>${unit}</span><button>核对</button>`}
    </div><div class="feedback" role="status"></div></form>`;
}
function equalNumber(text,expected){
  const raw=text.normalize('NFKC').replace(/。/g,'.').trim().replace(/%$/,'');
  const parse=t=>{
    if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t))return null;
    const [a,b='']=t.split('.');
    return [BigInt((a||'0')+b),10n**BigInt(b.length)];
  };
  const [x,y='1',...rest]=raw.split(/\s*\/\s*/);
  const a=parse(x),b=parse(y),c=parse(expected);
  if(rest.length||!a||!b||!b[0]||!c)return null;
  return a[0]*b[1]*c[1]===a[1]*b[0]*c[0];
}
function wireEntries(){
  main.querySelectorAll('.entry').forEach(f=>{
    const key=f.dataset.id,isBasic=key.startsWith('b-');
    const [,set,at]=key.split('-');
    const [a,u]=isBasic?basics[+at][+set+1].slice(3,5):numericAnswers[key];
    const feedback=f.querySelector('.feedback'),el=f.querySelector('input');
    const clear=()=>{
      feedback.textContent='';
      f.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-pressed'));
    };
    f.oninput=clear;
    f.onsubmit=e=>{
      e.preventDefault();clear();
      const v=el?el.value.trim():e.submitter.value;
      const valid=el?(!u.includes('%')&&/[%％]$/.test(v)?null:equalNumber(v,a)):v===a;
      if(valid===null){
        feedback.textContent='请只填数字。分数可以写成 1/2，分母不能为 0。';
        feedback.className='feedback warn';el?.focus();return;
      }
      if(!el)e.submitter.setAttribute('aria-pressed',true);
      const holder=f.closest('.example'),hint=holder.querySelector('.hint');
      feedback.className=valid?'feedback ok':'feedback warn';
      if(!valid){
        hint.open=true;
        const miss=!isBasic&&mistakes[key]?.find(([x])=>equalNumber(v,x));
        feedback.textContent=miss?miss[1]:'再试一次。先看看下面这一步。';
      }else{
        hint.open=false;
        feedback.textContent=isBasic?('结果正确。'+basics[+at][+set+1][6]):'结果正确。'+stepsByPart[key][1];
        if(!isBasic&&nextPart[key])feedback.insertAdjacentHTML('beforeend',`<a class="go" href="${partLink(nextPart[key],holder.dataset.return||'')}">换张卷试这一步${arrow}</a>`);
      }
    };
  });
}
function basicAt(set,at){
  const [pid,part,text,a,u,hint,check]=basics[at][set+1];
  const [,id,,lines,test,page]=solutions[pid].find(q=>q[0]===part);
  const go=(s,n,t)=>`<a class="go" href="#basic/${s}/${n}">${t}${arrow}</a>`;
  main.innerHTML=`<section class="narrow focus quick basics">
    ${back('#papers','看真题')}
    <h1>先试 6 道小题</h1>
    <div class="lineup">${basics.map((_,j)=>`<a href="#basic/${set}/${j}" ${at===j?'aria-current="step"':''}>${j+1}</a>`).join('')}</div>
    <article class="example">
      <div class="tag"><b>${set?'第二组':'第一组'}</b>${nameOf(pid)} · ${label(pid,code(pid,part))}${partSuffix(part)}${pdf(pid,page)}</div>
      <p class="stem">${math(text)}</p>${entryBox('b-'+set+'-'+at,a,u)}
      <details class="reveal hint"><summary>只看第一步</summary><p>${math(hint)}</p></details>
      <details class="reveal solution"><summary>看卷面写法</summary>
        ${trail(id)}${writtenPart(pid,part,lines,notes(test))}<a class="go" href="${byId(id)}">${basics[at][0]}${arrow}</a>
      </details>
    </article>
    <div class="pager">${go(1-set,at,'换张卷试这一步')}${at<5?go(set,at+1,'下一题'):`<a class="go" href="#sample/1">试一道大题${arrow}</a>`}</div>
    <p class="note">先在纸上算，再填结果。会了就过。卡住的那一步，换张卷再试。</p>
  </section>`;
  wireEntries();
}
function bigQuestions(key,subset,trial,practice,target,at=0){
  const [pid,no]=key.split('/'),prompt=questions[key],plan=plans[key],single=prompt.length===1;
  const image=key==='sy2026/25'?shunyiGrid():key==='sy2026/28'?candle(false):
    ['cp2025/28','cp2026/28'].includes(key)?twoCharts(pid==='cp2026',false):
    ['cp2025/23','fs2026/22'].includes(key)?gridFig(key+'①',false):extraPrompt(key)||extraCharts(key);
  const active=target&&subset[target-1]?target:0;
  const need=active&&priorConditions[key+'/'+active];
  const section=([part,id,title,lines,test,page],j)=>{
    const ref=key+'/'+(j+1),follow=nextPart[ref];
    const [hint,check,tag]=stepsByPart[ref],[i,item]=routeIndex.get(tag);
    const ask=single?prompt[0]:prompt[j+1];
    const answer=numericAnswers[ref];
    return `<article class="example attempt t${routes[i].color}" data-return="${at?'-start'+at:trial?'-sample'+trial:''}" id="question-${j+1}">
      <p class="ask">${math(ask)}${page!==subset[0][5]?pdf(pid,page,'第 '+page+' 页'):''}</p>
      ${single?image:key==='ft2025/34'?gradePie(5+j,false):''}
      ${answer?entryBox(ref,...answer):''}
      <details class="reveal hint"><summary>只看第一步</summary>
        ${trail(id)}<p>${math(hint)}</p>
        <a class="go" href="#routes/${i}/${tag}">看解法图 · ${item[1]}${arrow}</a>
      </details>
      <details class="reveal solution" ${practice?'':'open'}>
        <summary>看卷面写法</summary>
        ${written(ways[ref],active&&bridge[ref]?[bridge[ref],...lines]:lines,key,figure(pid+'/'+part,true),
          `<details class="more audit"><summary>怎样验算或复查</summary><p>${math(check)}</p>${test!==check?`<p>${math(test)}</p>`:''}
            <a class="go" href="${byId(id)}">${topicAt(id).name}${arrow}</a>
          </details>`)}
        ${follow?`<a class="go again" href="${partLink(follow,at?'-start'+at:trial?'-sample'+trial:'')}">换张卷试这一步${arrow}</a>`:''}
      </details>
    </article>`;
  };
  const body=active?section(subset[active-1],active-1):subset.map(section).join('');
  return `<section class="statement${single?' solo':''}">
    <div class="tag"><b>${trial?nameOf(pid)+' · '+label(pid,no):active?nameOf(pid)+' · 只试这一问':'真题简述'}</b>
      <button type="button" aria-expanded="${!practice}" aria-controls="full">${practice?'展开解法':'遮住解法'}</button></div>
    ${single?'':`<p>${math(prompt[0])}</p>${image}`}
    ${need?`<p class="before">先看题里给的条件<br>${math(prompt[need])}</p>`:''}
    ${active&&subset.length>1?`<details class="more context"><summary>展开全题</summary>
      ${prompt.slice(1).map((s,j)=>j+1===active?'':`<p>${math(s)}</p>`).join('')}
      <a class="go" href="#paper/${key}/practice">做全题${arrow}</a></details>`:''}
    ${plan&&!active?`<details class="more order" ${practice?'':'open'}><summary>哪几问可以分开做？</summary>
       <div class="plan"><b>${plan[1]}</b><p>${plan[2]}</p></div>
      </details>`:''}
  </section>
  <div id="full">${body}</div>`;
}
function coverWork(){
  const btn=main.querySelector('.statement button');
  if(!btn)return;
  const solutions=Array.from(main.querySelectorAll('.attempt .solution'));
  const label=()=>{
    const visible=solutions.some(s=>s.open);
    btn.textContent=visible?'遮住解法':solutions.length>1?'展开全部解法':'展开解法';
    btn.setAttribute('aria-expanded',String(visible));
  };
  solutions.forEach(d=>d.addEventListener('toggle',label));
  btn.onclick=()=>{
    const hide=solutions.some(d=>d.open);
    main.querySelectorAll('details').forEach(d=>d.open=false);
    if(!hide)solutions.forEach(d=>d.open=true);
    if(hide)main.querySelectorAll('form').forEach(f=>{f.reset();f.oninput()});
    label();
  };
  label();
  wireEntries();
}

// Six steps with the most distinct papers in this sample. A different paper for each.
const warmup=['cp2025/28/1','fs2026/22/3','cp2026/28/3','fs2025/25/2','pg2025/15/1','sy2025/30/3'];
function startAt(at){
  const [pid,no,n]=warmup[at-1].split('/');
  paper(pid,no,null,null,true,null,+n,false,at);
}
function paper(pid,which,via,origin,practice,trial,target=0,fromMap=false,at=0,returnFlow='') {
  const index=byNumber[pid],nums=[...index.keys()],i=nums.indexOf(which);
  const no=nums[i],subset=index.get(no),url='#paper/'+pid;
  const key=pid+'/'+no,plan=plans[key],prompt=questions[key];
  const from=fromMap&&stepsByPart[key+'/'+target]?.[2];
  const returnTo=from?'#routes/'+routeIndex.get(from)[0]+'/'+from:null;
  const jump=(n,text)=>n?`<a class="go" href="${url}/${n}">${text}</a>`:'<span></span>';
  const grid=keys=>`<div class="numbers">${keys.map(n=>`<a href="${url}/${n}" aria-label="${label(pid,n)}">${number(index.get(n)[0][0])}</a>`).join('')}</div>`;
  const choose=()=>sections[pid]?sections[pid].map((text,s)=>text?`<h2>${s===8?'':sectionName[s]+'　'}${text}</h2>${grid(nums.filter(n=>n.startsWith(s+'-')))}`:'').join(''):`<h2>选题号看参考解法</h2>${grid(nums)}`;
  const next=trial===sampler.length?'#sample':'#sample/'+(trial+1);
  const tag=trial?'第 '+trial+' 题 / '+sampler.length:label(pid,no)+(target&&subset?.[target-1]?partSuffix(subset[target-1][0]):'');
  const refBack=/^start([1-6])$/.test(returnFlow)?back('#start/'+returnFlow.slice(5),'回到六问'):/^sample(10|[1-9])$/.test(returnFlow)?back('#sample/'+returnFlow.slice(6),'回到十题'):null;
  const homeLink=refBack?refBack:at?back('#map','找题型'):returnTo?back(returnTo,'回到解法图'):trial?back('#sample','选题号'):origin?back('#choose/'+origin,'回到问法导图'):via?back('#method/'+via,methods[via].title):back(no?url:'#papers',no?nameOf(pid)+' · 换题号':'全部真题');
  main.innerHTML=`<section class="narrow focus exam">
    ${homeLink}
    ${at?`<div class="lineup">${warmup.map((_,j)=>`<a href="#start/${j+1}" aria-label="第 ${j+1} 问" ${at===j+1?'aria-current="step"':''}>${j+1}</a>`).join('')}</div>`:''}
    ${no?`<h1>${tag}${pdf(pid,subset[0][5],'原卷第 '+subset[0][5]+' 页')}</h1>
      ${prompt?bigQuestions(key,subset,trial,practice,target,at):`<div id="full">
      ${subset.map(([part,id,title,lines,test,page],j)=>target&&j+1!==target?'':`<article class="example">
        <h2>${partSuffix(part)} ${esc(title)}${page!==subset[0][5]?pdf(pid,page,'第 '+page+' 页'):''}</h2>
        ${trail(id)}${writtenPart(pid,part,lines,notes(test))}
        <a class="go" href="${byId(id)}">${esc(topicAt(id).name)}${arrow}</a></article>`).join('')}
      </div>`}
      ${target&&!prompt&&subset.length>1?`<a class="go" href="${url}/${no}">看这一题的其他小问${arrow}</a>`:''}
      ${at?`<div class="pager">
        <a class="go" href="${at>1?'#start/'+(at-1):'#map'}">${at>1?'‹ 上一问':'回首页'}</a>
        <a class="go onward" href="${at<warmup.length?'#start/'+(at+1):'#sample'}">${at<warmup.length?'会了，下一问':'试做整道大题'}${arrow}</a></div>
        <p class="note">从 14 份试卷的大题里，选了出现卷数最多的 6 类。先写在纸上。会的就跳过，卡住只看第一步。</p>`:
        trial?`<div class="pager">
        <a class="go" href="${trial>1?'#sample/'+(trial-1):'#sample'}">${trial>1?'‹ 上一题':'选题号'}</a>
        <a class="go onward" href="${next}">${trial===sampler.length?'回到题单':'下一题 ›'}</a>
      </div>`:`<div class="pager">${jump(nums[i-1],'‹ 上一题')}<a class="go" href="${url}">选题号</a>${jump(nums[i+1],'下一题 ›')}</div>`}`:
      `<h1>${nameOf(pid)}${pdf(pid,1,'打开原卷')}</h1>
      ${sections[pid]?'<a class="go" href="#big/'+pid+'">直接看大题 ↓</a>':''}
      ${choose()}
      <h2 id="big">直接看大题</h2>
      ${rows(nums.filter(n=>big(pid,n)).map(n=>{
       const parts=index.get(n);
       return link(url+'/'+n,`<span>${sections[pid]?label(pid,n):n}　${esc(plans[pid+'/'+n]?.[0]||parts[0][2])}${parts.length>1?`<small>${parts.length} 个小问</small>`:''}</span>`)
      }))}`}
    <p class="note">${!at&&prompt&&subset.some((_,j)=>numericAnswers[key+'/'+(j+1)]&&(!target||j+1===target))?'自动核对只看结果。过程和单位也要写全。':''}${pid==='cp2025'?'收录第 1–28 题。':''}解法供参考。作图和开放题可以有其他正确答法。</p>
  </section>`;
  coverWork();
}


function encodeURIComponentSafe(s) {
  try { return encodeURIComponent(decodeURIComponent(s)) } catch { return '' }
}

function render(){
  const [route,i,j,raw]=location.hash.slice(1).split('/');
  const via=/^via-[0-5]$/.test(raw)?raw.at(-1):null;
  const q=via?null:raw && encodeURIComponentSafe(raw);
  resizeMap?.disconnect();
  resizeMap=null;
  const section = ['paper','sample','basic','review'].includes(route)?'papers':['choose','try','routes','cards'].includes(route)?'mind':['papers','mind'].includes(route) ? route : 'map';
  nav.forEach(a=>a.hash==='#'+section ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  if(route==='quick' && /^[01]$/.test(i) && /^[0-5]$/.test(j)) quick(+i,+j);
  else if(route==='cards') showCard(i,j);
  else if(route==='case' && /^[1-9][0-9]?$/.test(i)&&patterns[+i-1]) showPattern(+i);
  else if(route==='basic') basicAt(i==='1'?1:0,/^[0-5]$/.test(j)?+j:0);
  else if(route==='routes') routeMap(/^[0-5]$/.test(i)?+i:0,j);
  else if(route==='start') startAt(/^[1-6]$/.test(i)?+i:1);
  else if(route==='review'&&Object.hasOwn(practicePapers,i)) replay(i,j);
  else if(route==='sample') sampleAt(i);
  else if(route==='paper' && Object.hasOwn(solutions,i)) paper(i,j,via,/^from-[0-5]$/.test(raw)?raw.at(-1):null,raw==='practice'||/^ask-/.test(raw),null,Number(/^(?:ask|part)-([1-9][0-9]?)(?:-map|-start[1-6]|-sample(?:10|[1-9]))?$/.exec(raw)?.[1]||0),raw?.endsWith('-map'),0,raw?.split('-')[2]);
  else if(route==='try' && /^[0-5]$/.test(i)) transfer(+i);
  else if(route==='choose') chooseMap(/^[0-5]$/.test(i)?+i:0);
  else if(route==='method' && /^\d+$/.test(i) && methods[i]) method(i);
  else if(route==='papers' && Object.hasOwn(solutions,i)) paper(i);
  else if(route==='papers') library(i);
  else if(route==='steps' && /^([a-z]{2}20\d\d)-\d+$/.test(i) && solutions[i.split('-')[0]]) paper(...i.split('-'));
  else if(route==='mind'){
    const validGroup=/^[0-9]$/.test(i) && groups[i];
    if(validGroup && /^\d+$/.test(j) && groups[i].topics[j]) topic(i,j,null,true);
    else mindMap(validGroup ? i : undefined,/^b[0-2]$/.test(j)?+j[1]:undefined);
  }
  else if(route==='group' && /^\d+$/.test(i) && groups[i]) group(i);
  else if(route==='topic' && /^\d+$/.test(i) && /^\d+$/.test(j) && groups[i]?.topics[j]) topic(i,j,q,false,via);
  else home();
  wireProducts();
  if(route==='method'&&i==='0'&&/^[1-7]$/.test(j)){
    const menu=main.querySelector('.product select');
    menu.value=j;
    menu.onchange();
  }
  document.title=main.querySelector('h1').textContent.trim()+' · 开卷数学';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
  if(route==='mind'&&main.querySelector('.picked'))main.querySelector('.picked').scrollIntoView({block:'center'});
  if(route==='paper'&&j==='big')document.getElementById('big')?.scrollIntoView();
}
window.addEventListener('hashchange',render);
document.querySelector('header').onclick=e=>{
  const a=e.target.closest('a');
  if(a && a.hash===location.hash)render();
};
render();
