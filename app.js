(()=>{
'use strict';
const {cards:C,papers:P}=window.BJ, $=s=>document.querySelector(s);
const G=['数与运算','数量关系','图形与几何','统计与概率','综合与实践'];
const icons={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6',
 back:'M20 12H4m7-7-7 7 7 7',right:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
 folder:'M3 5h7l2 3h9v12H3z',check:'M4 12l5 5L20 6',x:'M6 6l12 12M6 18 18 6',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
 pin:'M6 3h12v18l-6-4-6 4z', print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 link:'M14 3h7v7M21 3 10 14M19 14v6H4V5h6',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v6M12 7h.01',
 g0:'M4 7h7M7.5 3.5v7M14 7h7M5 15l5 5m0-5-5 5m9-4h7m-7 4h7',
 g1:'M4 5h16v5H4zM4 14h9v5H4zM17 15h3m-1.5-1.5v3',
 g2:'M3 20 12 3l9 17H3zM6 15h12',g3:'M4 20V10h3v10zm7 0V4h3v16zm7 0v-7h3v7z',
 g4:'M9 21h6m-6-4h6c0-3 4-4 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM12 17v-6m-2-2 2 2 2-2',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
};
const I=(key,n=18)=>`<svg class="ico" viewBox="0 0 24 24" width="${n}" height="${n}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const math=s=>esc(s).replace(/(\d+)\/(\d+)/g,'<span class="frac"><span>$1</span><b>/</b><span>$2</span></span>');
const sum=(a,fn)=>a.reduce((n,x)=>n+fn(x),0), uniq=a=>[...new Set(a)], join=(a,f)=>a.map(f).join('');
const indexed=new Map(C.map(c=>[c.id,c])), paper=id=>P.find(p=>p.id===id);
const regular=P.filter(p=>p.complete), strict=regular.filter(p=>p.kind==='毕业期末');
const entries=sum(P,p=>p.items.length), districts=uniq(P.map(p=>p.district)), methods=sum(C,c=>c.methods.length);
const keyCount=uniq(C.map(c=>c.key)).length;
const normalize=s=>s.toLowerCase().replaceAll('鸡兔同笼','鸡兔').replaceAll('打8折','打八折').replaceAll('数对位置','数对').replaceAll('折价','折扣').replace(/[\s，、。？“”]/g,'');
for(const c of C){
 c.sources=P.map(p=>({p,rows:p.items.filter(r=>r[2]===c.id)})).filter(x=>x.rows.length);
 c.school=c.sources.filter(x=>x.p.extra).length;
 c.weight=c.sources.length+c.school;
 c.search=normalize([G[c.g],c.name,c.topic,c.key,c.note,c.cue,c.q,...c.methods.map(m=>m.title),...c.sources.flatMap(x=>x.rows.map(r=>r[1]))].join(' '));
}
const base=()=>({marks:[],tries:[]}), storageKey='bj-math-2026-v1';
let db={names:['我的学习'],users:[base()],idx:0},disk=true;
try{const v=JSON.parse(localStorage.getItem(storageKey));if(v?.users?.[v.idx])db=v;}catch{disk=false}
let u=db.users[db.idx];
function save(){try{localStorage.setItem(storageKey,JSON.stringify(db));}catch{disk=false;toast('当前浏览器无法保存，请先导出记录。')}}
const stat=(v)=>{let slips=v.filter(r=>r.result===1).length;return v.length?`${(slips*100/v.length).toFixed(1).replace(/\.0$/,'')}%（${slips}/${v.length}）`:'暂无记录'};
const outcomes=['做对了','会做但失误','思路不清'],freqs=['待补样本','仅补充卷','低频','中频','高频'];
let g=-1,topic='',key='',sort='count',s='',level=-1,only=false,scope='all',cur=null,mode='map',target=null,from='',visible=[],focusPaper='',hide=false;
let area='',yr='',kind='',pq='',dlg=$('#dialog'),timer;
const sample=()=>scope==='all'?regular:strict;
function score(){
 const S=sample();
 for(const c of C){
  c.n=c.sources.filter(x=>S.includes(x.p)).length;
  c.lv=c.n/S.length>=.5?4:c.n/S.length>=.25?3:c.n?2:c.sources.length?1:0;
 }
}
score();
const nameOf=p=>p.extra?p.school:`${p.district} ${p.year}`;
const origin=p=>p.extra?'校卷拓展':p.complete?p.kind==='毕业期末'?'毕业期末整卷':p.kind+'整卷':'节选';
const rank=c=>`<span class="badge f${c.lv}">${freqs[c.lv]}</span>`;
const ext=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ${I('link',13)}</a>`;
const ctrl=(action,v,txt,cls='',label='')=>`<button type="button" data-do="${action}" data-v="${esc(v)}" class="${cls}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${txt}</button>`;
const option=(value,label,chosen)=>`<option value="${esc(value)}" ${String(value)===String(chosen)?'selected':''}>${esc(label)}</option>`;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
function modal(title,html){dlg.innerHTML=`<div class="dlgHead"><h2>${title}</h2>${ctrl('close','',I('x'),'tool','关闭')}</div><div class="dlgBody">${html}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function top(){
 $('#profile').innerHTML=I('profile',17)+'<span>'+esc(db.names[db.idx])+'</span>'+I('down',13);
 $('#about').innerHTML=I('help',16)+'<span>数据说明</span>';$('#about').setAttribute('aria-label','数据说明');
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+mode));
 document.body.dataset.mode=mode;
}
function criteria(){return `<select aria-label="统计范围" id="scope">${option('all','含练习及指导卷 · '+regular.length+' 套',scope)}${option('strict','仅毕业期末 · '+strict.length+' 套',scope)}</select>`}
function renderMap(){
 $('#main').innerHTML=`<section class="intro"><div><h1>北京小学数学<span>题型地图</span></h1>
 <p>一至六年级 · 毕业复习 <i></i> ${keyCount} 个知识点 <i></i> ${C.length} 种题型 <i></i> ${methods} 套解法</p></div>
 <div class="search">${I('search',21)}<input id="search" type="search" autocomplete="off" placeholder="搜题目线索，如「打八折」「圆柱」" aria-label="全库搜索" value="${esc(s)}"><kbd>/</kbd></div></section>
 <section class="workspace">
 <aside id="tree" class="panel"></aside>
 <section class="panel results"><div id="filters"></div><div id="list"></div></section>
 <article id="detail" class="panel"></article></section>`;
 draw();
}
function tree(){
 const rows=C.filter(c=>c.g===g);
 $('#tree').innerHTML=`<div class="treeTitle"><h2>知识地图</h2>${ctrl('guide','',I('help',16),'tool','样本与统计说明')}</div>
 <div class="branches">${ctrl('reset','',I('map')+'全部题型<small>'+C.length+'</small>',g<0&&!only?'root current':'root')}
 ${G.map((name,i)=>{
 let on=g===i;
 return `<div class="branch tone${i}">${ctrl('group',i,`<b>${I('g'+i)}</b>${name}<small>${C.filter(c=>c.g===i).length}</small>${I(on?'down':'right',14)}`,'group '+(on?'current':''))}
 ${on?`<div class="topics">${join(uniq(rows.map(c=>c.topic)),t=>{
 const sub=rows.filter(c=>c.topic===t);
 return `<div class="twig">${ctrl('topic',t,esc(t)+'<small>'+sub.length+'</small>',topic===t?'current':'')}${topic===t?'<div class="leaves">'+join(uniq(sub.map(c=>c.key)),k=>ctrl('key',k,esc(k),key===k?'current':''))+'</div>':''}</div>`;
 })}</div>`:''}</div>`
 }).join('')}</div>
 ${ctrl('marks','',I('pin')+'已收藏<small>'+u.marks.length+'</small>','root bookmark '+(only?'current':''))}
 <div class="treeFoot"><a href="#papers">${I('book',17)} 北京 ${districts.length} 区 · ${P.length} 份资料 ${I('right',14)}</a>
 ${criteria()}<p>同一题型每卷只计一次。</p></div>`;
}
function filtered(){
 let words=s.trim().split(/\s+/).map(normalize);
 const rows=C.filter(c=>(g<0||c.g===g)&&(!topic||c.topic===topic)&&(!key||c.key===key)&&(level<0||c.lv===level)&&(!only||u.marks.includes(c.id))&&words.every(w=>c.search.includes(w)));
 return rows.sort((a,b)=>(sort==='school'?(b.weight-a.weight):0)||(sort==='tree'?0:b.n-a.n||b.sources.length-a.sources.length));
}
function draw(keep=false){
 visible=filtered();
 if(!visible.includes(cur))cur=visible[0];
 tree();const total=sample().length;
 $('#filters').innerHTML=`<div class="row"><h2>${s?'搜索结果':only?'我的收藏':topic||G[g]||'全部题型'}<em>${visible.length}</em></h2>
 <select id="sort" aria-label="题型排序">${option('count','按考频',sort)}${option('school','名校优先',sort)}${option('tree','知识顺序',sort)}</select></div>
 <div class="chips">${join([[-1,'全部'],[4,'高频'],[3,'中频'],[2,'低频'],[1,'补充'],[0,'待补']],([v,l])=>ctrl('lv',v,l,v===level?'chosen':''))}</div>
 <div class="fine">${sort==='school'?'校卷每份权重 2，其余每份 1。':'出现卷数 / '+total+' 套整卷'} ${ctrl('guide','','统计说明 '+I('help',13))}</div>`;
 const old=$('#list').scrollTop;
 $('#list').innerHTML=visible.length?join(visible,c=>`<button class="result ${cur===c?'active':''}" data-do="pick" data-v="${c.id}"><div class="row"><span>${rank(c)} ${c.lv>1?c.n+' / '+total+' 卷':c.lv?'另见 '+c.sources.length+' 份':'基础拓展'}${sort==='school'?' · 权重 '+c.weight:''}</span><small>${u.marks.includes(c.id)?I('pin',13):''} ${c.methods.length} 种解法</small></div>
 <strong>${esc(c.name)}</strong><p>${esc(c.topic)} · ${esc(c.key)}</p></button>`):`<div class="empty">没有符合条件的题型。<br>${ctrl('reset','','查看全部','primary')}</div>`;
 $('#list').scrollTop=keep?old:0;
 detail();
}
function bar(c){
 if(!['save','sale','discount','saveamt','of','left','rise','fall'].includes(c.id))return '';
 const data={save:[80,'实付 80%','省 36 元','原价 ？'],sale:[80,'实付 144 元','省 20%','原价 ？'],discount:[85,'实付 85%','省 15%','原价 240 元'],of:[35,'故事书 35%','其他 65%','共 80 本']}[c.id];
 return data?`<div class="parts"><p>${data[3]}</p><div><b style="width:${data[0]}%">${data[1]}</b><span>${data[2]}</span></div></div>`:'';
}
function method(c,m,i){
 let count=m.risks.length, risk=Math.min(3,count), records=u.tries.filter(a=>a.key===m.key);
 return `<section class="method"><div class="row"><h3><em>${i+1}</em>${esc(m.title)}</h3><span class="risk r${risk}">${['','低','中','高'][risk]}风险 · ${count} 处</span></div>
 <ol>${join(m.steps,t=>'<li>'+math(t)+'</li>')}</ol>
 <div class="danger"><b>易错点</b> ${math(m.pitfall)}</div><div class="fine tags">检查项　${esc(m.risks.join(' · '))}</div>
 <div class="markLine"><span>我的马虎率　<strong>${stat(records)}</strong></span>${ctrl('record',m.key,'记一次','smallBtn')}</div></section>`;
}
function detail(){
 const box=$('#detail'),c=cur;
 if(!box)return;
 if(!c){box.innerHTML='<div class="empty">选中题型后，这里会显示例题、解法和易错点。</div>';return}
 let path=[G[c.g],c.topic,c.key],marked=u.marks.includes(c.id);
 const siblings=C.filter(x=>x!==c&&x.key===c.key);
 box.innerHTML=`<div class="detailTop"><div class="bread">${ctrl('back','',I('back',20),'mback','返回列表')}${path.map((x,i)=>ctrl(['group','topicJump','keyJump'][i],x,esc(x))).join(I('right',12))}</div><div class="tools">
 ${ctrl('bookmark',c.id,I('pin',19),'tool '+(marked?'saved':''),marked?'取消收藏':'收藏题型')}${ctrl('print','',I('print',19),'tool','打印这张题型卡')}</div></div>
 <div class="detailBody">
 ${from?ctrl('sourceBack','',I('back',15)+' 返回'+(from==='#log'?'学习记录':'试卷索引'),'linkBack'):''}
 <div class="heading"><h2>${esc(c.name)}</h2>${rank(c)}</div>
 <div class="keyline">${ctrl('refs','',c.n+' / '+sample().length+' 套整卷 · '+c.sources.length+' 份资料有记录 '+I('down',14))}${c.school?' · 含 '+c.school+' 份校卷':''}</div>
 <div class="rule"><b>怎么认</b><span>${math(c.cue)}</span></div>
 <details class="note"><summary>知识点　${esc(c.key)}</summary>${math(c.note)}</details>
 <section class="example"><div class="row"><b>同型例题</b>${ctrl('hide','',I('eye',16)+(hide?' 查看解法':' 先自己做'))}</div>
 <div class="problem">${math(c.q)}</div>${hide?'':bar(c)+window.exampleFigure(c.id)}</section>
 <div class="solves ${hide?'hidden':''}"><div class="row subhead"><h3>${c.methods.length} 种解法</h3>${ctrl('guide','','按检查项由少到多 '+I('help',14))}</div>
 <div class="methods">${join(c.methods,(m,i)=>method(c,m,i))}</div>
 <div class="check"><div><b>答案</b><span>${math(c.a)}</span></div><div><b>验算</b><span>${math(c.check)}</span></div></div>
 </div>${hide?ctrl('hide','','查看解法与验算','primary reveal'):''}
 ${siblings.length?`<section class="near"><h3>同一知识点，还会怎么问？</h3>${join(siblings,x=>ctrl('near',x.id,esc(x.name)+I('right',16)))}</section>`:''}
 <section id="refs"><h3>试卷出处 <em>${c.sources.length}</em></h3>
 ${c.sources.length?join(c.sources,({p,rows})=>`<div class="source"><div class="row"><a href="#papers/${p.id}">${nameOf(p)} · ${origin(p)} ${I('right',14)}</a>${ext(p.url,'看原卷')}</div>${join(rows,([no,desc])=>`<p><b>${esc(no)}</b> ${esc(desc)}</p>`)}</div>`):'<p>知识点补充题。已整理的样卷里暂时没有找到同型题。</p>'}
 </section></div>`;
}

function papersPage(){
 let params=[['area','全部区域',districts,area],['yr','全部年份',uniq(P.map(p=>p.year||'未注明')),yr],['kind','全部来源',['整卷','节选','校卷拓展'],kind]];
 $('#main').innerHTML=`<section class="intro"><div><h1>试卷索引</h1><p>北京 ${districts.length} 区 · ${regular.length} 份整卷 · ${P.filter(p=>!p.complete&&!p.extra).length} 份节选 · ${P.filter(p=>p.extra).length} 份校卷拓展 · ${entries} 条题号记录</p></div>
 <div class="search">${I('search',21)}<input type="search" id="paperQuery" aria-label="搜索试卷" placeholder="搜区名、学校、题号或题干线索" value="${esc(pq)}"></div></section>
 <section class="paperGrid"><div class="panel paperMenu"><div class="pickers">${join(params,([id,label,opts,v])=>`<select aria-label="${label}" id="${id}">${option('',label,v)}${join(opts,x=>option(x,x,v))}</select>`)}</div>
 <div id="paperList"></div></div><article class="panel" id="paperView"></article></section>`;
 showPapers();
}
function showPapers(){
 let match=p=>(!area||area===p.district)&&(!yr||yr===String(p.year||'未注明'))&&(!kind||kind===(p.extra?'校卷拓展':p.complete?'整卷':'节选'));
 let pass=x=>normalize(x).includes(normalize(pq)), hits=p=>pass(p.title+p.school+p.district+(p.year||''))?p.items:p.items.filter(r=>pass(r[0]+r[1]+indexed.get(r[2]).name));
 let list=P.filter(p=>match(p)&&hits(p).length);
 if(!list.includes(paper(focusPaper)))focusPaper=list[0]?.id;
 $('#paperList').innerHTML=join(list,p=>`<a href="#papers/${p.id}" class="paperRow ${p.id===focusPaper?'active':''}"><div class="row"><span>${nameOf(p)}</span><small>${origin(p)}</small></div><b>${esc(p.title)}</b><p>${hits(p).length} 条记录 · ${uniq(hits(p).map(r=>r[2])).length} 种题型</p></a>`)||'<div class="empty">没有匹配的试卷。'+ctrl('clearPaper','','清除筛选','smallBtn')+'</div>';
 let p=paper(focusPaper);
 $('#paperView').innerHTML=p?`<div class="paperHead">${ctrl('backPapers','',I('back')+' 试卷列表','mback')}<div class="row"><span class="badge f2">${origin(p)}</span>${ext(p.url,'打开原始来源')}</div>
 <h2>${esc(p.title)}</h2><p>${esc(p.coverage)}</p><p>${sample().includes(p)?'本卷计入当前考频。':'本资料不计入当前考频。'} 以下按题号摘记考法，点击查看同类例题。</p></div>
 <div class="sheet"><div><b>题号</b><b>考法摘要</b><b>对应题型</b></div>
 ${join(hits(p),([no,desc,id])=>`<a href="#card/${id}"><b>${esc(no)}</b><span>${esc(desc)}</span><span>${esc(indexed.get(id).name)} ${I('right',13)}</span></a>`)}</div>`:'<div class="empty">清除筛选或换一个关键词试试。</div>';
 $('#paperView').scrollTop=0;
}
function logPage(){
 let r=u.tries,byKey=uniq(r.map(x=>x.key));
 let groups=byKey.map(k=>{let rows=r.filter(x=>x.key===k),c=indexed.get(rows[0].id);return {rows,c,m:c?.methods.find(m=>m.key===k)}}).filter(x=>x.c&&x.m);
 $('#main').innerHTML=`<section class="intro"><div><h1>学习记录</h1><p>${esc(db.names[db.idx])} · ${disk?'仅保存在当前浏览器。清除浏览器数据会删除记录。':'浏览器存储不可用，请导出备份。'}</p></div><div class="actions">${ctrl('profile','','切换学生','smallBtn')}${ctrl('export','','导出记录','primary')}</div></section>
 <div class="logPage"><section class="panel metrics">${join([['记录次数',r.length],['做对了',r.filter(x=>x.result===0).length],['会做但失误',r.filter(x=>x.result===1).length],['思路不清',r.filter(x=>x.result===2).length],['我的马虎率',stat(r)]],([l,n])=>`<div><span>${l}</span><strong>${n}</strong></div>`)}</section>
 <section class="panel report"><div class="row"><h2>分解法看失误</h2>${ctrl('guide','','怎么算 '+I('help',15))}</div><p>马虎率 = 自认会做但失误的次数 ÷ 使用该方法的总次数。样本少、题目难度不同，结果仅供本人复盘。</p>
 ${groups.length?`<div class="tableWrap"><table><thead><tr><th>题型</th><th>解法</th><th>做对</th><th>失误</th><th>思路不清</th><th>马虎率</th></tr></thead><tbody>${join(groups,({rows,c,m})=>`<tr><td><a href="#card/${c.id}">${esc(c.name)}</a></td><td>${esc(m.title)}</td>${join([0,1,2],i=>'<td>'+rows.filter(x=>x.result===i).length+'</td>')}<td>${stat(rows)}</td></tr>`)}</tbody></table></div>`:`<div class="empty">还没有记录。做完一道题，在用过的解法下点“记一次”。<br><a class="primary" href="#map">去题型地图</a></div>`}</section>
 ${r.length?`<section class="panel report"><h2>逐次记录</h2>${join(r,(x,i)=>`<div class="history"><span>${new Date(x.at).toLocaleString('zh-CN',{hour12:false})}</span><a href="#card/${esc(x.id)}">${esc(indexed.get(x.id)?.name||x.id)} · ${esc(x.method)}</a><strong>${outcomes[x.result]} ${esc(x.why)}</strong>${ctrl('undo',i,'撤销')}</div>`)}</section>`:''}</div>`;
}
function guide(){
 const absent='东城 西城 朝阳 丰台 石景山 海淀 门头沟 房山 通州 顺义 昌平 大兴 怀柔 平谷 密云 延庆'.split(' ').filter(x=>!districts.includes(x));
 modal('数据说明',`<div class="read">
 <h3>范围与来源</h3>
 <p>聚焦北京小学六年级下学期毕业、期末复习。按小学一至六年级内容补基础，数与代数拆为“数与运算”和“数量关系”。目前有 ${keyCount} 个知识点，${C.length} 种题型，${methods} 套解法。其中 ${C.filter(c=>c.sources.length).length} 种有样卷线索。其余是补充题。每题给出可比较的常用解法，还可以继续补充其他方法。</p>
 <p>${ext('https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html','教育部课程标准')}　${ext('https://www.beijing.gov.cn/zhengce/zcjd/202407/t20240716_3750528.html','北京教材选用')}　${ext('https://www.51jiaoxi.com/sx/tb_b47844/','北京版目录')}　${ext('https://www.renjiaoshe.com/xiaoxueshuxue/','人教版目录')}　${ext('https://www.renjiaoshe.com/beishidaxxsx/','北师大版目录')}</p>
 <p>按教材主题归纳，未逐页对齐各版课本。覆盖 ${districts.length} 区、${P.length} 份公开资料。${absent.length?'待补区域有'+absent.join('、')+'。':''}每条记录提炼一道小题或一项考法。复合题标出主要入口，可能还要用其他知识。例题为自编，数字和情境与原题可能不同。</p>
 <h3>高频指样本里的出现比例</h3><p>${join([4,3,2,1,0],i=>freqs[i]+' '+C.filter(c=>c.lv===i).length+' 种　')}</p><p>分母用可核对题型的整卷。当前是 ${sample().length} 套。每套出现同一题型多次只记一次。可切换范围，排除练习卷及指导卷。</p>
 <p>高频 ≥ 50%。中频 ≥ 25% 且低于 50%。低频大于 0 且低于 25%。其余分成“仅补充卷”和“待补样本”。分档是复习约定。样本分布不均，不能推算全市命题概率。</p>
 <h3>名校优先如何排序</h3><p>参考 ${ext('https://www.xscxx.com/youshengxiao/hdqysx/202501188421.html','2025 海淀民间小学梯队')} 的第一梯队，收录署名清华附小的小升初资料和中关村一小的模拟题。排名来自民间，资料署名未经学校确认。</p>
 <p>每份上述校卷计 2 分，其他整卷或节选每份计 1 分。分数只影响“名校优先”的顺序。校卷、节选始终不计入整卷频率。</p>
 <h3>检查项与实际马虎率</h3>
 <p>先按解法里需额外留神的环节排序。1 项标低风险，2 项标中风险，3 项及以上标高风险。平级沿用编写顺序。标签来自人工分析，不能换算成百分比。不同方法的难易因人而异。</p>
 <p>每次只记录实际用过的解法。“会做但失误”次数 ÷ 该学生用该方法的全部记录，就是个人马虎率。思路不清单列，计入分母。没有记录就不显示百分比。</p>
 <p>学习记录和昵称仅存于本机当前浏览器，建议用代号。原卷来源为外部网站，部分只开放预览。</p></div>`);
}
function record(k){
 let m=cur.methods.find(x=>x.key===k);
 modal('记一次 · '+esc(m.title),`<p>${esc(db.names[db.idx])}　／　${esc(cur.name)}</p>
 <div class="outcomes">${join(outcomes,(o,i)=>ctrl('outcome',k+'|'+i,o))}</div>
 <div id="reason"></div>`);
}
function attempt(k,v,why=''){
 const old=$('#detail').scrollTop;
 u.tries.unshift({id:cur.id,key:k,method:cur.methods.find(m=>m.key===k).title,at:Date.now(),result:Number(v),why});
 save();dlg.close();detail();$('#detail').scrollTop=old;toast(disk?'已记录 · 可在学习记录中撤销':'仅本次有效，请导出备份');
}
function profiles(){
 modal('学习档案',`<p>不同学生分别统计。请使用代号，档案仅保存在此浏览器。</p><div class="profiles">${join(db.names,(x,i)=>ctrl('user',i,esc(x)+'<small>'+db.users[i].tries.length+' 次记录</small>'+(i===db.idx?I('check'):''),i===db.idx?'current':''))}</div>
 <form id="add"><input aria-label="新建档案昵称" id="name" placeholder="输入代号，如 学生 A" maxlength="16" required><button class="primary">新增</button></form>`);
}
function exportLog(){
 const json=JSON.stringify({name:db.names[db.idx],...u,legend:outcomes},null,2);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download='开卷数学-学习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200);
}

function clearMap(){
 g=-1;topic=key=s='';level=-1;only=false;cur=null;from='';hide=false;
}
function clearP(){area=yr=kind=pq='';focusPaper=''}
function selectCard(id,savePlace=true){
 const c=indexed.get(id); if(!c)return;
 if(!visible.includes(c)){clearMap();$('#search').value=''}
 cur=c;hide=false;document.body.classList.add('hasCard');
 draw(savePlace);$('#detail').scrollTop=0;
 const active=$('.result.active');
 if(active&&active.offsetParent)active.scrollIntoView({block:'nearest'});
 if(location.hash!=='#card/'+id)history.pushState(null,'','#card/'+id);
 if(innerWidth<=968)window.scrollTo(0,0);
 document.title=c.name+' · 开卷数学';
}
function route(){
 const [page,id]=location.hash.slice(1).split('/');
 const prev=mode;
 mode=page==='papers'?'papers':page==='log'?'log':'map';
 document.body.classList.remove('hasCard','hasPaper');top();
 document.title='开卷数学 · 北京小学题型地图';from='';
 if(mode==='papers'){
   if(id&&paper(id)){if(!document.querySelector('#paperList a[href="#papers/'+id+'"]'))clearP();focusPaper=id;document.body.classList.add('hasPaper')}
   else clearP();
   papersPage();
   const a=$('.paperRow.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
 }else if(mode==='log')logPage();
 else{
  if(page==='card'&&indexed.has(id)){
   const link=prev==='papers'?'#papers/'+(focusPaper||''):prev==='log'?'#log':'';
   if(!filtered().includes(indexed.get(id)))clearMap();
   cur=indexed.get(id);from=link;hide=false;document.body.classList.add('hasCard');renderMap();
   const a=$('.result.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
  }else{clearMap();renderMap()}
 }
 window.scrollTo(0,0);
}
function refresh(leaf=false){
 const treeY=$('#tree').scrollTop;
 from='';hide=false;cur=null;
 document.body.classList.remove('hasCard');
 if(location.hash!=='#map')history.replaceState(null,'','#map');
 document.title='开卷数学 · 北京小学题型地图';
 $('#search').value=s;draw();
 if(leaf)$('#tree').scrollTop=treeY;
 const a=$('#tree .leaves .current')||$('#tree .twig .current')||$('#tree .group.current');
 if(leaf&&a&&a.offsetParent&&$('#tree').clientHeight<$('#tree').scrollHeight)a.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]'),anchor=e.target.closest('a');
 if(anchor&&anchor.hash&&anchor.hash===location.hash){e.preventDefault();route();return}
 if(!el)return;
 let v=el.dataset.v,act=el.dataset.do;
 switch(act){
 case 'close':dlg.close();break;
 case 'guide':guide();break;
 case 'profile':profiles();break;
 case 'user':db.idx=Number(v);u=db.users[db.idx];save();dlg.close();top();if(mode==='map')draw(true);else if(mode==='log')logPage();break;
 case 'reset':clearMap();refresh();break;
 case 'marks':clearMap();only=true;refresh();break;
 case 'group':{
  let to=G.includes(v)?G.indexOf(v):Number(v),same=g===to&&act==='group'&&!G.includes(v)&&!topic;
  clearMap();g=same?-1:to;refresh(true);break;
 }
 case 'topic':topic=topic===v?'':v;key=s='';level=-1;refresh(true);break;
 case 'key':key=key===v?'':v;s='';level=-1;refresh(true);break;
 case 'topicJump':case 'keyJump':{
  const c=cur;clearMap();g=c.g;topic=c.topic;if(act==='keyJump')key=c.key;refresh(true);break;
 }
 case 'lv':level=Number(v);refresh();break;
 case 'pick':selectCard(v);break;
 case 'near':{
  const to=indexed.get(v);clearMap();g=to.g;topic=to.topic;key=to.key;$('#search').value='';visible=filtered();selectCard(v,false);break;
 }
 case 'bookmark':{
  const y=$('#detail').scrollTop;
  u.marks=u.marks.includes(v)?u.marks.filter(x=>x!==v):u.marks.concat(v);
  save();draw(true);if(!cur)document.body.classList.remove('hasCard');$('#detail').scrollTop=y;
  toast(u.marks.includes(v)?'已加入收藏':'已取消收藏');break;
 }
 case 'print':hide=false;detail();window.print();break;
 case 'hide':{const box=$('#detail'),pos=box.scrollTop;hide=!hide;detail();box.scrollTop=pos;break;}
 case 'refs':$('#refs').scrollIntoView({behavior:'smooth',block:'start'});break;
 case 'record':record(v);break;
 case 'outcome':{
  const [k,val]=v.split('|');
  if(val==='1'){
   const m=cur.methods.find(m=>m.key===k);
   $('#reason').innerHTML='<p>这次失误发生在哪一步？</p><div class="reasons">'+join(uniq([...m.risks,'抄写或口算','审题','其他']),r=>ctrl('mistake',k+'|'+r,esc(r),'smallBtn'))+'</div>';
  }else attempt(k,val);
  break;
 }
 case 'mistake':{const [k,why]=v.split('|');attempt(k,1,why);break}
 case 'undo':u.tries.splice(Number(v),1);save();logPage();toast('已经撤销该记录');break;
 case 'export':exportLog();break;
 case 'clearPaper':clearP();papersPage();break;
 case 'sourceBack':location.hash=from;break;
 case 'back':document.body.classList.remove('hasCard');history.replaceState(null,'','#map');$('.result.active')?.scrollIntoView({block:'nearest'});break;
 case 'backPapers':document.body.classList.remove('hasPaper');history.replaceState(null,'','#papers');$('.paperRow.active')?.scrollIntoView({block:'nearest'});break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='search'){const val=e.target.value;clearMap();s=val;refresh()}
 if(e.target.id==='paperQuery'){pq=e.target.value;document.body.classList.remove('hasPaper');showPapers()}
});
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='scope'){scope=value;score();refresh()}
 if(id==='sort'){sort=value;refresh()}
 if(['area','yr','kind'].includes(id)){
  if(id==='area')area=value;if(id==='yr')yr=value;if(id==='kind')kind=value;showPapers();
 }
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='add')return;
 e.preventDefault();let name=$('#name').value.trim();
 if(!name||db.names.includes(name)){toast('请换一个未使用的代号');return}
 db.names.push(name);db.users.push(base());db.idx=db.users.length-1;u=db.users[db.idx];
 save();dlg.close();top();if(mode==='map')draw(true);else if(mode==='log')logPage();
});
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left||e.target===dlg&&e.clientX>dlg.getBoundingClientRect().right)dlg.close()});
document.addEventListener('keydown',e=>{
 if(dlg.open||/INPUT|SELECT/.test(e.target.tagName))return;
 if(e.key==='/'&&$('.search input')){e.preventDefault();$('.search input').focus()}
});
window.addEventListener('hashchange',route);
route();

})();
