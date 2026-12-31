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
function home() {
  main.innerHTML = `<section class="home">
    <h1>这道题<span>先做什么</span>？</h1>
    <div class="search">${lens}<input id="q" type="search" placeholder="搜打折、圆柱或昌平2025第28题" aria-label="搜题型关键词" autocomplete="off"></div>
    <div id="results"></div>
  </section>`;
  const results = document.querySelector('#results');
  const input = document.querySelector('#q');
  function filter(){
    const q=input.value.trim(),key=tidy(q);
    const where=key ? '#search/'+encodeURIComponent(q) : '#map';
    if(location.hash!==where) history.replaceState(null,'',where);
    if(!key){
      const all=main.dataset.view==='all';
      results.innerHTML=`<div class="switch"><button aria-pressed="${!all}">一招解多题</button><button aria-pressed="${all}">全部题型</button></div>
      <div class="tiles">${(all?groups:methods).map((t,i)=>`<a class="tile t${all?i:[1,5,2,0,4,3][i]}" href="#${all?'group':'method'}/${i}">
      ${all?picture(i):sketch(i)}<strong>${esc(t.name||t.title)}</strong><small>${esc(t.hint)}</small></a>`).join('')}</div>
      ${all?'':`<a href="#start/1" class="challenge">先试 6 个常考小问${arrow}</a>`}`;
      results.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{main.dataset.view=i?'all':'short';filter();results.querySelectorAll('button')[i].focus({preventScroll:true})});
      return;
    }
    const hits = [];
    // A paper and number can bypass a topic search.
    const area=paperOrder.filter(pid=>key.includes(papers[pid].district));
    const yr=key.match(/20[12]\d/)?.[0];
    const request=q.normalize('NFKC').replace(/20[12]\d年?/g,'').trim().match(/(?:第)?(\d{1,2})(?:题|$)/)?.[1];
    const direct=area.filter(pid=>!yr||String(papers[pid].year)===yr).flatMap(pid=>answerMatches(pid,q,request));
    if(direct.length){results.innerHTML=rows(direct);return}
    if(!area.length && yr && /^20[12]\d年?$/.test(key)){
      results.innerHTML=rows(paperOrder.filter(pid=>String(papers[pid].year)===yr).map(pid=>link('#paper/'+pid,nameOf(pid)+' · '+stamp(pid))).concat(link('#papers','看全部原卷')));return
    }
    const place=Object.keys(papers).find(pid=>key.includes(papers[pid].district)&&(!yr||String(papers[pid].year)===yr));
    if(place&&request){
      results.innerHTML=rows([`<a class="row" href="${esc(papers[place].url)}" target="_blank" rel="noopener">${nameOf(place)} · 这道题暂未收录解法，查看原卷${external}</a>`]);return
    }
    if(place&&!area.length){results.innerHTML=rows([link('#papers/'+place,nameOf(place)+' · 原卷')]);return}
    groups.forEach((g,i) => g.topics.forEach((t,j) => {
      const rank=rankTopic(t,g.name,key);
      if(rank>=0) hits.push({rank,i,j});
    }));
    const order=hits.sort((a,b)=>a.rank-b.rank).filter(h=>hits[0].rank>=5 || h.rank<5);
    const items=order.map(({i,j})=>entry(i,j,'/'+encodeURIComponent(q)));
    results.innerHTML = items.length ? rows(items.slice(0,5))+(items.length>5?`<details class="more"><summary>更多相关题型</summary>${rows(items.slice(5))}</details>`:'')
      : '<p role="status">试试更短的词，比如“水深”或“路程”。</p><a class="back" href="#mind">从导图里找</a>';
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
     ${figure(pid+'/'+part,true)}${work(lines)}${proof('易错',trap)}${proof('检查',test)}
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
  main.innerHTML=`<section class="narrow focus t${[1,5,2,0,4,3][i]}">
    ${back('#map','一招解多题')}
    <h1>${sketch(i)}${t.title}</h1>
    <div class="rule"><div>${t.cue}</div><strong>${t.rule}</strong></div>
    <h2>先口头列式，再揭开答案</h2>
    ${t.cases.map(([tag,q,a,id],n)=>{
      const x=lessons[id], [pid,no]=x?[x.paper,x.no]:id.split('/');
      return `<article class="example">
        <div class="tag"><b>${tag}</b>${nameOf(pid)} · ${label(pid,x?code(pid,no):no)}</div>
        <p>${math(q)}</p>
        <details class="reveal"><summary>看算式</summary>
          <p class="equation">${math(a)}</p>
          <a class="go" href="${pathTo(id,i)}">看完整解法${arrow}</a>
        </details></article>`}).join('')}
    ${proof('检查',t.check)}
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

function mindMap(i) {
  const group=groups[i];
  const overview=!group;
  const center=overview ? '北京小学数学' : group.name;
  const nodes=overview ? groups.map((g,n)=>`
    <a class="arm t${n}" data-from="center" href="#mind/${n}">
      <span class="hub" id="hub${n}">${picture(n)}<b>${g.name}</b></span>
      <span class="twig">${branches[n].map(([name])=>`<span class="bud" data-from="hub${n}">${esc(name)}</span>`).join('')}</span>
    </a>`).join('') :
    branches[i].map(([name,ids],n)=>`
      <div class="arm">
        <h2 id="hub${n}" class="hub" data-from="center">${name}</h2>
        <div class="twig">${ids.map(j=>`<a class="bud" data-from="hub${n}" href="#mind/${i}/${j}"><span>${esc(group.topics[j].name)}<small>${esc(firstMoves[i][j])}</small></span>${arrow}</a>`).join('')}</div>
      </div>`).join('');
  main.innerHTML=`<section class="mind ${overview?'overview':'branch t'+i}">
    ${overview ? mapTabs(false) : back('#mind','总图')}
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
  const also=Object.entries(byNumber).flatMap(([pid,index])=>[...index].flatMap(([no,qs])=>{
    const hit=qs.find(q=>q[1]===id);
    return hit?[{pid,no,title:hit[2]}]:[];
  }));
  const actual=code(x.paper,x.no);
  const current=byNumber[x.paper]?.has(actual)?{no:actual}:null;
  const others=also.filter(z=>z.pid!==x.paper||z.no!==actual);
  const from=via?back('#method/'+via,methods[via].title):fromMind?back('#mind/'+i,g.name+'导图'):query?back('#search/'+query,'搜索结果'):back('#group/'+i,g.name);
  const prompt=figure(id,false),answer=figure(id,true);
  const guide=guideFor(id,key);
  const general=`<div class="method">${t.lines.map(line=>`<p>${math(line)}</p>`).join('')}
      ${t.extra?`<h3>${esc(t.extra)}</h3>${t.detail.map(s=>`<p>${math(s)}</p>`).join('')}`:''}
      ${proof('检查',t.check)}</div>`;
  main.innerHTML=`<section class="narrow focus t${i}">
    ${from}
    <h1>${esc(t.name)}</h1>
    <div class="rule"><div>${esc(guide?guide[0]:x.cue.replace(/。$/,''))}</div><strong>${math(guide?guide[1]:x.first)}</strong></div>
    ${guide||query?`<details class="more sheet" ${showMore?'open':''}><summary>看这类题的解法</summary>${general}</details>`:''}
    <article class="example lesson">
      <div class="tag"><b>真题简述</b>${nameOf(x.paper)} · ${labelOf(x)}${pdf(x.paper,x.page)}</div>
      <p>${math(x.ask)}</p>${prompt}
      <details class="reveal"><summary>看分步解法</summary>
        ${answer}${work(x.work)}
        ${proof('验算',x.verify)}${proof('易错',x.trap)}
        ${current?`<a class="go" href="#paper/${x.paper}/${current.no}">放回试卷看${arrow}</a>`:''}
      </details>
    </article>
    ${query||guide?'':`<details class="more sheet"><summary>换一种问法怎么算？</summary>${general}</details>`}
    ${others.length?`<details class="more sheet"><summary>同类真题</summary>${rows(others.map(z=>link('#paper/'+z.pid+'/'+z.no,`<span>${esc(z.title)}<small>${nameOf(z.pid)} · ${label(z.pid,z.no)}</small></span>`)))}</details>`:''}
  </section>`;
}

const paperOrder=['cp2026','sy2026','fs2026','cp2025','dc2025','ft2025','sy2025','pg2025','fs2025','ft2024','dc2024','ft2023','dx2023','my2023'];
const stamp=pid=>pid==='cp2025'?'第 1–28 题':'全卷解法';
function library(id) {
  const all=Object.keys(papers).sort((a,b)=>papers[b].year-papers[a].year || papers[a].district.localeCompare(papers[b].district,'zh'));
  const districts=[...new Set(all.map(pid=>papers[pid].district))].sort((a,b)=>a.localeCompare(b,'zh'));
  const years=[...new Set(all.map(pid=>papers[pid].year))];
  const options=arr=>arr.map(v=>`<option>${v}</option>`).join('');
  main.innerHTML=`<section class="narrow library focus"><h1>北京六年级数学真题</h1>
    <div class="startpair"><a class="swap starter" href="#sample/1">试 10 道大题${arrow}</a><a class="swap second" href="#basic/0/0">试 6 道小题${arrow}</a></div>
    <div class="filters">
      <select aria-label="选择地区"><option value="">全部地区</option>${options(districts)}</select>
      <select aria-label="选择年份"><option value="">全部年份</option>${options(years)}</select>
    </div><div id="list"></div></section>`;
  const [district,year]=main.querySelectorAll('select');
  const pick=Object.hasOwn(papers,id)&&papers[id];
  if(pick){district.value=pick.district;year.value=String(pick.year)}
  function show(){
    const matches=all.filter(pid=>(!district.value || district.value===papers[pid].district)&&(!year.value || year.value===String(papers[pid].year)));
    const guided=paperOrder.filter(pid=>matches.includes(pid));
    const plain=matches.filter(pid=>!solutions[pid]);
    const title=pid=>`<b>${papers[pid].district}</b><span>${papers[pid].year} 年${papers[pid].kind}</span>`;
    document.querySelector('#list').innerHTML=matches.length ?
     (guided.length?'<h2>按题号看解法</h2>'+rows(guided.map(pid=>`<div class="dual"><a class="paper" href="#paper/${pid}">${title(pid)}<small>${stamp(pid)}${arrow}</small></a>${pdf(pid)}</div>`)):'')+
     (plain.length?'<h2>更多原卷</h2>'+rows(plain.map(pid=>`<a class="row paper" href="${esc(papers[pid].url)}" target="_blank" rel="noopener">${title(pid)}${external}</a>`)):'')
      :'<p role="status">这一年还没找到这一区的整卷。</p><button type="button">看全部真题</button>';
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
        return `<details class="sprig" name="branch" data-key="${key}" ${a===current?'open':''}>
          <summary><b>${cue}</b><strong>${math(rule)}</strong></summary>
          <p class="mini">${math(shortExamples[key][0])}<b>${math(shortExamples[key][1])}</b></p>
          <p>${math(check)}</p>
          <a class="go" href="${partLink(refs[0],'-map')}">看原题 · ${partName(refs[0])}${arrow}</a>
          ${nextPart[refs[0]]?`<a class="go toTry" href="${partLink(nextPart[refs[0]],'-map')}">换卷试一步 · ${partName(nextPart[refs[0]])}${arrow}</a>`:''}
          <span class="count">收录的 14 份解答中，有 ${new Set(refs.map(x=>x.split('/')[0])).size} 份用到这一步。</span>
          ${refs.length>1?`<details class="more"><summary>全部真题</summary>${refs.map(x=>`<a class="go" href="${partLink(x,'-map')}">${partName(x)}${arrow}</a>`).join('')}</details>`:''}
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
        ${work(lines)}${proof('核对',test)}<a class="go" href="${byId(id)}">${basics[at][0]}${arrow}</a>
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
        <p>${math(hint)}</p>
        <a class="go" href="#routes/${i}/${tag}">看解法图 · ${item[1]}${arrow}</a>
      </details>
      <details class="reveal solution" ${practice?'':'open'}>
        <summary>看卷面写法</summary>
        ${figure(pid+'/'+part,true)}
        ${work(active&&bridge[ref]?[bridge[ref],...lines]:lines)}
        ${proof('检查',check)}
        <details class="more"><summary>怎样验算或复查</summary><p>${math(test)}</p>
          <a class="go" href="${byId(id)}">${topicAt(id).name}${arrow}</a>
        </details>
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
      ${subset.map(([part,id,title,lines,test,page])=>`<article class="example">
        <h2>${partSuffix(part)} ${esc(title)}${page!==subset[0][5]?pdf(pid,page,'第 '+page+' 页'):''}</h2>
        ${figure(pid+'/'+part,true)}
        ${work(lines)}${proof('检查',test)}
        <a class="go" href="${byId(id)}">${esc(topicAt(id).name)}${arrow}</a></article>`).join('')}
      </div>`}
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
  const section = ['paper','sample','basic'].includes(route)?'papers':['choose','try','routes'].includes(route)?'mind':['papers','mind'].includes(route) ? route : 'map';
  nav.forEach(a=>a.hash==='#'+section ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  if(route==='quick' && /^[01]$/.test(i) && /^[0-5]$/.test(j)) quick(+i,+j);
  else if(route==='basic') basicAt(i==='1'?1:0,/^[0-5]$/.test(j)?+j:0);
  else if(route==='routes') routeMap(/^[0-5]$/.test(i)?+i:0,j);
  else if(route==='start') startAt(/^[1-6]$/.test(i)?+i:1);
  else if(route==='sample') sampleAt(i);
  else if(route==='paper' && Object.hasOwn(solutions,i)) paper(i,j,via,/^from-[0-5]$/.test(raw)?raw.at(-1):null,raw==='practice'||/^ask-/.test(raw),null,Number(/^ask-([1-9])(?:-map|-start[1-6]|-sample(?:10|[1-9]))?$/.exec(raw)?.[1]||0),raw?.endsWith('-map'),0,raw?.split('-')[2]);
  else if(route==='try' && /^[0-5]$/.test(i)) transfer(+i);
  else if(route==='choose') chooseMap(/^[0-5]$/.test(i)?+i:0);
  else if(route==='method' && /^\d+$/.test(i) && methods[i]) method(i);
  else if(route==='papers' && Object.hasOwn(solutions,i)) paper(i);
  else if(route==='papers') library(i);
  else if(route==='steps' && /^([a-z]{2}20\d\d)-\d+$/.test(i) && solutions[i.split('-')[0]]) paper(...i.split('-'));
  else if(route==='mind'){
    const validGroup=/^[0-9]$/.test(i) && groups[i];
    if(validGroup && /^\d+$/.test(j) && groups[i].topics[j]) topic(i,j,null,true);
    else mindMap(validGroup ? i : undefined);
  }
  else if(route==='group' && /^\d+$/.test(i) && groups[i]) group(i);
  else if(route==='topic' && /^\d+$/.test(i) && /^\d+$/.test(j) && groups[i]?.topics[j]) topic(i,j,q,false,via);
  else home();
  document.title=main.querySelector('h1').textContent.trim()+' · 开卷数学';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
  if(route==='paper'&&j==='big')document.getElementById('big')?.scrollIntoView();
}
window.addEventListener('hashchange',render);
document.querySelector('header').onclick=e=>{
  const a=e.target.closest('a');
  if(a && a.hash===location.hash)render();
};
render();
