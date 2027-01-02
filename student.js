'use strict';
// Three doors, one shared question view. All navigation is local to the URL.
const primaryTitles=['数与计算','分数与百分数','比和应用题','平面图形','立体图形','统计与规律'];
const primaryClues=['小数、单位、方程','打折、增长、占比','分配、路程、收费','圆、三角形、周长','圆柱、体积、装水','看图表、平均数'];
const doors=[
 ['mind','思维导图','看题里的词，找解法','M6 5h12v8H6zM12 13v5M5 22v-4h14v4M2 22h6v5H2zM16 22h6v5h-6z'],
 ['forms','题型地图','按大题、选择题、填空题练习','M5 4h17v22H5zM9 10h9M9 15h9M9 20h5'],
 ['papers','试卷索引','选一张卷子，按题号查','M3 9h22v16H3zM5 9V5h8l3 4M8 14h12M8 19h7']
];
const pageKinds=['大题','选择','填空','计算','作图','判断说理'];
const htmlDecode=s=>{try{return decodeURIComponent(s||'')}catch{return ''}};
const noHead=(s,n)=>String(s).length>n?String(s).slice(0,n)+'…':s;
const practiceLabel=id=>String(id).replace(/^([一二三四五六七八九十]+)(?:（(\d+)）|(\d+))/,(_,s,a,b)=>s+'（'+(a||b)+'）').replace(/^(\d+)/,'第$1题');
const miniLink=(u,name)=>`<a class="jump" href="${esc(u)}">${esc(name)}${arrow}</a>`;
const panelHead=(title,sub,prev='#map',up='首页')=>`${back(prev,up)}<h1>${esc(title)}</h1>${sub?`<p class="lead">${esc(sub)}</p>`:''}`;
const inside=(html,extra='')=>{main.innerHTML=`<section class="learn ${extra}">${html}</section>`};
const selectLine=(url,title,desc='')=>link(url,`<span>${esc(title)}${desc?`<small>${esc(desc)}</small>`:''}</span>`);
const returnUrl=to=>to+'?from='+encodeURIComponent(location.hash.slice(1)||'map');
function arrived(){
 const raw=htmlDecode(location.hash.split('?from=')[1]);
 // Only accept an internal return address. Do not store visits or answers.
 return /^(?:map|mind|forms|search|topic|papers|review|paper|case|solve)(?:\/|$)/.test(raw)&&raw.length<2700&&!/[<>"'\s]/.test(raw)?'#'+raw:'';
}
function backTo(fallback,word){
 const prev=arrived();
 if(!prev)return back(fallback,word);
 const key=prev.slice(1).split(/[/?]/)[0];
 if(/^#(?:paper|review)\/[^/?]+(?:\?|$)/.test(prev))return back(prev,'选题号');
 return back(prev,({map:'首页',forms:'题型地图',mind:'思维导图',topic:'返回解法',case:'返回解法',solve:'返回步骤',papers:'试卷索引',search:'搜索结果',review:'返回题目',paper:'返回题目'})[key]);
}
function findBox(){
 return `<form class="find-box" role="search" autocomplete="off">${lens}<input id="q" type="search" maxlength="180" placeholder="输入题里的词，如打折、圆柱" aria-label="输入题里的词，或区、年份和题号"><button type="submit">查一查</button></form>
 <div id="results" aria-live="polite"></div>`;
}
function home(){
 main.innerHTML=`<section class="learn start">
 <div class="welcome"><h1>这道题，第一步怎么写？</h1>${findBox()}</div>
 <div id="intro">
 <div class="doors">${doors.map(([to,name,clue,d])=>`<a href="#${to}" class="door">
 <svg aria-hidden="true" viewBox="0 0 28 30"><path d="${d}"/></svg><div><b>${name}</b><small>${clue}</small></div>${arrow}</a>`).join('')}</div>
 <article class="demo">
 <div class="demo-cap"><b>先试一道</b><small>延庆 · 六年级上学期</small></div>
 <p class="stem">运动服打八五折，<strong>便宜了 27 元</strong>。原价多少元？</p>
 <div class="dLine"><span>27 元是原价的百分之几？</span>
 <div class="dOpts">${[85,15].map(n=>`<button type="button" aria-pressed="false" data-rate="${n}">${n}%</button>`).join('')}</div></div>
 <div class="dResult" aria-live="polite"></div>
 </article></div></section>`;
 bindFinder('map');
 const feedback=document.querySelector('.dResult');
 const buttons=document.querySelectorAll('[data-rate]');
 for(const b of buttons)b.onclick=()=>{
  buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  const right=b.dataset.rate==='15';
  feedback.innerHTML=`<div class="bar-model" role="img" aria-label="原价是百分之百，付了百分之八十五，省下百分之十五"><b>付了 85%</b><b>省了 15%</b></div>
   ${right?`<p>对！省下的 27 元占原价的 15%。</p><p class="sum">原价＝27 ÷ 15% ＝ 180（元）</p>
   <div class="dBottom"><span>验算　180 − 180 × 85% ＝ 27（元）</span>${miniLink('#review/tz23w/3?from=map','换一道打折题')}</div>`:
    `<p>85% 是付的钱。题里给的 27 元是省下的钱。用 100% 减去 85%，再选一次。</p>`}`;
  feedback.closest('article').scrollIntoView({block:'nearest'});
 };
}
function bindFinder(origin){
 const input=document.querySelector('#q'),results=document.querySelector('#results');
 const intro=main.querySelector?.('#intro');
 function filter(){
  const q=input.value.trim().slice(0,180),key=tidy(q);
  const where=key?'#search/'+encodeURIComponent(q)+(origin==='mind'?'?mind':''):'#'+origin;
  if(location.hash!==where)history.replaceState(null,'',where);
  if(intro)intro.hidden=!!key;
  if(!key){results.innerHTML='';return}
  const types=matchingTopics(q,key);
  const general=types.length&&key.length<=6&&!/\d|区|卷/.test(key);
  const exact=general?[]:findStems(q);
  const index=exact.length?'':matchingPapers(q,key);
  const partial=exact.length?rows(exact.map(x=>selectLine('#'+x.route+'?from='+encodeURIComponent(where.slice(1)),noHead(x.text,68),x.source))):'';
  const byTopic=types.length?rows(types.slice(0,3))+(types.length>3?`<details class="more"><summary>更多题型</summary>${rows(types.slice(3))}</details>`:''):'';
  const shortcut=index?'':shortcutResult(q,exact,where);
  const ask=shortcut||index||exact.some(x=>tidy(q)===tidy(x.text))?'':relationLinks(q,where);
  if(shortcut||ask){
   const rest=partial+byTopic;
   results.innerHTML=`${ask||'<div class="top-match">'+shortcut+'</div>'}${rest?`<details class="more"><summary>找其他解法或真题</summary>${rest}</details>`:''}`;
  }
  else if(partial)results.innerHTML='<h2>你找的是这道题吗？</h2>'+partial+(byTopic?'<h2>看同类题的解法</h2>'+byTopic:'');
  else if(index)results.innerHTML=index;
  else results.innerHTML=byTopic||'<p role="status">没找到。只写题里的两个词试试，比如“圆柱 水深”。</p><a class="jump" href="#mind">从导图找 ›</a>';
  // Match the search return path, including when starting from the mind map.
  results.querySelectorAll?.('a[href^="#"]').forEach(a=>{
   if(!a.hash.includes('?')&&/^#(?:paper|review|case|topic)\//.test(a.hash))a.hash+='?from='+encodeURIComponent(where.slice(1));
  });
 }
 if(location.hash.startsWith('#search/'))input.value=htmlDecode(location.hash.slice(8).split('?')[0]).slice(0,180);
 input.oninput=filter;
 const form=input.form;
 if(form)form.onsubmit=e=>{
  e.preventDefault();
  if(!input.value.trim()){input.focus();input.placeholder='试试输入“打折”';return}
  filter();input.blur();
  const hits=results.querySelectorAll('.row');
  if(results.querySelector('.clarify')){hits[0]?.focus();return}
  if(results.querySelector('.top-match')||hits.length===1||results.firstElementChild?.tagName==='H2'&&results.querySelectorAll('.rows:first-of-type a').length===1)hits[0]?.click();
  else hits[0]?.focus();
 };
 filter();
}
function mindPage(group,twig){
 if(!/^[0-5]$/.test(group)){
  inside(`${panelHead('思维导图','看题里有什么，点一个分支。')}
  ${findBox()}<div id="intro" class="mind-board">
  <div class="mind-core">北京小学数学</div>
  <svg viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">${[0,1].flatMap(s=>[60,180,300].map(y=>`<path d="M500 180 C${s?740:260} 180 ${s?568:432} ${y} ${s?801:199} ${y}"/>`)).join('')}</svg>
  ${primaryTitles.map((name,i)=>`<a class="leaf t${i}" href="#mind/${i}" style="--ri:${i%3+1};--ci:${i<3?1:3}">${picture(i)}<span><b>${name}</b><small>${primaryClues[i]}</small></span>${arrow}</a>`).join('')}
  </div>`,'branch-page');
  bindFinder('mind');
  return;
 }
 const i=+group,open=/^b[0-2]$/.test(twig)?+twig[1]:-1;
 inside(`${panelHead(primaryTitles[i],'点题目里的关键词。','#mind','回到总图')}
 <div class="tree t${i}">${branches[i].map(([label,items],k)=>`<details class="twig29" name="twig" ${k===open?'open':''}>
 <summary><span>${label}<small>${items.map(j=>topicWords[i][j]).join('、')}</small></span>${arrow}</summary>
 <div class="leaves">${items.map(j=>`<a href="#mind/${i}/${j}"><span>${esc(topicAt(i+'.'+j).name)}<small>${esc(topicClues[i][j])}</small></span>${arrow}</a>`).join('')}</div>
 </details>`).join('')}</div>`,'reading');
 main.querySelectorAll('.twig29').forEach((d,n)=>d.querySelector('summary').onclick=()=>{
  history.replaceState(null,'','#mind/'+i+(d.open?'':'/b'+n));
 });
}
const topicWords=[
 ['大数','负数','因数','小数','分数','简算','方程','换单位','竖式','质数','估大小','时间','比大小','字母'],
 ['百分之几','多或少百分之几','增减后的量','打折','满减','利息','分数和小数'],
 ['按比分','化简比','正反比例','比例尺','速度','相遇','合作','分段收费','比价格','每份','两种票'],
 ['三角形','四边形','周长和面积','扇形','数对','旋转','放大','角度','阴影面积'],
 ['圆柱和圆锥','圆柱侧面','长方体','水深','排水','展开图','观察积木','切开再拼'],
 ['扇形图','选图','平均数','说理由','摸球','找规律','循环','推理','折线图']
];
const topicClues=[
 ['改写成万或亿，保留几位','零下几度，温差是多少','最多分几组，最少要几个','小数点怎么移','通分、约分、除以分数','先算哪一步，怎样算更快','式子里有 x','千米换米，小时换分','竖式里的数表示什么','能被几整除，是不是质数','选哪个单位，怎样量','过了多久，哪年是闰年','几个数谁大谁小','用字母写出关系'],
 ['求总数、其中一部分或占比','两种数量相差百分之几','增长或降低后是多少','知道现价或省下的钱，求原价','打折后还能用券','到期能取回多少钱','0.6、六成、60% 怎么换'],
 ['每份相同，按比分配','比里有小数、分数或 x','看商不变还是积不变','图上与实际相差几倍','走多远，要多久','迎面走或从后面追','每天做多少，一起做','超过一部分才加价','哪家店更划算','至少几辆，最多几箱','两种票价，鸡兔同笼'],
 ['三条边能围起来吗','已知底和高，求面积','一圈多长，铺满多大','求圆的一部分','从哪儿看，往哪儿走','照样子移动、转动或对折','边长变了，面积怎么变','已知角度或角的比','求涂色部分，圆剪开再拼'],
 ['圆柱、圆锥、麦堆','包一圈纸还是包整个罐子','看长、宽、高','水能装多少','放进东西，水面上升','盒子折起来哪两面相对','从前面、上面看','表面积变了多少'],
 ['一张图有人数，一张图有占比','选哪种图最清楚','分成同样多，每份是多少','哪组更好，为什么','哪种颜色更容易摸到','下一幅图、三角形数','几个一组重复出现','判断“一定”对不对','哪段涨得最多']
];


function questionType(kind,text,code=''){
 if(kind==='选择')return 1;
 if(kind==='填空')return 2;
 if(/口算|简算|计算|求未知数|方程/.test(kind)&&kind!=='测量与计算')return 3;
 if(/说理|说明理由/.test(kind)||/^(test|explain|fair|advice)$/.test(code)||/同意|正确吗|一定.*吗|判断|为什么|对不对|理由|对吗/.test(text))return 5;
 if(/作图|画图|连线|操作|补统计图/.test(kind)||/^(point|move|turn|zoom|arc|equal|compass)$/.test(code)||/画出|画图|补画|怎样画|补全.*图/.test(text))return 4;
 return 0;
}
function smallKind(p,n){
 if(sections[p])return sections[p][n.split('-')[0]];
 const a=+n;
 if(p.startsWith('ft'))return a<=10?'填空':a<=20?'选择':'计算';
 if(p==='pg2025')return a<=10?'选择':'计算';
 const [choice,fill]=({cp2025:[8,16],cp2026:[8,16],fs2026:[10,20],fs2025:[10,20],sy2026:[10,20],sy2025:[10,18],dx2023:[10,18],my2023:[12,20]})[p]||[0,0];
 return a<=choice?'选择':a<=fill?'填空':'计算';
}
let itemBank;
function questionPrompt(p,n,part,id,title,i){
 const basic=basics.flatMap((row,k)=>row.slice(1).map((b,j)=>[b,'b-'+j+'-'+k])).find(([x])=>x[0]===p&&x[1]===part);
 const matches=x=>x.paper===p&&code(p,x.no)===n&&partSuffix(x.no)===partSuffix(part);
 const lesson=matches(lessons[id])?id:Object.keys(lessons).find(k=>matches(lessons[k]));
 const stem=questions[p+'/'+n];
 const text=stem?(stem.length===1?stem[0]:stem[i+1]):basic?.[0][2]||lessons[lesson]?.ask;
 if(p==='cp2025'&&n==='9')return {text:lessons['0.0'].ask.split('。')[i]+(i?'':'。'),first:i?'精确到亿位，先看千万位。':'从个位向左数四位，找出有多少个万。'};
 return {text:text||title,needOriginal:!text,lesson,basic};
}
function indexItems(){
 if(itemBank)return itemBank;
 const bank=[];
 for(const [p,paper] of Object.entries(practicePapers)){
  paper.items.forEach((x,i)=>{
   if(!x.topic||x.verified===false)return;
   bank.push({p,id:x.topic,kind:questionType(x.kind,x.query),route:'review/'+p+'/'+(i+1),
    text:x.query,source:paper.title+' · '+practiceLabel(x.id),year:paper.yr,district:paper.district,upper:paper.term==='winter',ready:!!x.first});
  });
 }
 for(const p of paperOrder)for(const [n,qs] of byNumber[p])qs.forEach(([part,id,title],i)=>{
  const stem=questions[p+'/'+n],ref=p+'/'+n+'/'+(i+1),tag=stepsByPart[ref]?.[2];
  const prompt=questionPrompt(p,n,part,id,title,i);
  const text=(stem&&stem.length>1?stem[0]+' ':'')+prompt.text;
  const kind=questionType(stem?'解决问题':smallKind(p,n),text,tag);
  bank.push({p,id,kind,route:'paper/'+p+'/'+n+(qs.length>1?'/part-'+(i+1):''),text,source:nameOf(p)+' · '+label(p,n)+partSuffix(part),year:papers[p].year,district:papers[p].district,upper:false,ready:!prompt.needOriginal,tag});
 });
 // These two examples each have a worked question but no full answer set.
 for(const [id,x] of Object.entries(lessons)){
  if(byNumber[x.paper])continue;
  const t=papers[x.paper];
  bank.push({p:x.paper,id,kind:id==='2.10'?2:0,route:byId(id).slice(1),text:x.ask,source:nameOf(x.paper)+' · '+labelOf(x),year:t.year,district:t.district,upper:false,ready:true});
 }
 itemBank=bank.sort((a,b)=>+b.ready- +a.ready||+a.upper- +b.upper||(Number(b.year)||0)-(Number(a.year)||0));
 return itemBank;
}
function cleanStem(text){
 return tidy(text).replace(/[，,、。！“”‘’：！？?.…合共约和了把有个这]/g,'').replace(/打([一二三四五六七八九])/g,'$1').replace(/便宜|少花|省下|少付/g,'省');
}
function findStems(q){
 let key=cleanStem(q);
 if(key.length<3||/第\d+题|^\d+$/.test(key))return [];
 const bank=indexItems(),area=bank.find(x=>key.includes(x.district))?.district;
 const yr=area?key.match(/20[12]\d/)?.[0]:'';
 if(area)key=key.replace(area,'').replace(/区|北京市|六上|六下|小学|毕业|期末|试卷|年份待核|卷|20[12]\d年?/g,'');
 if(key.length<3||(!area&&key.length<=3&&!/\d/.test(key)))return [];
 const nums=key.match(/\d+/g)||[];
 const pairs=[...new Set(Array.from(key.slice(1),(_,i)=>key.slice(i,i+2)).filter(a=>!/\d/.test(a)&&!['多少','怎么','请问','如何','厘米','千米','平方','几分','分之'].includes(a)))];
 if(!pairs.length&&nums.length<2&&!/(?:省|付|折)\d+元/.test(key))return [];
 const hits=[];
 for(const entry of bank){
  if((area&&area!==entry.district)||(yr&&yr!==String(entry.year)))continue;
  if((/六上/.test(q)&&!entry.upper)||(/六下/.test(q)&&entry.upper))continue;
  const text=entry.normal??(entry.normal=cleanStem(entry.text));
  if(!nums.every(n=>(text.match(/\d+/g)||[]).includes(n)))continue;
  const count=pairs.filter(pair=>text.includes(pair)).length;
  if(text.includes(key)||count>=3&&count/pairs.length>=.76||area&&count>=2&&count/pairs.length>=.6||count>=1&&nums.length&&count/pairs.length>=.5||nums.length>=2&&count===pairs.length&&count>0){
   const weight=(text===key?10:text.includes(key)?5:0)+count+(entry.ready ? .2 : 0);
   hits.push({weight,entry});
  }
 }
 hits.sort((a,b)=>b.weight-a.weight);
 return hits.filter(x=>x.weight>=hits[0].weight-.5).slice(0,3).map(x=>x.entry);
}
function typeMap(k,topic,page){
 const ix=/^[0-5]$/.test(k)?+k:0;
 const list=indexItems().filter(t=>t.kind===ix);
 const tabs=`<div class="kind-tabs">${pageKinds.map((name,j)=>`<a href="#forms/${j}" ${ix===j?'aria-current="page"':''}>${name}</a>`).join('')}</div>`;
 const nav='#forms/'+ix;
 if(Object.hasOwn(lessons,topic)&&list.some(x=>x.id===topic)){
  const set=list.filter(x=>x.id===topic);
  const last=Math.ceil(set.length/6),p=Math.min(last,Math.max(1,parseInt(page)||1));
  const next=n=>nav+'/'+topic+'/'+n;
  inside(`${panelHead(topicAt(topic).name,'选一道题，在纸上试试。',nav+'/g'+topic[0],'题型地图 · '+pageKinds[ix])}
  ${rows(set.slice((p-1)*6,p*6).map(x=>selectLine(returnUrl('#'+x.route),noHead(x.text,72),x.source)))}
  ${last>1?`<div class="bookpage">${p>1?miniLink(next(p-1),'上一页'):'<span></span>'}${p} / ${last}${p<last?miniLink(next(p+1),'下一页'):'<span></span>'}</div>`:''}`,'reading');
  return;
 }
 const heads=primaryTitles.map((name,i)=>{
  const ids=[...new Set(list.filter(x=>x.id[0]==i).map(x=>x.id))].sort((a,b)=>list.filter(t=>t.id===b).length-list.filter(t=>t.id===a).length);
  if(!ids.length)return '';
  const total=ids.reduce((n,id)=>n+list.filter(x=>x.id===id).length,0);
  return {i,name,ids,total};
 }).filter(Boolean).sort((x,y)=>y.total-x.total);
 inside(`${panelHead('题型地图','先选题型，再选想练的内容。')}${tabs}
 <div class="tree">${heads.map(({name,i,ids})=>`<details name="practice" class="twig29 t${i}" ${topic==='g'+i?'open':''} data-practice="${i}">
 <summary>${picture(i)}<span>${name}<small>${ids.slice(0,3).map(id=>topicWords[i][id.split('.')[1]]).join('、')}</small></span>${arrow}</summary>
 <div class="leaves">${ids.map(id=>`<a href="${nav}/${id}"><span>${esc(topicAt(id).name)}</span>${arrow}</a>`).join('')}</div></details>`).join('')}</div>`,'reading');
 main.querySelectorAll('[data-practice]').forEach(d=>d.querySelector('summary').onclick=()=>history.replaceState(null,'',nav+(d.open?'':'/g'+d.dataset.practice)));
}
function paperList(term,yr,area){
 const all=[...Object.entries(papers).filter(([p])=>!['2017门头沟','2017朝阳','2022丰台','2022东城'].includes(p)).map(([p,t])=>({
   title:nameOf(p)+' · '+t.kind,d:t.district,y:String(t.year),winter:false,url:t.url,route:byNumber[p]?'paper/'+p:''
  })),...Object.entries(practicePapers).map(([p,t])=>({title:t.title,d:t.district,y:String(t.yr),winter:t.term==='winter',route:'review/'+p,url:t.url}))];
 const winter=term==='winter',same=all.filter(x=>x.winter===winter);
 const vals=k=>[...new Set(same.map(x=>x[k]))];
 const years=vals('y').sort((a,b)=>(Number(b)||0)-(Number(a)||0)), districts=vals('d').sort((a,b)=>a.localeCompare(b,'zh'));
 const chooser=(list,word,v)=>`<select aria-label="选择${word}"><option value="">全部${word}</option>${list.map(s=>`<option ${v===s?'selected':''}>${esc(s)}</option>`).join('')}</select>`;
 inside(`${panelHead('试卷索引','选一张卷子，再点题号。')}
 <div class="terms"><a href="#papers" ${!winter?'aria-current="page"':''}>六下 · 毕业</a><a href="#papers/winter" ${winter?'aria-current="page"':''}>六上 · 期末</a></div>
 <div class="filters">${chooser(years,'年份',yr)}${chooser(districts,'地区',area)}</div><div id="list"></div>`,'reading library');
 const [year,district]=main.querySelectorAll('select');
 const results=main.querySelector('#list');
 function show(){
  const y=year.value,d=district.value;
  history.replaceState(null,'','#papers'+(y||d?'/'+(winter?'winter':'all')+'/'+encodeURIComponent(y)+'/'+encodeURIComponent(d):winter?'/winter':''));
  const matches=same.filter(x=>(!y||x.y===y)&&(!d||x.d===d)).sort((a,b)=>(Number(b.y)||0)-(Number(a.y)||0)||a.d.localeCompare(b.d,'zh'));
  const available=matches.filter(x=>x.route),others=matches.filter(x=>!x.route);
  const files=others.map(x=>`<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}${external}</a>`);
  results.innerHTML=(available.length?rows(available.map(x=>selectLine(returnUrl('#'+x.route),x.title))):'')+(files.length?(available.length?`<details class="more"><summary>只有原卷的年份</summary>${rows(files)}</details>`:'<h2>原卷链接</h2>'+rows(files)):'')||`<p>没找到这组年份和地区。${miniLink(winter?'#papers/winter':'#papers','重新选择')}</p>`;
 }
 year.onchange=district.onchange=show;show();
}
function bookLink(p,n,review=false){
 return '#'+(review?'review/':'paper/')+p+(n?'/'+n:'');
}
function book(p,review){
 const paper=review?practicePapers[p]:papers[p], title=review?paper.title:nameOf(p)+' · '+paper.kind;
 const blocks=[];
 const add=(kind,id,route,title)=>{
  let group=blocks.at(-1);
  if(!group||group.kind!==kind)blocks.push(group={kind,items:[]});
  group.items.push(`<a href="${returnUrl(route)}" aria-label="${esc(title)}">${esc(id)}</a>`);
 };
 if(review)paper.items.forEach((x,n)=>{
  const prefix=x.id.match(/^[一二三四五六七八九十]+/)?.[0];
  const small=x.id.slice(prefix?.length||0).replace(/^（(\d+)）/,'$1');
  const kind=(prefix&&small?prefix+'、':'')+x.kind;
  add(kind,(small||x.id)+(x.verified===false?'*':''),bookLink(p,n+1,true),practiceLabel(x.id)+' '+x.query);
 });
 else for(const [key,qs]of byNumber[p]){
   const kind=sections[p]?.[key.split('-')[0]]||(questions[p+'/'+key]?'大题与作图':smallKind(p,key));
   add(kind,key.split('-').at(-1),bookLink(p,key),label(p,key)+' '+qs[0][2]);
 }
 const href=review&&paper.term==='winter'?'#papers/winter':'#papers';
 inside(`${backTo(href,'试卷索引')}<h1>${esc(title)}</h1>
 <div class="sourcebar">点题号看解法<a href="${esc(paper.url)}" target="_blank" rel="noopener">打开原卷${external}</a></div>
 ${review&&paper.items.some(x=>x.verified===false)?'<p class="caution">带 * 的题需要先核对原卷。</p>':''}
 ${blocks.map(g=>`<h2>${esc(g.kind)}</h2><div class="q-grid">${g.items.join('')}</div>`).join('')}
 ${paper.info?`<details class="more"><summary>关于这份卷子</summary><p>${esc(paper.info)}</p></details>`:''}`,'reading');
}


// A single reading order for lessons, practice by type and both paper collections.
function turnPages(prev,next,word){
 return `<div class="bookpage">${prev?`<a href="${esc(prev)}">‹ 上一${word}</a>`:'<span></span>'}${next?miniLink(next,'下一'+word):''}</div>`;
}
function tryOnPaper({ask,first,body,figure='',check='',inputs='',after='',why='',alt='',label='看完整写法'}){
 return `<article class="exercise example attempt">
 <div class="prompt">${math(ask)}</div>${figure}${inputs}
 <details class="reveal hint"><summary>看第一步</summary><p>${math(first)}</p></details>
 <details class="reveal solution"><summary>${label}</summary>
 ${why?`<p class="because">${math(why)}</p>`:''}${body}${check?proof('检查',check):''}${alt}${after}</details>
 </article>`;
}
function paperSource(title,url,txt='看原卷'){
 return `<div class="sourcebar"><span>${esc(title)}</span><a href="${esc(url)}" target="_blank" rel="noopener">${txt}${external}</a></div>`;
}
function practiceFirst(x,ref,fallback){
 if(x.first||x.move)return x.first||x.move;
 if(ref==='tz23w/3')return '96 元是实付的钱，对应原价的 80%。';
 if(ref==='cy22/27')return '八八折就是付原价的 88%。';
 return fallback;
}
function reviewQuestion(p,n){
 const data=practicePapers[p],x=data.items[n-1];
 if(!x||!/^[1-9]\d?$/.test(n))return book(p,true);
 const key=p+'/'+x.id,base=bookLink(p,0,true),id=x.topic;
 const source=x.url||data.url+(/\.pdf$/i.test(data.url)&&x.page?'#page='+x.page:'');
 const bad=x.verified===false;
 const tip=id?(findFocus(tidy(x.query),id)?.[3]||firstMoves[id[0]][id.slice(2)]):'';
 const note=bad?'<p class="caution">有些条件看不清，请先核对原卷。</p>':/(?:图中|看图|下图|如图|原图|几幅|哪[幅个]图|哪一幅|题图|如表|选项|哪一项|哪种说法|哪张|哪句话|哪组|哪个算式)/.test(x.query)||x.kind==='选择'?
  `<a class="picture-link" href="${esc(source)}" target="_blank" rel="noopener">到原卷看图和选项${external}</a>`:'';
 const alt=x.alternative?.length?`<details class="alternative"><summary>换一种解法</summary>${work(x.alternative)}</details>`:'';
 const foot=`${id?miniLink(returnUrl(byId(id)),'学一学 · '+topicAt(id).name):''}
 ${aroundCircles(p+'/'+n)}${shareExample(p+'/'+n)}
 <details class="more"><summary>答案依据</summary><p>${esc([x.note,x.source].filter(Boolean).join(' ')||'按题目条件计算。')}</p>${data.answer?`<a class="jump" target="_blank" rel="noopener" href="${esc(data.answer)}">看附答${external}</a>`:''}</details>`;
 const url=t=>bookLink(p,t,true)+(arrived()?'?from='+encodeURIComponent(arrived().slice(1)):'');
 inside(`${backTo(base,'选题号')}<h1>${esc(x.kind)} · ${esc(practiceLabel(x.id))}</h1>
 ${paperSource(data.title+(x.max!=null?' · '+x.max+' 分':''),source,data.term==='clip'?'看出处':'看原卷')}
 ${tryOnPaper({ask:x.query,figure:note,first:practiceFirst(x,p+'/'+n,tip||'先核实原图上的条件。'),inputs:replayInput(key),why:x.why,
  body:work(x.work)+replayArt(p,x.id),check:x.check,alt,after:foot,label:bad?'看能确定的部分':'看完整写法'})}
 ${arrived()&&!arrived().startsWith('#review/')?miniLink(base,'看这张卷的其他题'):turnPages(+n>1&&url(+n-1),+n<data.items.length&&url(+n+1),'问')}`,'reading replay');
 wireReplayInput(key,x);
}
function promptArt(key){
 if(key==='sy2026/25')return shunyiGrid();
 if(key==='sy2026/28')return candle(false);
 if(['cp2025/28','cp2026/28'].includes(key))return twoCharts(key==='cp2026',false);
 if(['cp2025/23','fs2026/22'].includes(key))return gridFig(key+'①',false);
 return extraPrompt(key)||extraCharts(key)||'';
}
function circleAid(){
 return `<svg class="circle-aid" viewBox="0 0 320 108" role="img" aria-label="圆心到圆边是半径，直径等于两个半径">
 <circle cx="72" cy="54" r="46" fill="#d9f2e8" stroke="#0e7d71" stroke-width="2"/>
 <path d="M26 54H118" stroke="#5689b0" stroke-dasharray="4 4" stroke-width="1.6"/>
 <path d="M72 54H118" stroke="#145c99" stroke-width="3"/><circle cx="72" cy="54" r="3" fill="#124058"/>
 <g font-size="14" fill="#144c71"><text x="79" y="45">半径</text><text x="148" y="35">直径＝半径 × 2</text><text x="148" y="60">周长＝π × 直径</text><text x="148" y="85">面积＝π × 半径²</text></g></svg>`;
}
function numberedQuestion(p,n,part){
 const paper=papers[p],qs=byNumber[p].get(n);
 if(!qs)return book(p,false);
 const k=p+'/'+n,key='#paper/'+k,at=Number(/^(?:part-|ask-)?(\d+)/.exec(part)?.[1])||1;
 const ix=qs[at-1]?at-1:0,ref=k+'/'+(ix+1);
 const [partId,id,title,lines,check,page]=qs[ix],w=ways[ref],stem=questions[k],tips=stepsByPart[ref];
 const {text:ask,needOriginal,lesson,basic,first}=questionPrompt(p,n,partId,id,title,ix);
 const multi=stem&&stem.length>1,single=stem&&stem.length===1;
 const sub=priorConditions[ref];
 const before=multi?`<div class="shared"><p>${math(stem[0])}</p>${promptArt(k)}${sub?`<p>${math(stem[sub])}</p>`:''}</div>`:'';
 const url=num=>key+'/part-'+num+(arrived()?'?from='+encodeURIComponent(arrived().slice(1)):'');
 const joint=qs.length>1?`<div class="sub-ask" aria-label="选择小问">${qs.map((x,i)=>`<a href="${url(i+1)}" ${ix===i?'aria-current="page"':''}>第 ${i+1} 问</a>`).join('')}</div>`:'';
 const info=paperSource(nameOf(p)+' · '+paper.kind,paper.url+'#page='+page,'原卷第 '+page+' 页');
 let figureHtml=single?promptArt(k):k==='ft2025/34'?gradePie(ix+5,false):!stem&&lesson?figure(lesson,false):'';
 if(needOriginal)figureHtml=`<a class="picture-link" target="_blank" rel="noopener" href="${esc(paper.url)}#page=${page}">先看原卷题目${external}</a>`;
 const solution=work(bridge[ref]?[bridge[ref],...lines]:lines)+figure(p+'/'+partId,true);
 const footer=`${miniLink(returnUrl(byId(id)),'学一学 · '+topicAt(id).name)}${markFor(k)?`<details class="more"><summary>看分值</summary>${markFor(k)}</details>`:''}`;
 const nums=[...byNumber[p].keys()],idx=nums.indexOf(n);
 const sibling=num=>bookLink(p,num)+(arrived()?'?from='+encodeURIComponent(arrived().slice(1)):'');
 inside(`${backTo('#paper/'+p,'选题号')}<h1>${esc(label(p,n))}</h1>${info}${joint}${before}
 ${tryOnPaper({ask,first:tips?.[0]||basic?.[0][5]||first||lessons[lesson]?.first||w[1],figure:figureHtml,
 inputs:numericAnswers[ref]?entryBox(ref,...numericAnswers[ref]):basic?entryBox(basic[1],...basic[0].slice(3,5)):'',body:solution,check:tips?.[1]||check||w[2],alt:otherWays(w),after:footer})}
 ${ix+1<qs.length?`<div class="bookpage"><span></span>${miniLink(url(ix+2),'下一问')}</div>`:arrived()&&!arrived().startsWith('#paper/')?miniLink('#paper/'+p,'看这张卷的其他题'):turnPages(idx>0&&sibling(nums[idx-1]),idx+1<nums.length&&sibling(nums[idx+1]),'题')}`,'reading exam');
 wireEntries();
}
const lessonStarts=[
 ['按题目要求，改成“万”就除以 10000，改成“亿”就除以 1 亿。','相差几度，就用高温减低温。','最多能平分几组，找最大公因数。下次什么时候又同时发生，找最小公倍数。','小数加减，对齐小数点。除数有小数，两个数一起移动小数点。','加减先通分，乘法先约分。除以非零分数，改成乘它的倒数。','先算括号里面，再乘除，后加减。乘除同级，从左往右。','等号两边做同一件事，最后让 x 单独留在一边。','从大单位换成小单位就乘，反过来就除。','相同数位要对齐。验算减法，用差加减数。','先看个位，再看各位数字的和。','找个熟悉的东西比一比。太薄就叠起来量，再除以张数。','经过时间＝结束时刻－开始时刻。跨天先算到午夜。','先换成同一种写法，再从左往右比。','用同一个字母代表同一个数。把字母换回数字检查。'],
 ['整体 × 占比 ＝ 部分。缺哪个量，就求哪个量。','问比谁多，就用相差的量除以谁。','多就用 1 加变化率，少就用 1 减变化率。原数乘这个倍数，得到现在的数。','先看给的是实付的钱，还是省下的钱。','按题目顺序算，每优惠一次，用刚算出的价格继续算。','利息＝本金 × 年利率 × 年数。问本息，再加本金。','分数化小数用分子除以分母。小数化成百分数，先乘 100，再添 %。'],
 ['先看给的是总数还是相差的数。','化简比，两项同乘或同除一个非零数。解比例，两个内项的积等于两个外项的积。','两个量一起变。商不变看正比例，积不变看反比例。','先统一单位。比例尺＝图上距离 ÷ 实际距离。','速度 × 时间 ＝ 路程','相向走用速度和，同向追用速度差。','把全部工作看成 1。每天完成的份额相加，再算时间。','只给超出的部分换单价。一段一行，最后相加。','按同样的数量，比较最后实际付的钱。','每份的量 × 份数 ＝ 总量。看余下的要不要另装一份。','先假设全买便宜的。多出的钱除以每张的差价。'],
 ['较短的两边之和，必须大于最长边。','找一组互相垂直的底和高。','问一圈多长算周长，问铺满多大算面积。','先算整圆，乘上圆心角占 360° 的几分之几。','先找从哪里看。写数对时，先列再行。','先定中心或对称轴，再逐个点移动、转动或翻折。','长度乘放大倍数，面积要乘两次。','三角形内角和是 180°。先求已知角的和，再求剩下的角。','用大图减空白，或把小块拼起来。'],
 ['底面积乘高得到柱体体积。圆锥还要除以 3。','侧面积＝底面周长 × 高。数清需要几个底面。','先标长、宽、高。体积＝长 × 宽 × 高。','从里面量。直筒里的水量＝底面积 × 水深。','直筒里水没溢出，排水量＝底面积 × 水面上升的高度。','先选一个面作底。想象把旁边的面折起来。','每一列从上往下看位置，从侧面看最高有几层。','切开增加面，拼起来减少面。体积不变。'],
 ['在两张图上圈出同一类，用这一类的人数除以占比求总人数。','比多少用条形图，找变化用折线图，看占比用扇形图。','总量 ÷ 总份数 ＝ 平均数','先写结论，再选同一标准的数据说明理由。','每个结果机会一样时，可能性＝符合的个数 ÷ 全部个数。','先比相邻两项，看每次多了多少。','找一轮有几个。序号除以一轮的个数，有余数就看余数。整除看最后一个。','要推翻“一定”，找到一个不符合结论的例子就够了。','横轴找时间，纵轴读数。比较增长要算相邻两次的差。']
];
const forks={
 '1.3':[['给了省下的钱，求原价','省下的钱 ÷（1 − 折扣）','yq23w/39'],['给了实付的钱，求原价','实付的钱 ÷ 折扣','tz23w/3'],['给了原价，求实付','原价 × 折扣','cy22/27'],['问打了几折','实付 ÷ 原价，再换成几折','']],
 '1.0':[['求总数','部分 ÷ 占比',''],['求其中一部分','总数 × 占比','ys22w/41'],['求占比','部分 ÷ 总数','sy17pick/1']],
 '2.0':[['知道总量，问各多少','总量 ÷ 总份数，再分别乘各自的份数。','ftOld/29'],['只求其中一项','总量 ÷ 总份数，再乘这一项的份数。','']],
 '3.2':[['求面积','面积＝π × 半径²',''],['求周长','周长＝π × 直径','fs26w/28']],
 '3.8':[['求阴影面积','可以分开算，也可以用整个图形减去空白。',''],['圆剪开再拼','拼出的底边对应圆周的一半。','yq23w/13'],['七巧板','把拼好的小块放回正方形，数它占几份。','sy17pick/7']]
};
function oneLesson(id,raw,fromMind){
 const [i,j]=id.split('.'),t=topicAt(id),query=htmlDecode(raw),key=tidy(query);
 const k=branches[i].findIndex(([,ids])=>ids.includes(+j));
 const origin=fromMind?'#mind/'+i+'/b'+k:query?'#search/'+encodeURIComponent(query):'#mind/'+i+'/b'+k;
 const label=query?'搜索结果':branches[i][k][0];
 const opts=forks[id],guide=!opts&&key&&key!==tidy(t.name)?guideFor(id,key):null;
 let pick=0;
 if(key&&opts){
  if(id==='1.3'){
   if(/几折|几成/.test(key))pick=3;
   else if(/实付多少|要付|求现价|多少钱买|便宜后.*多少钱/.test(key))pick=2;
   else if(/(?:现价|卖|实付|付了|售价)/.test(key)&&!/便宜|省/.test(key))pick=1;
  }else if(id==='3.2'&&/周长|一圈|箍/.test(key)&&!/面积/.test(key))pick=1;
  else if(id==='3.8')pick=key.includes('七巧板')?2:/圆.*(?:剪|拼|扇形)/.test(key)?1:0;
  else if(id==='1.0')pick=/含糖率|占百分之几|命中率/.test(key)?2:/求部分|其中|部分量/.test(key)?1:0;
 }
 const x=lessons[id];
 const moreExamples=indexItems().filter(e=>e.id===id&&e.route!==byId(id).slice(1)&&e.text!==x.ask).slice(0,5);
 const options=caseLinks(id,'').map(s=>s.replace(/href="(#case\/\d+)"/,(_,u)=>'href="'+esc(returnUrl(u))+'"'));
 const next=moreExamples.length||options.length?`<details class="more topics-extra"><summary>更多同类题</summary>${rows(moreExamples.map(e=>selectLine(returnUrl('#'+e.route),noHead(e.text,54),e.source)).concat(options))}${productView(id)}</details>`:'';
 const aid=id==='3.2'?circleAid():'';
 const more=opts?`<div class="choice-line">${opts.map(([n],l)=>`<button type="button" data-choice="${l}" aria-pressed="${pick===l}">${n}</button>`).join('')}</div>`:'';
 inside(`${backTo(origin,label)}<h1>${esc(t.name)}</h1>
 ${!query||[tidy(t.name),'圆','分数','扇形图','按比分配'].includes(key)?relatedShortcuts(id):''}
 <div class="rule29">${guide&&key?`<b>${math(guide[0])}</b><p>${math(guide[1])}</p>`:math(lessonStarts[i][j])}${aid}</div>
 ${more}<div class="lesson-sample"></div>${next}`,'reading');
 const host=main.querySelector('.lesson-sample');
 function update(l){
  const [name,rule,ref]=opts?.[l]||[];
  const alt=ref?ref.split('/'):null;
  const pp=alt?practicePapers[alt[0]]:null;
  const it=pp?.items[+alt[1]-1];
  const w=lessonWays[id];
  const source=it?pp.title+' · '+practiceLabel(it.id):nameOf(x.paper)+' · '+labelOf(x);
  const address=it?(it.url||pp.url+(/\.pdf$/i.test(pp.url)?'#page='+it.page:'')):papers[x.paper].url+'#page='+x.page;
  const first=it?practiceFirst(it,ref,rule):x.first;
  const body=it?work(it.work)+replayArt(alt[0],it.id):work(x.work)+(id==='3.8'?figure('cp2025/14①',true):figure(id,true));
  const other=it?(it.alternative?.length?`<details class="alternative"><summary>换一种解法</summary>${work(it.alternative)}</details>`:''):otherWays(w);
  host.innerHTML=`${rule?`<p class="takeaway">${math(rule)}</p>`:''}${paperSource('例题 · '+source,address,'原题')}
   ${tryOnPaper({ask:it?it.query:x.ask,figure:it?(id==='3.8'?paperSource('先看图，再想怎样分。',address,'看原图'):''):figure(id,false),first,body,why:it?.why,check:it?it.check:x.verify,alt:other})}`;
 }
 main.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
  main.querySelectorAll('[data-choice]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  update(+b.dataset.choice);
 });
 update(pick);
}
function studentPage(){
 const [path,params]=location.hash.slice(1).split('?'),[page,i,j,v]=path.split('/');
 if(page==='solve'&&Object.hasOwn(shortcuts,i)){
  shortcutView(i,htmlDecode(j).slice(0,180));return 'mind';
 }
 if(!page||page==='map'||page==='start'&&!i||page==='search'){
  if(page==='search'&&params==='mind'){mindPage();return 'mind'}
  home();return 'home';
 }
 if(page==='case'&&/^[1-9]\d?$/.test(i)&&patterns[+i-1]){showPattern(+i);return 'mind'}
 if(page==='forms'){typeMap(i,j,v);return 'forms'}
 if(page==='mind'||page==='group'){
  if(/^[0-5]$/.test(i)&&/^\d+$/.test(j)&&groups[i]?.topics[j])oneLesson(i+'.'+j,'',true);
  else mindPage(i,j);
  return 'mind';
 }
 if(page==='topic'&&/^[0-5]$/.test(i)&&/^\d+$/.test(j)&&groups[i]?.topics[j]){
  oneLesson(i+'.'+j,/^via-/.test(v)?'':v,false);
  return 'mind';
 }
 if(page==='steps'&&/^[a-z]{2}20\d\d-\d+$/.test(i)&&solutions[i.split('-')[0]]){numberedQuestion(...i.split('-'));return 'papers'}
 if(page==='papers'&&Object.hasOwn(solutions,i)){book(i,false);return 'papers'}
 if(page==='papers'){paperList(i,htmlDecode(j),htmlDecode(v));return 'papers'}
 if(page==='review'&&Object.hasOwn(practicePapers,i)){reviewQuestion(i,j);return arrived().startsWith('#forms')?'forms':'papers'}
 if(page==='paper'&&Object.hasOwn(solutions,i)&&(!v||/^(?:practice|part-\d+|ask-\d+)$/.test(v))){
  numberedQuestion(i,j,v);return arrived().startsWith('#forms')?'forms':'papers';
 }
 return '';
}
