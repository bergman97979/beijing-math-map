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
const tidy = s => s.normalize("NFKC").toLowerCase().replace(/[\s、，。？?！!（）()“”‘’：:的与]/g,'');
const broadWords = new Set('面积 时间 单位 几个 长度 多少 大小 关系 加减 乘除 比值 数量 总数'.split(' '));
function rankTopic(t,group,key){
  const name=tidy(t.name), words=[...new Set(t.keys.split(' ').map(tidy))];
  if(!key) return -1;
  if(name===key) return 0;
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

function home() {
  main.innerHTML = `<section class="home">
    <h1>这道题<span>考什么</span>？</h1>
    <div class="search">${lens}<input id="q" type="search" placeholder="搜关键词，比如打折、圆柱" aria-label="搜题型关键词" autocomplete="off"></div>
    <div id="results"></div>
  </section>`;
  const results = document.querySelector('#results');
  const input = document.querySelector('#q');
  const tiles = groups.map((g,i) => `<a class="tile t${i}" href="#group/${i}">
    ${picture(i)}<strong>${g.name}</strong><small>${g.hint}</small></a>`).join('');
  function filter(){
    const q = input.value.trim(), key = tidy(q);
    history.replaceState(null,'',key ? '#search/'+encodeURIComponent(q) : '#map');
    if(!key) { results.innerHTML=`<div class="tiles">${tiles}</div>`; return; }
    const hits = [];
    groups.forEach((g,i) => g.topics.forEach((t,j) => {
      const rank=rankTopic(t,g.name,key);
      if(rank<0) return;
      hits.push({rank,html:link(target(i,j)+'/'+encodeURIComponent(q),esc(t.name))});
    }));
    results.innerHTML = hits.length ? rows(hits.sort((a,b)=>a.rank-b.rank).filter(h=>hits[0].rank>=5 || h.rank<5).map(h=>h.html))
      : '<p role="status">没找到，试试更短的词。</p><a class="back" href="#map">看全部题型</a>';
  }
  try { if(location.hash.startsWith('#search/')) input.value=decodeURIComponent(location.hash.slice(8)); } catch {}
  input.oninput=filter;
  input.onkeydown=e=>{if(e.key==='Enter' && !e.isComposing) results.querySelector('.row')?.click()};
  filter();
}

function group(i) {
  const g=groups[i];
  main.innerHTML=`<section class="narrow t${i}">
    ${back('#map','全部题型')}
    <h1>${picture(i)}${g.name}</h1>
    ${rows(g.topics.map((t,j)=>link(target(i,j),esc(t.name))))}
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
        <div class="twig">${ids.map(j=>`<a class="bud" data-from="hub${n}" href="#mind/${i}/${j}">${esc(group.topics[j].name)}${arrow}</a>`).join('')}</div>
      </div>`).join('');
  main.innerHTML=`<section class="mind ${overview?'overview':'branch t'+i}">
    ${overview ? '<p class="prompt">点一个分支，看看有哪些题型</p>' : back('#mind','总图')}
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


function topic(i,j,query,fromMind=false) {
  const g=groups[i], t=g.topics[j], p=papers[t.paper];
  const key=query ? tidy(decodeURIComponent(query)) : '';
  const showMore=key && t.extra && [t.extra,...t.detail].some(s=>
    tidy(s).includes(key) || key.includes(tidy(s)) ||
    t.keys.split(' ').some(w=>w.length>=2 && key.includes(w) && s.includes(w))
  );
  const label=t.number.includes('（') ? '第'+t.number.replace('（','题（') : t.number.includes('、') ? '第'+t.number.replace('、','大题第')+'小题' : '第'+t.number.replace(/[①②③④]$/, '')+'题'+(t.number.match(/[①②③④]$/)?.[0]||'');
  main.innerHTML=`<section class="narrow t${i}">
    ${fromMind ? back('#mind/'+i,g.name+'导图') : query ? back('#search/'+query,'搜索结果') : back('#group/'+i,g.name)}
    <h1>${esc(t.name)}</h1>
    <div class="method">${t.lines.map(line=>`<p>${esc(line)}</p>`).join('')}
      ${t.extra ? `<details class="more" ${showMore?"open":""}><summary>${esc(t.extra)}</summary>${t.detail.map(s=>`<p>${esc(s)}</p>`).join('')}</details>` : ''}
      <div class="check"><b>检查</b><span>${esc(t.check)}</span></div>
    </div>
    <a class="source" href="${esc(p.url)}#page=${t.page}" target="_blank" rel="noopener">
      <b>看原题 ${external}</b><span>${p.year} 年${p.district} · ${label}</span>
    </a></section>`;
}

function library(id) {
  const all=Object.values(papers).sort((a,b)=>b.year-a.year || a.district.localeCompare(b.district,'zh'));
  const districts=[...new Set(all.map(p=>p.district))].sort((a,b)=>a.localeCompare(b,'zh'));
  const years=[...new Set(all.map(p=>p.year))];
  const options=arr=>arr.map(v=>`<option>${v}</option>`).join('');
  main.innerHTML=`<section class="narrow library"><h1>北京六年级数学真题</h1>
    <div class="filters">
      <select aria-label="选择地区"><option value="">全部地区</option>${options(districts)}</select>
      <select aria-label="选择年份"><option value="">全部年份</option>${options(years)}</select>
    </div><div id="list"></div></section>`;
  const [district,year]=main.querySelectorAll('select');
  const pick=papers[id];
  if(pick){district.value=pick.district;year.value=String(pick.year)}
  function show(){
    const matches=all.filter(p=>(!district.value || district.value===p.district)&&(!year.value || year.value===String(p.year)));
    document.querySelector('#list').innerHTML=matches.length ? rows(matches.map(p=>
      `<a class="row paper" href="${esc(p.url)}" target="_blank" rel="noopener"><b>${p.district}</b>
        <span>${p.year} 年${p.kind}</span>${external}</a>`))
      :'<p role="status">这一年还没找到这一区的整卷。</p><button type="button">看全部真题</button>';
    const reset=main.querySelector('button');
    if(reset) reset.onclick=()=>{year.value=district.value='';show()};
  }
  district.onchange=year.onchange=show;
  show();
}

function encodeURIComponentSafe(s) {
  try { return encodeURIComponent(decodeURIComponent(s)) } catch { return '' }
}

function render(){
  const [route,i,j,raw]=location.hash.slice(1).split('/');
  const q = raw && encodeURIComponentSafe(raw);
  resizeMap?.disconnect();
  resizeMap=null;
  const section = ['papers','mind'].includes(route) ? route : 'map';
  nav.forEach(a=>a.hash==='#'+section ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  if(route==='papers') library(i);
  else if(route==='mind'){
    const validGroup=/^[0-9]$/.test(i) && groups[i];
    if(validGroup && /^\d+$/.test(j) && groups[i].topics[j]) topic(i,j,null,true);
    else mindMap(validGroup ? i : undefined);
  }
  else if(route==='group' && /^\d+$/.test(i) && groups[i]) group(i);
  else if(route==='topic' && /^\d+$/.test(i) && /^\d+$/.test(j) && groups[i]?.topics[j]) topic(i,j,q);
  else home();
  document.title=main.querySelector('h1').textContent.trim()+' · 开卷数学';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
window.addEventListener('hashchange',render);
document.querySelector('header').onclick=e=>{
  const a=e.target.closest('a');
  if(a && a.hash===location.hash)render();
};
render();
