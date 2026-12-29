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


 c.search=normalize([G[c.g],c.name,c.topic,c.key,c.note,c.cue,c.q,...c.methods.map(m=>m.title),...c.sources.flatMap(x=>x.rows.map(r=>r[1]))].join(' '));
}
const freqs=['待补样本','仅补充卷','低频','中频','高频'];
const nameOf=p=>p.extra?p.school:`${p.district} ${p.year}`;
const origin=p=>p.extra?'校卷拓展':p.complete?p.kind==='毕业期末'?'毕业期末整卷':p.kind+'整卷':'节选';
const rank=c=>`<span class="badge f${c.lv}">${freqs[c.lv]}</span>`;
const ext=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ${I('link',13)}</a>`;
const ctrl=(action,v,txt,cls='',label='')=>`<button type="button" data-do="${action}" data-v="${esc(v)}" class="${cls}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${txt}</button>`;
const option=(value,label,chosen)=>`<option value="${esc(value)}" ${String(value)===String(chosen)?'selected':''}>${esc(label)}</option>`;
function modal(title,html){dlg.innerHTML=`<div class="dlgHead"><h2>${title}</h2>${ctrl('close','',I('x'),'tool','关闭')}</div><div class="dlgBody">${html}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function bar(c){
 if(!['save','sale','discount','saveamt','of','left','rise','fall'].includes(c.id))return '';
 const data={save:[80,'实付 80%','省 36 元','原价 ？'],sale:[80,'实付 144 元','省 20%','原价 ？'],discount:[85,'实付 85%','省 15%','原价 240 元'],of:[35,'故事书 35%','其他 65%','共 80 本']}[c.id];
 return data?`<div class="parts"><p>${data[3]}</p><div><b style="width:${data[0]}%">${data[1]}</b><span>${data[2]}</span></div></div>`:'';
}
function method(c,m,i){
 let count=m.risks.length, risk=Math.min(3,count);
 return `<section class="method" tabindex="-1" data-method="${m.key}"><div class="row"><h3><em>${i+1}</em>${esc(m.title)}</h3><span class="risk r${risk}">${decisions.reviews[c.id]?'检查 '+count+' 项':['','低','中','高'][risk]+'风险 · '+count+' 处'}</span></div>
 <ol>${join(m.steps,t=>'<li>'+math(t)+'</li>')}</ol>
 <div class="danger"><b>易错点</b> ${math(m.pitfall)}</div><div class="fine tags">检查项　${esc(m.risks.join(' · '))}</div>
 </section>`;
}
const cases=window.BJ.cases.map((x,i)=>({...x,id:'case'+(i+1)}));
const topics=uniq(C.map(c=>c.topic));
const fullLabels={'大题':'大题','选择':'选择题','填空':'填空题','判断':'判断题','计算':'计算题','口算':'口算','解方程':'解方程','操作':'作图操作','全部':'全部题型'};
const sectionNames=Object.keys(fullLabels);
const formTips={
 大题:'先拆小问。把上一问得到的量写上单位，标出下一问会用到的数。',
 选择:'先读清要选正确项还是错误项。能用范围或反例排除的，先排除。',
 填空:'先圈出括号后的单位、精度和格式。写完把数填回原句再读一遍。',
 判断:'遇到“一定”“所有”先找反例。判断成立时要说出依据。',
 口算:'先确定符号和数量级。分数先看能不能约分，小数最后核对小数点。',
 计算:'先标出每层最后算的符号。观察有没有相同因数或可以凑整的数。',
 解方程:'先找未知数所在的项。等式两边保持相等。解完代回原式。',
 操作:'先在图上标出基准点、方向和尺寸。画完核对对应点和长度。',
 全部:'按主题展开知识点。点进具体问法，比较各条解法的易错处。'
};
const kinds=uniq(cases.map(c=>c.kind));
const ways={
 '行程与工程':'按出发、停留、加入、退出分段。每段只算一次。',
 '分数与比例':'先找单位“1”。两次变化要分别标明基准量。',
 '费用与方案':'先写固定费用和各段单价。再比较最终实付。',
 '方程建模':'选未知量，把同一个总量用两种方式写出来。',
 '立体几何':'先分清求用料、容积还是排水体积。标出内外尺寸。',
 '比例尺与位置':'先定观测点和方向。统一长度单位后再换算。',
 '平面几何':'周长只沿外边界走。面积先拆成基本图形。',
 '统计分析':'先读图例与单位，再查总量和占比能否相互还原。',
 '规律探究':'先算前几项，区分每次增加量和累计总数。',
 '读数与换算':'先把数分级，找准进率和单位。计算后按题意改写。',
 '开放说理':'把结论写成一句可验证的话。给出证据，说明适用条件。'
};
const known={};
for(const [k,ids] of Object.entries({
 '行程与工程':'travel return turnmeet meet chase work team pump schedule clock pace dmmidpoint uphour uplap speedrise',
 '费用与方案':'discount save sale stack rtwice tier tariff membership balancefee tcost unitcmp pack voucher budget updeal upfee uptaxed money tax',
 '方程建模':'chicken letter multiple eq surplus upprice',
 '比例尺与位置':'scale real map gmaparea gmaptime gtranslate point bearing gbearingback',
 '规律探究':'oddsquare power tlinear tmap tcycle tstep tgrid dmsquare ttriangle',
 '读数与换算':'nread nrewrite decadd mass oldmass',
 '开放说理':'nfwhy task tconvert gmeasure nrefute sclaim ssuggest sframe',
 '统计分析':'dgraph upburn upsample',
 '立体几何':'arch upbag gballsum gblocks gcrotate gcproof'
}))for(const id of ids.split(' '))known[id]=k;
const bigGroup=c=>known[c.id]||(c.g===3?'统计分析':c.g===4?'规律探究':c.g===2?(['圆柱与圆锥','长方体与正方体','容积与排水','展开与折叠','观察物体'].includes(c.topic)?'立体几何':'平面几何'):c.topic==='购物与利息'?'费用与方案':c.topic==='式与方程'?'方程建模':'分数与比例');
const exams=window.BJ.choices;
const verdicts={
 nmove:['0.036 的小数点向右移动两位，得到 0.36。','错。右移一位才得到 0.36。移动两位应为 3.6。'],
 tpigeon:['有红、黄、蓝球各 5 个。任意摸 3 个，必有两个同色。','错。红、黄、蓝各一个就是反例。摸 4 个才能保证。'],
 schartkind:['折线统计图能表示各时刻的数据，也能看出增减趋势。','对。读点看数量，看相邻点连线的方向判断变化。'],
 schance:['袋里有 3 个红球和 7 个白球，随机摸一个一定是白球。','错。白球较多，仍有机会摸到红球。'],
 gsymtest:['所有平行四边形都是轴对称图形。','错。相邻两边不相等且没有直角的平行四边形就是反例。'],
 gzoomarea:['把长和宽都放大到原来的 2 倍，面积也变成原来的 2 倍。','错。长和宽各放大 2 倍，面积变成 4 倍。']
};
const years=[2026,2025,2024,2023],regions='东城 西城 朝阳 海淀 丰台 石景山 门头沟 房山 通州 顺义 昌平 大兴 怀柔 平谷 密云 延庆 燕山'.split(' ');
const priority=['全部优先级','优先 · 毕业期末整卷','其次 · 其他整卷','补充 · 局部可核','拓展 · 校卷'];

const normCards=c=>c.sources.flatMap(x=>x.rows);
for (const c of C){c.forms=uniq(normCards(c).map(r=>r[3]));c.major=bigGroup(c)}
for(const c of cases){c.major=c.kind;c.search=normalize(c.kind+c.problem+c.name+c.signal+c.strategy.title+c.strategy.rule);c.methods=[]}
let form='大题',sub='',g=-1,topic='',key='',sort='count',s='',level=-1,scope='all',cur,mode='map',from='',visible=[],focusPaper='',hide=false;
let area='',yr='',priorityFilter='',pq='',paperForm='',dlg=$('#dialog'),selectedNo='',detailForm='',savedMapY=0;
const sample=()=>scope==='all'?regular:strict;
const mark=c=>c.id.startsWith('case');
const sheetTitle=f=>fullLabels[f]||f;
// A step describes the main task. Its references point to useful earlier results.
const acts={
 读:['读图补数','要读数或补图？','先找行列、单位和同一类数据。补完后检查合计。','补图先对齐类别','表格与图、读写换算'],
 顺:['顺着算','从已知求结果？','写出题目要求的量和单位。从已知量出发，分段或分份算。','每份量 × 份数','合计、换算、求面积'],
 逆:['倒着推','已知结果求原数？','先写正向关系，圈出未知量。把最后一步反过来，或列方程。','部分 ÷ 对应占比','还原、求未知量'],
 比:['作比较','跟谁比？','先统一单位。问多百分之几，用差除以“比”后面的量。','差 ÷ 比较基准','判断够不够、比差距'],
 找:['找规律','哪一项没变？','先列前三项，看每次增量或循环。写出关系后，再换一项验证。','首项与每次增量','变化、循环、写通式'],
 说:['说明理由','凭什么成立？','给结论，引用具体数据，再说明联系。要推翻“一定”，找一个符合条件的反例。','结论、证据、理由','建议、反例、解释']
};
const actKeys=Object.keys(acts), symbols='①②③④⑤⑥⑦⑧⑨';
const relations={
 split:['分开做','各问都能从题干出发。','先拿最有把握的一问。','xc2026-5'],
 chain:['接着算','后一步用到前一步。','把中间结果连同单位写在旁边。','hd2024-20'],
 mix:['跳着做','一部分相连，其他可先做。','卡住时，先找能从题干直接下手的问。','cp2025-28'],
 solo:['单分项','索引只有一个分项。','按题目要求选一个主要动作。','xc2026-1']
};
function relation(items){
 if(items.length===1)return 'solo';
 if(items.every(t=>!t.need.length))return 'split';
 return items.slice(1).every((t,j)=>t.need.includes(j+1))?'chain':'mix';
}
const plans=window.BJ.routes.map(r=>{
 const p=paper(r.paper),uid=p.id+'-'+(p.id==='tz2026'&&r.no==='四.2'?'iv-':'')+r.no.replace(/^.*\./,'').replace('卷二','part2');
 const items=r.steps.map(([n,k,label,need])=>({n,k,label,need,row:p.items.find(a=>a[0]===n)}));
 const tag=relation(items),seq=items.map(t=>t.k).join('');
 const title=nameOf(p)+' · '+r.no;
 const kw=normalize([title,p.title,seq,...items.map(t=>acts[t.k][0]),...items.flatMap(t=>[t.label,t.row[1],indexed.get(t.row[2]).name])].join(' '));
 return {uid,p,items,tag,seq,title,kw,no:r.no,note:r.note};
});
const byPlan=new Map(plans.map(q=>[q.uid,q]));
const byStep=new Map(plans.flatMap(q=>q.items.map(o=>[q.p.id+'/'+o.n,q])));
const worked={
 'cp2025-28':{tag:'先求总量，再换基准比较',links:['cp2026-28'],what:'电瓶车 48 人，占 30%。私家车 72 人。公交车占 15%。步行 16 人，占 10%。',
  lines:['48 ÷ 30% ＝ 160 人。也可以用 16 ÷ 10% 验算。','私家车占 72 ÷ 160 ＝ 45%。公交车有 160 × 15% ＝ 24 人。','（72 − 48）÷ 48 ＝ 50%。直接读两根柱子就够了。','例如，乘私家车的有 72 人。建议路程合适、有公交线路的同学改乘公交。'],
  tip:'没算出 160 人，也能用 72 和 48 做第③项。分母选 48，不能选总人数。'},
 'cp2026-28':{tag:'先求总量，再换基准比较',links:['cp2025-28'],what:'足球 30 人，占 25%。篮球 36 人，羽毛球 30 人。',
  lines:['30 ÷ 25% ＝ 120 人。','篮球占 36 ÷ 120 ＝ 30%。乒乓球有 120 − 36 − 30 − 30 ＝ 24 人。','（36 − 30）÷ 30 ＝ 20%。足球人数是比较的基准。'],
  tip:'第③项不需要 120。比较的是篮球和足球，直接用题给的 36 和 30。'},
 'xc2026-5':{tag:'同一组尺寸，体积和面积分开算',links:['hd2023-24'],what:'长方体长 6 厘米，宽和高都是 3 厘米。沿宽的方向挖去直径 4 厘米的半圆柱。取 π≈3.14。',
  lines:['6 × 3 × 3 − 3.14 × 2² × 3 ÷ 2 ＝ 35.16 立方厘米。','前后两面共（6 × 3 − 3.14 × 2² ÷ 2）× 2 ＝ 23.44 平方厘米。'],
  tip:'前后两个面可以单独算。画出长方形和半圆，标出半径 2 厘米。'},
 'hd2024-20':{tag:'先求净重，再求倍数',links:['xc2024-25'],what:'妈妈抱着宝宝重 63 千克，妈妈单独重 58.5 千克。',
  lines:['63 − 58.5 ＝ 4.5 千克。这是宝宝的体重。','58.5 ÷ 4.5 ＝ 13。妈妈的体重是宝宝的 13 倍。'],
  tip:'先把 4.5 千克写在第二个算式的除数位置。验算时用 4.5 × 13 加上 4.5，应得到 63。'}
};
const twins=[['cp2025-28','cp2026-28','比较多百分之几'],['hd2026-6','sy2026-30','用样本估总体'],['dc2025-6','fs2025-25','dx2023-30','解释或提建议']];
const actionBadge=k=>`<b class="actionIcon ac${actKeys.indexOf(k)}">${k}</b>`;
const uidOf=p=>p?'#steps/'+p.uid:'#map';
const miniSeq=seq=>`<span class="miniSeq">${join([...seq],k=>actionBadge(k))}</span>`;
const uses=ns=>ns.length?'用 '+ns.map(n=>symbols[n-1]).join('、'):'可先做';
const planLink=(id,label)=>`<a href="#steps/${id}">${esc(label||byPlan.get(id).title)} ${I('right',13)}</a>`;
function comboPicture(r){
 const xy=[[18,13],[57,13],[96,13]];
 return `<svg class="comboPic" aria-hidden="true" viewBox="0 0 112 26" width="112" height="26">${join(xy,([x,y],i)=>`<circle cx="${x}" cy="13" r="11" fill="currentColor" opacity=".12"/><text x="${x}" y="17.5" text-anchor="middle" font-size="13" font-weight="650" fill="currentColor">${i+1}</text>${i<2&&(r==='chain'||r==='mix'&&!i)?`<path d="M${x+12} 13h14m-4 -4 4 4 -4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>`:''}`)}</svg>`;
}
function planStat(){
 const complete=plans.filter(q=>q.p.complete&&q.items.length>1);
 const raw=new Set(complete.map(q=>q.items.map(t=>t.row[2]).join('/'))).size;
 return `<div class="read"><h3>为什么先看动作</h3><p>26 份整卷中有 ${complete.length} 组含多个分项。按旧考法编号逐一串联，可得到 ${raw} 种不同顺序。这里把每项归到一个主要动作，再看哪些结果可以接着用。</p>
 <h3>小问怎么分组</h3><p>同卷同题号放在一起。2026 西城卷二按同一任务合并。2025 丰台第 34、35 题共用材料，仍各保留题号。一问也可能拆成两个分项，例如补扇形图和补条形图。</p>
 <p>所有资料中有 ${plans.length} 组大题，${plans.filter(q=>q.items.length>1).length} 组有多个分项。动作和先后顺序是备课建议。箭头表示一种可行解法会用到的结果。其他解法可能绕开这一步。</p>
 <h3>统计图的三个数字</h3><p>26 份整卷中，10 份含“双图反求总数”或“双图交叉补缺”任一考法。逐题看，有 7 份先反求总量，再补图或补数。补图包括只补条形图的情形。再比较多百分之几、最后给建议的完整四步只见于昌平 2025 第 28 题。</p><p>统计按卷去重。节选、校卷和原创例题不计入这三个数字。</p></div>`
}
function chartFamilies(){
 const compare=`<table class="pair"><thead><tr><th>套用同一步</th><th>昌平 2025 · 出行</th><th>昌平 2026 · 球类</th></tr></thead><tbody><tr><th>求总人数</th><td>48 ÷ 30% ＝ 160</td><td>30 ÷ 25% ＝ 120</td></tr><tr><th>补图</th><td>45%，24 人</td><td>30%，24 人</td></tr><tr><th>多百分之几</th><td>24 ÷ <b>48</b> ＝ 50%</td><td>6 ÷ <b>30</b> ＝ 20%</td></tr><tr><th>提建议</th><td>用出行数据支持</td><td>没有这一问</td></tr></tbody></table>`;
 return `<details class="family" open><summary>同样的前两步，后面怎么变？</summary>
 <p>26 份整卷里，7 份先反求总量再补图。看下一项问什么。</p>
 ${join(twins,arr=>`<div><strong>${arr.at(-1)}</strong><div>${join(arr.slice(0,-1),id=>planLink(id,nameOf(byPlan.get(id).p)))}</div></div>`)}
 <small>四步齐全的仅见昌平 2025 第 28 题。</small>
 <details class="compareYears"><summary>并排看昌平两年的第 28 题</summary>${compare}<p>两年都是拿两类人数的差，除以“比”后面的那一类人数。</p></details></details>`;
}
function stepDisplay(q){
 const demo=worked[q.uid], near=plans.filter(v=>v.uid!==q.uid&&v.seq===q.seq&&v.items.length>1);
 const chart=twins.some(a=>a.includes(q.uid));
 const heading=demo?.tag||q.items.map(t=>t.label).slice(0,2).join(' · ')+(q.items.length>2?'…':'');
 return `<div class="planTitle"><div><div class="planMeta">${q.title}　/　${origin(q.p)}</div><h2>${heading}</h2></div><span>${relations[q.tag][0]}</span></div>
 ${demo?`<p class="knownData"><b>题给条件</b>　${demo.what}</p>`:''}
 <div class="stepRows">${join(q.items,(a,j)=>`<div class="oneStep">
 <div class="stepNum">${symbols[j]}</div>
 <div><div class="stepWhat">${actionBadge(a.k)}<a href="#card/${a.row[2]}/${encodeURIComponent('大题')}/${q.p.id}/${encodeURIComponent(a.n)}">${esc(a.label)} ${I('right',13)}</a><small class="${a.need.length?'carry':''}">${uses(a.need)}</small></div>
 <p>${esc(demo?demo.lines[j]:a.row[1])}</p>${stepModels(q,a)}</div></div>`)}</div>
 <div class="takeaway"><b>${demo?'得分提醒':q.items.length>1?'做题顺序':'下笔前'}</b><span>${esc(demo?.tip||q.note||acts[q.items[0].k][2])}</span></div>
 <div class="jumpLinks"><a href="#papers/${q.p.id}/${encodeURIComponent(q.items[0].n)}">定位原卷题号 ${I('right',13)}</a>${ext(q.p.url,'查看来源')}${demo?.links.map(id=>planLink(id,'对照 '+byPlan.get(id).title)).join('')||''}</div>
 ${chart?chartFamilies():near.length?`<div class="jumpLinks"><strong>动作顺序相同</strong>${join(near.slice(0,4),v=>planLink(v.uid))}</div>`:''}`
}

function planHeader(tab){
 const isModel=tab==='models';
 const opening=isModel?`<section class="intro plansIntro"><div><h1>北京小学数学<span>解题模型</span></h1><p>把 ${modelFor.size} 种大题考法归成 ${modelList.length} 个模型。先认条件，再写第一步。</p></div>
 <div class="actions"><a class="smallBtn" href="#mind/models">${I('map',16)} 模型简图</a>${ctrl('modelInfo','','归并说明','smallBtn')}<a class="primary" href="#test">混合自测 ${I('right',14)}</a></div></section>`:`<section class="intro plansIntro"><div><h1>北京小学数学<span>大题拆解</span></h1><p>先看每一问要做什么，再看它能用上哪一问的结果。</p></div>
 <div class="actions"><a class="smallBtn" href="#mind/steps">${I('map',16)} 看简图</a>${ctrl('planInfo','','统计口径','smallBtn')}<a class="primary" href="#study/0">按知识点查题 ${I('right',14)}</a></div></section>`;
 return opening+`<div id="examNav">${sectionNames.map((f,i)=>`<button data-do="openForm" data-v="${i}" class="${i===0?'chosen':''}">${sheetTitle(f)}${i===0?'<span>重点</span>':''}</button>`).join('')}</div>
 <div class="studyModes"><a href="#map" class="${isModel?'on':''}">解题模型</a><a href="#steps" class="${tab==='home'?'on':''}">六个动作</a><a href="#steps/list" class="${tab==='list'?'on':''}">按原卷拆题</a><a href="#study/0">考法详表</a></div>`
}
function planHome(which='mix',act=''){
 if(!['split','chain','mix'].includes(which))which='mix';
 const q=byPlan.get(relations[which][3]);
 const focus=actKeys.indexOf(act);
 const lead=focus<0?'':`<div class="actHint">${actionBadge(act)}<div>${acts[act][2]}<br><a href="#steps/list/a${focus}">查原卷中的“${acts[act][0]}” ${I('right',12)}</a></div></div>`;
 $('#main').innerHTML=planHeader('home')+`<div class="introPlans"><div class="planLeft">
 <section class="panel planPanel"><h2><em>1</em>这一问要做什么？</h2>
 <div class="sixActs">${join(actKeys,(k,i)=>`<a href="#steps/home/${which}/${i===focus?'':i}" class="${focus===i?'on':''}">${actionBadge(k)}<span><b>${acts[k][0]}</b><small>${acts[k][1]}</small></span></a>`)}</div>${lead}</section>
 <section class="panel planPanel"><h2><em>2</em>上一问卡住，下一问能做吗？</h2>
 <div class="relationList">${join(['split','chain','mix'],r=>`<a class="${r===which?'on':''}" href="#steps/home/${r}/${focus<0?'':focus}">${comboPicture(r)}<div><b>${relations[r][0]}</b><p>${relations[r][1]}</p></div>${I('right',16)}</a>`)}</div>
 <div class="relHint">${relations[which][2]} <a href="#steps/list/${which}">查看同类 ${I('right',12)}</a></div></section>
 <section class="panel planPanel transfer"><h2>换个情境，方法还能用吗？</h2>${join([14,17,18],j=>{const c=cases[j-1];return `<a href="#case/${c.id}"><span><strong>${c.strategy.title}</strong><small>${c.strategy.rule}</small></span>${I('right',16)}</a>`})}</section></div>
 <article class="panel planPanel featuredPlan"><div class="planKicker"><b>原卷示范</b>${planLink(q.uid,'打开原题拆解')}</div>${stepDisplay(q)}</article></div>`
}
let planScope='main',planFilter='multi',planQuery='';
const filterNames={multi:'多分项',split:'分开做',chain:'接着算',mix:'跳着做',solo:'单分项',all:'全部大题'};
function planListView(criterion,keep=false){
 planFilter=Object.hasOwn(filterNames,criterion)||/^a[0-5]$/.test(criterion)?criterion:'multi';
 if(!keep){planScope='main';planQuery=''}
 $('#main').innerHTML=planHeader('list')+`<section class="panel routeBank">
 <div class="planInputs"><div class="search">${I('search',20)}<input type="search" id="planSearch" aria-label="搜索大题" placeholder="搜地区、题号或线索，如「占比」" value="${esc(planQuery)}"></div>
 <select id="planScope" aria-label="资料范围">${join([['main','26 份整卷'],['strict','16 份毕业期末主卷'],['all','全部资料（含节选）']],([v,t])=>option(v,t,planScope))}</select>
 <select id="planFilter" aria-label="题组筛选">${join(Object.entries(filterNames),([v,t])=>option(v,t,planFilter))}<optgroup label="按包含的动作">${join(actKeys,(k,i)=>option('a'+i,acts[k][0],planFilter))}</optgroup></select></div>
 <p id="planCount"></p><div id="planList"></div></section>`;
 routeResults();
}
function routeResults(){
 const all=plans.filter(q=>planScope==='all'||(planScope==='strict'?q.p.priority===1:q.p.complete));
 const f=planFilter;
 const chosen=all.filter(q=>(f==='all'||q.tag===f||f==='multi'&&q.tag!=='solo'||/^a[0-5]$/.test(f)&&q.seq.includes(actKeys[+f[1]]))&&planQuery.trim().split(/\s+/).every(x=>q.kw.includes(normalize(x))));
 const count=k=>all.filter(q=>q.tag===k).length;
 $('#planCount').innerHTML=`<b>找到 ${chosen.length} 组</b> <span>所选范围内，多分项共 ${all.length-count('solo')} 组</span> ${join(['split','chain','mix'],r=>ctrl('planPick',r,relations[r][0]+' '+count(r),r===planFilter?'on':''))} ${ctrl('planReset','','重置')}`;
 $('#planList').innerHTML=join(chosen,q=>`<a class="planRow" href="${uidOf(q)}"><div><b>${q.title}</b><small>${origin(q.p)} · ${relations[q.tag][0]}</small></div><div>${miniSeq(q.seq)}<p>${join(q.items,(o,j)=>(j?'　':'')+symbols[j]+esc(o.label))}</p></div>${I('right',16)}</a>`)||'<div class="empty">当前筛选范围没有匹配项。可切换到全部资料，或清空关键词。</div>';
}
function planDetail(q){
 const siblings=plans.filter(v=>v.p===q.p&&v!==q);
 $('#main').innerHTML=`<div class="standalone"><div class="pathLinks"><a href="#steps">${I('back',15)} 六个动作</a><a href="#steps/list/keep">按原卷拆题</a>${ctrl('printPlan','','打印本题','smallBtn')}</div>
 <article class="panel planPanel">${stepDisplay(q)}
 <p class="planFoot">序号按索引分项标注，可能细于卷面小问。依赖表示建议复用的结果。点动作旁的文字可看同类解法。</p></article>
 ${siblings.length?`<div class="panel planPanel also"><h3>同卷其他大题</h3>${join(siblings,v=>planLink(v.uid,v.no+'　'+v.items[0].label))}</div>`:''}</div>`;
 document.title=q.title+' · 大题拆解';
}
function goPlan(parts){
 const [,target,filter,num]=parts;
 clearMap();
 if(target==='list'){
  if(filter==='keep'){planListView(planFilter,true)}
  else planListView(filter);
 }else if(byPlan.has(target))planDetail(byPlan.get(target));
 else planHome(filter,num?actKeys[Number(num)]:'');
}
function exerciseStrategy(c){
 const d=c.strategy;
 return `<div class="caseSummary"><strong>${d.rule}</strong>${join(d.steps,([k,label,need],j)=>`<div>${symbols[j]} ${actionBadge(k)} <span>${label}</span><small>${uses(need)}</small></div>`)}<a href="#steps">查看六个动作和三种顺序 ${I('right',12)}</a></div>`
}


// Model defaults live on variants. A specific question may need a different final
// operation, or a short sequence of operations. Only the final one counts in ranks.
const modelList=window.BJ.models.map((m,j)=>({...m,no:String(j+1).padStart(2,'0'),ids:Object.keys(m.members)}));
const modelGroups=uniq(modelList.map(m=>m.group));
const modelIndex=new Map(modelList.map(m=>[m.id,m]));
const modelFor=new Map(modelList.flatMap(m=>m.ids.map(cid=>[cid,m])));
const rowModels=new Map(plans.flatMap(q=>q.items.map(a=>{
 const key=q.p.id+'/'+a.n, special=window.BJ.paths[key], cid=a.row[2], path=special?.path||[cid];
 const chain=path.map(id=>modelFor.get(id));
 return [key,{q,a,chain,main:chain[chain.length-1],tip:special?.tip||modelFor.get(cid).members[cid]}];
})));
const modelRows=[...rowModels.values()];
for(const m of modelList){
 m.refs=modelRows.filter(r=>r.main===m);
 m.cases=cases.filter(c=>window.BJ.caseModels[c.id].some(id=>modelFor.get(id)===m));
 m.kw=normalize([m.name,m.group,m.cue,m.formula,m.check,...m.steps,...Object.values(m.members),...m.ids.map(id=>indexed.get(id).name),...m.cases.map(c=>c.name),...m.refs.map(r=>r.a.row[1]),...(m.examples||[]).flat()].join(' '));
}
const modelHref=m=>'#models/'+m.id;
const modelAnchor=m=>`<a href="${modelHref(m)}">${m.no}　${esc(m.name)}</a>`;
const modelLinks=chain=>`<div class="chainLinks">${chain.map(modelAnchor).join('<span>→</span>')}</div>`;
function practiceAnchor(r){
 const i=decisions.practice.findIndex(v=>rowModels.get(v.source)===r);
 return i<0?'':`<a class="clueLink" href="#chains/${i+1}">练一道同结构新题 ${I('right',14)}</a>`;
}
function stepModels(q,a){
 const r=rowModels.get(q.p.id+'/'+a.n);
 return `<div class="stepModels">${modelLinks(r.chain)}<div>${esc(r.tip)}</div>${practiceAnchor(r)}</div>`;
}
function modelEntry(ids){
 const chain=uniq(ids.map(k=>modelFor.get(k)).filter(Boolean));
 return chain.length?`<div class="modelEntry"><b>解题模型</b>${modelLinks(chain)}</div>`:'';
}
let modelScope='strict',modelQuery='',demoSaved=false;
function frequency(m){
 const rows=m.refs.filter(r=>(modelScope==='strict'?strict:regular).includes(r.q.p));
 return {m,n:uniq(rows.map(r=>r.q.p.id)).length,items:rows.length};
}
function frequencyLeaders(){
 const base=modelScope==='strict'?strict:regular;
 const sorted=modelList.map(frequency).sort((a,b)=>b.n-a.n||b.items-a.items||Number(a.m.no)-Number(b.m.no));
 const pick=sorted.slice(0,6),hits=sum(pick,x=>x.items),all=sum(sorted,x=>x.items);
 return `<div class="leaderTop"><h2>先看这 6 张卡</h2><select id="modelScope" aria-label="选择试卷范围">${option('strict',strict.length+' 份毕业期末主卷',modelScope)}${option('regular',regular.length+' 份全部整卷',modelScope)}</select></div>
 <div class="leaders">${join(pick,({m,n})=>`<a href="${modelHref(m)}"><span>${m.no}</span><b>${esc(m.name)}</b><small>${n} / ${base.length} 卷</small></a>`)}</div>
 <p>按出现卷数排序。${all} 个大题分项中，${hits} 个主要用到这 6 种解法。${ctrl('modelInfo','','怎么算的？','textOnly')}</p>`;
}
function exampleSwitch(){
 return `<div class="demoKicker">容易混的两道题</div><h2>同样打八折，为什么除数不同？</h2>
 <div class="pairToggle">${join(['实付 72 元','省下 72 元'],(t,j)=>`<button data-do="switchDemo" data-v="${j}" aria-pressed="${Number(demoSaved)===j}">${t}</button>`)}</div>
 <div class="fractionTape ${demoSaved?'isSave':''}" aria-hidden="true"><div>付 80%</div><div>省 20%</div></div>
 <div aria-live="polite"><p>${demoSaved?'72 元对应省下的 20%。':'72 元对应付出的 80%。'}</p>
 <strong>原价 ＝ 72 ÷ ${demoSaved?'20% ＝ 360':'80% ＝ 90'} 元</strong></div>
 <a href="#models/share">看 5 种题怎样用同一个除法 ${I('right',15)}</a>`;
}
function showIndex(){
 const target=$('#modelIndex'),kw=normalize(modelQuery);
 const found=modelList.filter(m=>modelGroups.includes(modelQuery)?m.group===modelQuery:!kw||m.kw.includes(kw));
 $('#indexCount').textContent=kw?'找到 '+found.length+' 个':'共 '+modelList.length+' 个';
 target.innerHTML=join(modelGroups,(g,i)=>{
   const a=found.filter(m=>m.group===g);
   return a.length?`<section class="panel modelGroup" style="--accent:${palette[i%5]}"><h3>${I('g'+[0,1,4,2,2,3][i],19)} ${g}<small>${a.length}</small></h3>
   ${join(a,m=>`<a class="modelLine" href="${modelHref(m)}"><small>${m.no}</small><b>${esc(m.name)}</b>${I('right',14)}</a>`)}</section>`:'';
 })||(`<p class="noModel">没有找到。试试“折扣”“体积”或“人均”。 ${ctrl('resetModels','','清空搜索','textOnly')}</p>`);
}
function modelHome(filter){
 clearMap();
 if(location.hash==='#map'||!location.hash)modelQuery='';
 if(filter!==undefined&&modelGroups[Number(filter)])modelQuery=modelGroups[Number(filter)];
 else if(modelGroups.includes(modelQuery))modelQuery='';
 $('#main').innerHTML=planHeader('models')+`<div class="modelsPage">
 <section class="quickStart">
 <a class="startNow" href="#choose"><span>${I('map',20)}</span><div><b>拿到题，第一步写什么？</b><small>走三步判断树，看条件选列式</small></div>${I('right',18)}</a>
 <a href="#chains"><div><b>连续判断</b><small>11 道组合训练</small></div>${I('right',16)}</a>
 <a href="#samples"><div><b>试卷够用吗？</b><small>查看逐年对照</small></div>${I('right',16)}</a>
 </section><div class="modelStart"><section id="demoPair" class="panel">${exampleSwitch()}</section><section id="leaderBox" class="panel">${frequencyLeaders()}</section></div>
 <div class="allHeading"><div><h2>全部模型</h2><span id="indexCount" aria-live="polite"></span><a href="#outline">先看 23 条复习提纲 ${I('right',13)}</a></div>
 <label>${I('search',17)}<input type="search" id="modelSearch" value="${esc(modelQuery)}" aria-label="查解题模型" placeholder="搜题意，如折扣、人均、排水"></label></div>
 <div id="modelIndex"></div>
 <p class="modelEnd">老师备课可查 <a href="#study/0">${modelFor.size} 种大题考法</a> 和 <a href="#steps/list">${plans.length} 组原卷拆解</a>。原题只作索引，模型卡中的自测题为原创。${ctrl('modelInfo','','归并说明','textOnly')}</p></div>`;
 showIndex();
 $('#modelSearch').oninput=e=>{modelQuery=e.target.value;showIndex()};
 $('#leaderBox').onchange=e=>{
  modelScope=e.target.value;
  $('#leaderBox').innerHTML=frequencyLeaders();
  $('#modelScope').focus({preventScroll:true});
 };

}
function modelInfo(){
 const extra=Object.values(window.BJ.paths);
 return `<div class="read"><h3>一张卡能解几种题？</h3><p>先看数量关系和解题步骤。换故事、换图表，能用同一套步骤就合并。分母、单位或先后顺序容易混的地方，放在卡片的防错栏。共 ${modelFor.size} 种大题考法，归入 ${modelList.length} 个模型。其他卷面题型仍可按原目录查看。</p>
 <p><a href="#outline">打开复习提纲</a>，先看15张卡共用的4个关系，再按问法学另外19张。提纲保留全部卡号。</p><h3>拿到题，先写哪一步？</h3><p><a href="#choose">走一遍判断树</a>，先选要解决的问题，再选已知条件和具体问法。遇到复合题，可做<a href="#chains">连续判断训练</a>。所有例题均有推荐解法，理由针对题中的这组数。</p>
 <h3>怎么处理综合题？</h3><p>${plans.length} 组大题共 ${modelRows.length} 个分项。每种考法有一张默认卡。另给 ${extra.length} 个分项写了专门提示，其中 ${modelRows.filter(r=>r.chain.length>1).length} 项标了多个模型。按题库中的题意摘要归纳，可点原卷题号核对。同一题可能还有别的解法。</p>
 <h3>先看哪几张？</h3><p>每项只计解题顺序里的最后一张卡。同卷出现多次只算一卷。先按出现卷数，再按分项数，最后按卡号排序。默认取 ${strict.length} 份毕业期末主卷，也可看 ${regular.length} 份整卷。节选和拓展材料只列在出处中。</p>
 <p><a href="#samples">查看现有样本是否够用</a></p><h3>怎样检验能否节省时间？</h3><p>找起点接近的学生，随机分组。一组用地图，一组用原来的方法。两组都计入讲课、背诵、练习、订正时间。前者只用后者十分之一的时间。隔相同天数，限时做同一套双方都没见过的卷，统一评分，再换卷复测。</p><p>目前未测学生用时和得分。卷数和分项数只能帮助安排复习顺序，不能换算成分数、提速倍数或实际失误率。</p></div>`;
}
const field=(n,t,body)=>`<div class="modelField"><div><small>${n}</small>${t}</div><div>${body}</div></div>`;
const alsoExamples=m=>m.examples?`<section class="panel modelExamples"><h2>五种问法，同一个除法</h2><p>先找部分量，再找和它配对的分率。</p>${join(m.examples,([q,p,s])=>`<div><b>${q}</b><span>${p}</span><strong>${s}</strong></div>`)}</section>`:'';
function oneQuiz(m,mixed=false){
 return `<section class="panel modelQuiz"><div class="quizTop">${mixed?'混合自测':'换个情境试试'}<small>原创题</small></div>
 <h2>${math(m.quiz[0])}</h2>
 <details><summary>查看答案和思路</summary><p>${math(m.quiz[1])}</p>${mixed?modelAnchor(m):''}</details>
 ${mixed?`<div class="quizActions">${ctrl('newQuiz','','换一题 '+I('right',16),'primary')}<a href="#map">回到模型目录</a></div>`:'<a href="#test">试试不提示模型的混合自测 '+I('right',14)+'</a>'}</section>`;
}
let quizQueue=[];
function newQuiz(){
 if(!quizQueue.length){
  quizQueue=[...modelList];
  for(let i=quizQueue.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[quizQueue[i],quizQueue[j]]=[quizQueue[j],quizQueue[i]];
  }
 }
 $('#quizBox').innerHTML=oneQuiz(quizQueue.pop(),true);
}
function mixedTest(){
 clearMap();
 document.title='混合自测 · 开卷数学';
 $('#main').innerHTML=`<div class="modelsPage mixedTest"><a href="#map">${I('back',15)} 解题模型</a><h1>看完题，先写第一步</h1><p>说出你要用的关系，算完再核对。每个模型一道题，随机出题，不保存答题记录。</p><div id="quizBox"></div></div>`;
 newQuiz();
}
function modelDetail(m){
 clearMap();
 const prev=modelList[Number(m.no)-2],next=modelList[Number(m.no)];
 const hit=frequency(m),n=modelScope==='strict'?strict.length:regular.length;
 const related=modelRows.filter(r=>r.main!==m&&r.chain.includes(m));
 const sourceLine=r=>`<a href="${uidOf(r.q)}"><strong>${esc(nameOf(r.q.p))} · ${esc(r.a.n)}${r.q.p.complete?'':' · 补充'}</strong><span>${esc(r.a.row[1])}</span>${I('right',14)}</a>`;
 document.title=m.name+' · 解题模型';
 $('#main').innerHTML=`<div class="modelsPage modelSheet">
 <div class="sheetTools"><a href="#map">${I('back',15)} 全部模型</a><div><a href="#mind/models">${I('map',15)} 简图</a>${ctrl('printPlan','','打印卡片','smallBtn')}</div></div>
 <div class="modelGrid"><div>
 <article class="panel modelCard"><div class="modelTitle"><span>${m.no}</span><div><p>${m.group}　·　${m.ids.length} 种考法</p><h1>${esc(m.name)}</h1></div></div>
 ${field('1','怎么识别',esc(m.cue))}
 ${field('2',m.id.startsWith('word')?'用什么方法':'用什么公式',esc(m.formula).replaceAll('。','。<wbr>'))}
 ${field('3','怎么操作',`<ol>${join(m.steps,t=>`<li>${esc(t)}</li>`)}</ol>`)}
 ${field('4','怎么防错',esc(m.check))}</article>
 <div class="modelBranch"><a href="${pickPath(decisions.starters[m.id]).url}">${I('map',16)} 看判断树如何找到这张卡 ${I('right',14)}</a></div>
 ${alsoExamples(m)}
 <div class="flipCard">${prev?`<a href="${modelHref(prev)}">${I('back',14)} 上一个</a>`:'<span></span>'}<a href="#map">${m.no} / ${modelList.length}</a>${next?`<a href="${modelHref(next)}">下一个 ${I('right',14)}</a>`:'<span></span>'}</div>
 </div><aside>${oneQuiz(m)}
 ${m.cases.length?`<section class="panel modelRel"><h3>放进综合题</h3>${join(m.cases,c=>`<a href="#case/${c.id}">${esc(c.name)} ${I('right',14)}</a>`)}</section>`:''}
 <details class="panel modelFold"><summary>同一个方法的 ${m.ids.length} 种考法</summary>${join(m.ids,id=>`<div><a href="#card/${id}/${encodeURIComponent('大题')}">${esc(indexed.get(id).name)} ${I('right',12)}</a><p>${esc(m.members[id])}</p><a class="clueLink" href="${pickPath(id).url}">查看列式与验算 ${I('right',12)}</a></div>`)}</details>
 <details class="panel modelFold sourcesFold"><summary>原卷出处 · ${hit.n} / ${n} 卷</summary><p>按主要解法计卷。以下列出所有资料中的 ${m.refs.length} 个分项。</p>${join(m.refs,sourceLine)}
 ${related.length?`<p>另有 ${related.length} 个分项在中间步骤用到它</p>${join(related,sourceLine)}`:''}</details></aside></div></div>`;
}

// The same variant can be reached through several descriptions of a problem.
const decisions=window.BJ.decisions;
const pathsForCard=new Map();
for(const g of decisions.tree)for(const b of g.branches)for(const opt of b.results){
 if(!pathsForCard.has(opt.card))pathsForCard.set(opt.card,[]);
 pathsForCard.get(opt.card).push({g,b,opt,url:'#choose/'+g.id+'/'+b.id+'/'+opt.card});
}
const pickPath=cid=>(pathsForCard.get(cid)||[]).find(x=>!x.opt.demo)||pathsForCard.get(cid)?.[0];
const levelsOfWork=['无数值计算','轻','中','重'];
function reviewMethods(c){
 const rec=decisions.reviews[c.id];
 if(!rec)return '';
 const order=[...c.methods].sort((a,b)=>Number(b.key===rec.first)-Number(a.key===rec.first));
 return `<div class="compareWays"><div class="row"><b>这道例题先用哪种？</b>${ctrl('howCompared','','比较依据 '+I('help',14),'textOnly')}</div>
 <p class="choiceWhy"><strong>${esc(order[0].title)}</strong>　${esc(rec.why)}</p>
 <div class="wayLine wayHead"><span>点解法看步骤</span><span>步骤</span><span>计算量</span><span>检查项</span></div>
 ${join(order,(m,i)=>`<button class="wayLine" data-do="focusMethod" data-v="${m.key}"><span>${i===0?'<em>首选</em>':''}${esc(m.title)}</span><span>${m.steps.length} 步</span><span>${levelsOfWork[rec.load[m.key]]}</span><span>${m.risks.length} 项</span></button>`)}
 <div class="wayNote">按本例的数字估计。检查项是提醒，未测学生失误率。</div></div>`;
}
function comparisonNotes(){
 modal('怎样选首选解法',`<div class="read"><h3>先看题目要求</h3><p>先看题目有没有限定方法、精度或必须写出的理由。再比较哪条路容易列对式、计算方便、能直接验算。每道例题只标一个首选，换掉数字或问法后可以另选。</p>
 <h3>三个数各看什么</h3><p>步骤按卡片列出的讲解步骤计，一步可能含多个运算。计算量按完整示例估计，只做判断或读数可记为无数值计算。轻通常有一两次简单口算，中常见于三四次简单运算或较复杂的乘除，重常见于更多运算或多步换算。</p>
 <p>检查项来自逐个解法列出的易错处。它和计算量都属于教学判断。目前没有学生实测用时和失误率，也没有用这三个数相加打分。</p>
 <h3>例如只问预算够不够</h3><p>带50元买19.8元、12.6元和15.9元的三件商品。全部往高估，20＋13＋16＝49元。这样已经能确认够用。若要算找零，就要用准确价格。</p></div>`);
}
const treeColors=['#3855c5','#087765','#a95213','#7353b2','#207490','#a13d63'];
const decisionLink=(url,label,small='',n=null)=>`<a class="decisionLink" href="${url}" ${n!==null?'style="--tone:'+treeColors[n]+'"':''}>${n!==null?'<span class="taskIcon">'+I(['g0','g1','g4','g2','g3','book'][n],21)+'</span>':''}<div><b>${esc(label)}</b>${small?'<small>'+esc(small)+'</small>':''}</div>${I('right',16)}</a>`;
function choosePage(parts){
 clearMap();
 const [,gi,bi,ci]=parts;
 const g=decisions.tree.find(x=>x.id===gi), b=g?.branches.find(x=>x.id===bi);
 const v=b?.results.find(x=>x.card===ci),c=v?indexed.get(v.card):null;
 const depth=c?3:b?2:g?1:0;
 const root='#choose',a=g?root+'/'+g.id:root,z=b?a+'/'+b.id:a;
 const back=[root,root,a,z][depth];
 const crumbs=[[root,'从头选'],[a,g?.name],[z,b?.name]].slice(0,depth);
 const title=c?v.label:b?b.ask:g?'题里给了什么条件？':'这一步要解决什么？';
 const intro=['先读最后一句。遇到综合题，先选现在能求出来的量。','选和题意最接近的一项。','看清已知量和要求的量。'][depth];
 const items=b?b.results:g?g.branches:decisions.tree;
 const rows=join(items,(o,j)=>b?decisionLink(z+'/'+o.card,o.label):g?decisionLink(a+'/'+o.id,o.name):decisionLink(a+'/'+o.id,o.name,o.cue,j));
 document.title=title+' · 解题判断树';
 $('#main').innerHTML=`<div class="modelsPage chooseWrap">
 <div class="decisionBar"><a href="${depth?back:'#map'}">${I('back',16)} ${depth?'上一步':'模型目录'}</a><div><a href="#mind/choose">判断简图</a><a href="#chains">练习连续判断</a></div></div>
 <div class="choiceGrid"><section class="panel decisionPanel">
 <div class="findSteps"><b>解题判断树</b>${join(['看目标','找条件','定列式'],(t,j)=>`<span class="${depth===j?'now':depth>j?'passed':''}">${depth>j?'✓':j+1} ${t}</span>`)}</div>
 ${depth?`<div class="choiceCrumbs">${join(crumbs,([url,label])=>`<a href="${url}">${esc(label)}</a>${I('right',12)}`)}</div>`:''}
 <h1>${esc(title)}</h1>
 ${v?decisionAnswer(v,c):`<p class="choiceLead">${intro}</p><div class="decisionList ${depth?'compactList':''}">${rows}</div>
 <div class="optionFoot">${depth?`<a href="#choose">重新判断</a>`:'选错可以退回上一步。'}<a href="#outline">看 23 条复习提纲 ${I('right',13)}</a></div>`}
 </section><aside>${v?decisionExample(v,c):treeAside(b,g)}</aside></div></div>`;
}
function decisionAnswer(opt,c){
 const m=modelFor.get(c.id),review=decisions.reviews[c.id],preferred=c.methods.find(x=>x.key===review.first);
 return `<div class="decisionAnswer">
 <div class="lineFirst"><b>第一步这样写</b><strong>${esc(opt.line)}</strong></div>
 <div class="guard"><b>防错</b>${esc(opt.watch||m.check)}</div>
 <div class="answerMeta">${modelAnchor(m)}<a href="#card/${c.id}/${encodeURIComponent('大题')}">比较 ${c.methods.length} 种解法 ${I('right',14)}</a></div>
 <details class="resultSteps"><summary>${opt.demo?'换一道同类例题':'例题首选'} · ${esc(preferred.title)}</summary>
 <p>${math(c.q)}</p><ol>${join(preferred.steps,x=>'<li>'+math(x)+'</li>')}</ol><p>${esc(review.why)}</p><div class="guard"><b>验算</b>${math(c.check)}</div></details>
 <div class="optionFoot"><span>还缺一个量？拿着这一步的结果继续选。</span><a href="#choose">再选一步 ${I('right',14)}</a></div></div>`;
}
function decisionExample(v,c){
 const d=v.demo||[c.q,c.a,c.check];
 return `<section class="panel decisionAside"><div class="decisionTag">${v.demo?'把 72 元放在不同位置':'换个情境试一试'}</div><h2>${math(d[0])}</h2>
 <details class="answerFold"><summary>核对答案与验算</summary><p>${math(d[1])}</p><p>${math(d[2])}</p></details>
 ${v.demo?'<a href="#choose/rate/shop">换一种问法</a>':'<a href="#test">试试混合自测</a>'}</section>
 <section class="panel moreExamples"><h3>对应的题目</h3>${join(modelRows.filter(r=>r.a.row[2]===c.id&&r.main===modelFor.get(c.id)).slice(0,3),r=>`<a href="${uidOf(r.q)}">${esc(nameOf(r.q.p))} · ${esc(r.a.n)}<small>${esc(r.a.row[1])}</small></a>`)||modelAnchor(modelFor.get(c.id))}</section>`;
}
function treeAside(b,g){
 const shop=!g||g.id==='rate'&&(!b||b.id==='shop');
 const hint=shop?'同样打八折，72元在哪一段？':'先找能算的那一步';
 return `<section class="panel decisionAside"><div class="decisionTag">试着判断</div><h2>${hint}</h2>
 ${shop?`<p>原价、实付和省下的钱，都可能写成72元。换一个词，列式也会变。</p>
 <div class="fractionTape"><div>实付 80%</div><div>省 20%</div></div>
 ${b?'<p>从上面四项中选一种，看第一步。</p>':`<a href="#choose/rate/shop">看四种问法 ${I('right',14)}</a>`}`:`<p>一题里有好几个条件时，先圈出要找的量。如果它还缺一个条件，就先求这个条件。</p>
 <a href="#chains/1">看一题怎样分三步 ${I('right',14)}</a>`}</section>
 <section class="panel moreExamples"><h3>这两种怎么分？</h3>
 <a href="#choose/rate/shift">问多百分之几，还是增加后的量？</a>
 <a href="#choose/space/alter">求水位变化，还是浸入体积？</a>
 <a href="#choose/number/integers/pack">有余数，要不要多加一份？</a>
 </section>`;
}
function chainMenu(){
 clearMap();
 document.title='连续判断 · 开卷数学';
 $('#main').innerHTML=`<div class="modelsPage chooseWrap">
 <div class="decisionBar"><a href="#choose">${I('back',16)} 解题判断树</a><a href="#samples">这些题怎么选的？</a></div>
 <section class="panel decisionPanel"><div class="decisionTag">综合题 · 连续判断</div><h1>先求什么，接着怎么算？</h1>
 <p class="choiceLead">11 道原创短题，取材于 2026 年整卷中在前三年整卷里未见的模型组合。选出每一步，答错可重选。</p>
 <div class="decisionList chainMenu">${join(decisions.practice,(q,i)=>decisionLink('#chains/'+(i+1),String(i+1).padStart(2,'0')+'　'+q.title,q.steps.length+' 步 · '+nameOf(rowModels.get(q.source).q.p)))}</div></section></div>`;
}
let exercise=null;
function startChain(index){
 if(!Number.isInteger(index)||index<1||index>decisions.practice.length){chainMenu();return}
 clearMap();
 const q=decisions.practice[index-1],r=rowModels.get(q.source);
 exercise={index,q,r,done:0,order:[]};
 document.title=q.title+' · 连续判断';
 $('#main').innerHTML=`<div class="modelsPage chooseWrap">
 <div class="decisionBar"><a href="#chains">${I('back',16)} 全部组合训练</a><div>${ctrl('retryChain','','重做此题','textOnly')}<a href="#choose">判断树</a></div></div>
 <div class="choiceGrid"><section class="panel decisionPanel">
 <div class="decisionTag">原创训练　${index} / ${decisions.practice.length}</div><h1>${esc(q.title)}</h1><p class="exerciseQ">${math(q.q)}</p>
 <div id="exerciseMain"></div></section>
 <aside><section class="panel decisionAside"><div class="decisionTag">已求出的量</div><div id="carryOver"></div></section>
 <section class="panel moreExamples"><h3>怎么练</h3><p>先在纸上写一步，再选最接近的做法。每次只看下一步还缺什么。答完后对照原卷。</p></section></aside></div></div>`;
 drawExercise();
}
function drawExercise(){
 const {q,r,index,done}=exercise,step=q.steps[done];
 const past=q.steps.slice(0,done);
 const remember=join(past,(s,i)=>`<div class="remember"><b>${modelAnchor(r.chain[i])}</b><p>${math(s.work)}</p></div>`);
 $('#carryOver').innerHTML=remember||'<p>选好第一步，算出的结果会留在这里。</p>';
 if(!step){
  const next=index%decisions.practice.length+1;
  $('#exerciseMain').innerHTML=`<div class="finished"><div class="decisionTag">本题完成 · 参考顺序</div>${modelLinks(r.chain)}<h2>${math(past[past.length-1].work)}</h2><p>${esc(q.check)}</p></div>
  <div class="chainNav"><a class="primary" href="#chains/${next}">${next===1?'回到第 1 题':'下一题'} ${I('right',15)}</a><a href="${uidOf(r.q)}">对照 ${esc(r.q.title)} ${I('right',14)}</a></div>`;
  return;
 }
 const order=[0,1,2];
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];
 }
 exercise.order=order;
 $('#exerciseMain').innerHTML=`<div class="exerciseStep">
 ${done?`<p class="lastCalc">上一步　${math(past[done-1].work)}</p>`:''}
 <small>第 ${done+1} 步 / 共 ${q.steps.length} 步</small><h2>${esc(step.ask)}</h2>
 <div class="exerciseChoices">${join(order,(j,i)=>ctrl('chooseStep',i,'<span>'+'ABC'[i]+'</span>'+math(step.choices[j][0]),'exerciseOpt'))}</div>
 <div class="exerciseNote" role="status"></div></div>`;
}
function tryStep(index,btn){
 if(!exercise||btn.disabled||exercise.answered)return;
 const current=exercise.q.steps[exercise.done],pos=exercise.order[index],ok=pos===0;
 const note=$('.exerciseNote');
 if(!current||!note)return;
 if(ok){
  exercise.answered=true;
  for(const b of document.querySelectorAll('.exerciseOpt'))b.disabled=true;
  btn.classList.add('optGood');
 }else{
  btn.classList.add('optWrong');btn.disabled=true;
 }
 note.className='exerciseNote '+(ok?'goodNote':'badNote');
 note.innerHTML=`<b>${ok?'这一步可以这样做':'再看一下条件'}</b><p>${esc(current.choices[pos][1])}</p>
 ${ok?`<div>${math(current.work)}</div>${ctrl('nextPart','',(exercise.done+1===exercise.q.steps.length?'核对全题':'接着判断')+' '+I('right',14),'primary')}`:''}`;
 if(ok)$('#carryOver').innerHTML=join(exercise.q.steps.slice(0,exercise.done+1),(s,i)=>`<div class="remember"><b>${modelAnchor(exercise.r.chain[i])}</b><p>${math(s.work)}</p></div>`);
 note.scrollIntoView({block:'nearest'});
}
function advancePart(){
 if(!exercise?.answered)return;
 exercise.done++;exercise.answered=false;drawExercise();
 $('#exerciseMain').scrollIntoView({block:'nearest'});
}

// All comparisons below are descriptive. The labels themselves use the full corpus.
const pathKey=r=>r.chain.map(m=>m.id).join('/');
const completeRows=modelRows.filter(r=>r.q.p.complete);
function rollForward(y){
 const before=completeRows.filter(r=>r.q.p.year<y);
 const now=completeRows.filter(r=>r.q.p.year===y);
 const count=fn=>{
  const known=new Set(before.map(fn));return now.filter(r=>known.has(fn(r))).length;
 };
 const seen=new Set(before.map(pathKey)),combo=now.filter(r=>r.chain.length>1);
 return {year:y,prev:uniq(before.map(r=>r.q.p)).length,n:uniq(now.map(r=>r.q.p)).length,total:now.length,
  detail:count(r=>r.a.row[2]),main:count(r=>r.main.id),seq:count(pathKey),combo:combo.length,extra:combo.filter(r=>!seen.has(pathKey(r)))};
}
function sampleReview(){
 clearMap();
 document.title='试卷够用吗 · 开卷数学';
 const recent=rollForward(2026),history=[rollForward(2025),recent];
 const groupStat=pp=>{
  const rows=completeRows.filter(r=>pp.includes(r.q.p));
  return [pp.length,uniq(pp.map(p=>p.district)).length,rows.length,uniq(rows.map(r=>r.main)).length];
 };
 const rare=modelList.map(m=>({m,ps:uniq(m.refs.filter(r=>r.q.p.complete).map(r=>r.q.p))})).filter(x=>x.ps.length===1||x.ps.length===2).sort((x,y)=>x.ps.length-y.ps.length);
 const variants=uniq(completeRows.map(r=>r.a.row[2]));
 const rareCount=variants.filter(id=>uniq(completeRows.filter(r=>r.a.row[2]===id).map(r=>r.q.p.id)).length===1).length;
 const excluded=regions.filter(x=>x!=='燕山'&&!regular.some(p=>p.district===x));
 const common=fn=>completeRows.filter(r=>completeRows.some(t=>t.q.p!==r.q.p&&fn(r)===fn(t))).length;
 const shareRow=(x,n)=>`<b>${x} / ${n}</b><small>${(x/n*100).toFixed(1)}%</small>`;
 const row=(cells,header=false)=>`<tr>${join(cells,t=>header?'<th>'+t+'</th>':'<td>'+t+'</td>')}</tr>`;
 $('#main').innerHTML=`<div class="modelsPage samplesPage">
 <div class="decisionBar"><a href="#map">${I('back',16)} 解题模型</a><div><a href="#papers">试卷索引</a>${ctrl('coverage','','区县覆盖','textOnly')}</div></div>
 <div class="sampleHero"><div class="decisionTag">北京六下数学 · 2023 至 2026 年</div>
 <h1>现有试卷够用吗？</h1>
 <p>可以先拿来教常见解法。要判断新卷表现，还缺没有参与归类的整卷和学生实测。</p></div>
 <div class="choiceGrid"><div>
 <section class="panel samplePanel"><h2>换一年，哪些方法重复出现？</h2>
 <p>把每年的大题分项和此前年份对照，只计整卷。每格显示在往年出现过的分项数。</p>
 <table>${row(['对照年份','具体考法','主要模型','完整顺序'],true)}
 ${join(history,x=>row([x.year+' 年<small>前 '+x.prev+' 卷 → '+x.n+' 卷</small>',shareRow(x.detail,x.total),shareRow(x.main,x.total),shareRow(x.seq,x.total)]))}</table>
 <div class="sampleHint">${recent.year} 年 ${recent.combo} 个明确连用多个模型的分项中，<b>${recent.extra.length} 个的组合在往年整卷里没出现过。</b>先找能算的量，再看它能帮你求什么。</div>
 <a href="#chains" class="primary">练习这 ${recent.extra.length} 种组合 ${I('right',14)}</a>
 <details><summary>查看原卷小问和对应练习</summary>${join(recent.extra,r=>{
  const i=decisions.practice.findIndex(q=>rowModels.get(q.source)===r);
  return `<div class="seqLink"><a href="${uidOf(r.q)}">${esc(nameOf(r.q.p))} · ${esc(r.a.n)}</a><span>${r.chain.map(m=>m.no).join(' → ')}</span><a href="#chains/${i+1}">练第 ${i+1} 题</a></div>`;
 })}</details>
 <p class="dataCaveat">主要模型按最后一步计。完整顺序指同一分项内标出的模型及先后，单模型也算。所有标签都在看过整批题后整理，重现率不能代表学生做对的概率。</p></section>
 <section class="panel samplePanel"><h2>换一份卷子，结论会变吗？</h2><p>每次抽出一份整卷，逐项检查其余 ${regular.length-1} 份整卷是否出现过同样的标签。每份轮流抽一次。</p>
 <table>${row(['范围','具体考法','主要模型','完整顺序'],true)}${row(['逐卷对照',...[(r=>r.a.row[2]),(r=>r.main.id),pathKey].map(fn=>shareRow(common(fn),completeRows.length))])}</table>
 <p>这些数字按分项统计。不同题的分值不同，不能折算卷面得分。</p></section>
 </div><aside>
 <section class="panel samplePanel"><h2>哪些试卷计入了统计？</h2>
 <table>${row(['范围','卷','区','分项','模型'],true)}${row(['毕业期末',...groupStat(strict)])}${row(['全部整卷',...groupStat(regular)])}</table>
 <p>主卷包含在全部整卷中。另有 ${P.length-regular.length} 份节选或拓展材料只供查题。本表只统计大题。</p>
 <p>缺整卷的区有${esc(excluded.join('、'))}。2026 年的毕业期末主卷只有${strict.filter(p=>p.year===2026).map(p=>esc(p.district)).join('、')}。新拿到的主卷，先保留现有判断树做一次盲测，再补充新方法。</p></section>
 <section class="panel samplePanel"><h2>哪些模型还需要多看几份卷？</h2><p>整卷中的 ${variants.length} 种具体考法里，有 ${rareCount} 种只出现在一份卷子里。归并后，仍有 ${rare.length} 个主要模型只见于一两份整卷。</p>
 ${join(rare,({m,ps})=>`<div class="rareRow">${modelAnchor(m)}<small>${join(ps,p=>`<a href="#papers/${p.id}">${esc(nameOf(p))}</a>`)}</small></div>`)}
 </section></aside></div></div>`;
}
function jumpMethod(id){
 const target=[...document.querySelectorAll('.method')].find(x=>x.dataset.method===id);
 if(!target)return;
 document.querySelectorAll('.method').forEach(x=>x.classList.toggle('methodFocus',x===target));
 target.scrollIntoView({block:'center'});target.focus({preventScroll:true});
}


// A shorter first pass. The original cards keep the conditions and checks.
function reviewOutline(){
 clearMap();
 const families=decisions.families,covered=families.flatMap(f=>Object.keys(f.links));
 const rest=modelList.filter(m=>!covered.includes(m.id)),mainRows=completeRows.filter(r=>strict.includes(r.q.p)),n=mainRows.filter(r=>covered.includes(r.main.id)).length;
 document.title='复习提纲 · 开卷数学';
 $('#main').innerHTML=`<div class="modelsPage chooseWrap outlinePage">
 <div class="decisionBar"><a href="#map">${I('back',16)} 全部模型</a><div><a href="#choose">解题判断树</a>${ctrl('printPlan','','打印提纲','smallBtn')}</div></div>
 <div class="sampleHero"><div class="decisionTag">第一遍复习 · ${families.length+rest.length} 条提纲</div>
 <h1>先记 ${families.length} 个共同关系</h1><p>${covered.length} 张卡能共用这些关系。${strict.length} 份毕业期末主卷的 ${mainRows.length} 个大题分项中，${n} 个主要用到这些卡。还要看清每题的适用条件。</p></div>
 <div class="outlineGrid">${join(families,(f,j)=>`<section class="panel samplePanel"><div class="decisionTag">关系 ${j+1} · ${Object.keys(f.links).length} 张卡</div>
 <h2>${esc(f.name)}</h2><p>${esc(f.rule)}</p><div class="sampleHint">${esc(f.example)}</div>
 ${join(Object.entries(f.links),([id,t])=>`<a class="outlineLine" href="#models/${id}"><b>${modelIndex.get(id).no}</b>${esc(t)}${I('right',14)}</a>`)}
 <p class="outlineStop">${esc(f.stop)}</p></section>`)}</div>
 <section class="panel samplePanel restList"><h2>另外 ${rest.length} 条，按问题单独记</h2>
 <p>这些题还要分清顺序、取整、找规律或判断证据。点开卡片看具体条件。</p><div>${join(rest,m=>`<a class="outlineLine" href="${modelHref(m)}"><b>${m.no}</b>${esc(m.name)}${I('right',14)}</a>`)}</div></section></div>`;
}

function score(){
 const pool=sample();
 for(const c of C){
  c.hits=c.sources.map(({p,rows})=>({p,rows:rows.filter(r=>form==='全部'||r[3]===form)})).filter(x=>x.rows.length);
  c.n=c.hits.filter(x=>pool.includes(x.p)).length;
  c.lv=c.n/pool.length>=.5?4:c.n/pool.length>=.25?3:c.n?2:c.hits.length?1:0;
 }
}
function top(){
 $('#about').innerHTML=I('help',17)+'<span>数据说明</span>';$('#about').setAttribute('aria-label','数据说明');
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+mode));
 document.body.dataset.mode=mode;
}
function criteria(){return `<select aria-label="考频范围" id="scope">${option('all','全部整卷 · '+regular.length+' 套',scope)}${option('strict','仅毕业期末 · '+strict.length+' 套',scope)}</select>`}
function renderMap(){
 $('#main').innerHTML=`<section class="intro"><div><h1>北京小学数学<span>题型地图</span></h1><p>2023–2026 · 六年级毕业复习 <i class="bullet"></i><br class="mobileOnly"> ${keyCount} 个知识点 <i></i> ${C.length} 种考法 <i></i> <span class="nowrap">${methods} 条解法</span></p></div>
 <div class="search">${I('search',21)}<input id="search" type="search" autocomplete="off" placeholder="搜全库，如「分段收费」「圆柱」" aria-label="全库搜索" value="${esc(s)}"><kbd>/</kbd></div></section>
 <div id="examNav"></div>
 <section class="workspace"><aside id="tree" class="panel"></aside>
 <section class="panel results"><div id="filters"></div><div id="list"></div></section>
 <article id="detail" class="panel"></article></section>`;
 draw();
}
const valid=c=>form==='全部'||c.forms.includes(form);
function tree(){
 const rows=C.filter(valid),big=form==='大题';
 $('#examNav').innerHTML=sectionNames.map(f=>ctrl('form',f,sheetTitle(f)+(f==='大题'?'<span>重点</span>':''),form===f?'chosen':'')).join('');
 const branches=big?kinds:G;
 const selected=big?sub:G[g];
 $('#tree').innerHTML=`<div class="treeTitle"><h2>${big?'大题分类':'按知识找题'}</h2>${ctrl('guide','',I('help',16),'tool','数据说明')}</div>
 ${big?'<a class="toBasics" href="#map">← 回到解题模型</a>':''}<div class="branches">${ctrl('root','',I('map')+(big?'全部大题':'全部知识')+'<small>'+rows.length+'</small>',!selected?'root current':'root')}
 ${branches.map((name,i)=>{
 let on=selected===name,part=rows.filter(c=>big?c.major===name:c.g===i);
 if(!big&&!part.length)return '';
 return `<div class="branch tone${i%5}">${ctrl('group',i,`<b>${big?String(i+1).padStart(2,'0'):I('g'+i)}</b>${name}<small>${part.length}</small>${I(on?'down':'right',14)}`,'group '+(on?'current':''))}
 ${on&&big?'<div class="focusWays"><a href="#mind/exam/'+i+'">看这一类的导图 '+I('right',13)+'</a><p>'+esc(ways[name])+'</p></div>':on&&!big?`<div class="topics">${join(uniq(part.map(c=>c.topic)),t=>{
 const children=part.filter(c=>c.topic===t);
 return `<div class="twig">${ctrl('topic',t,esc(t)+'<small>'+children.length+'</small>',topic===t?'current':'')}${topic===t?'<div class="leaves">'+join(uniq(children.map(c=>c.key)),k=>ctrl('key',k,esc(k),key===k?'current':''))+'</div>':''}</div>`;
 })}</div>`:''}</div>`
 }).join('')}</div>
 <div class="treeFoot"><a href="${big?sub?'#mind/exam/'+kinds.indexOf(sub):'#mind/exam':'#mind'}">${I('map',17)} ${big?'查看题型导图':'打开思维导图'} ${I('right',14)}</a>${criteria()}<p>每卷同一考法只计一次。</p></div>`;
}
function filtered(){
 const words=s.trim().split(/\s+/).map(normalize),match=c=>words.every(w=>c.search.includes(w));
 const rows=C.filter(c=>valid(c)&&(!sub||c.major===sub)&&(g<0||c.g===g)&&(!topic||c.topic===topic)&&(!key||c.key===key)&&(level<0||c.lv===level)&&match(c));
 rows.sort((a,b)=>sort==='tree'?0:b.n-a.n||b.hits.length-a.hits.length);
 const featured=(form==='大题'||(s&&form==='全部'))&&level<0&&g<0&&!key?cases.filter(x=>(!sub||x.kind===sub)&&match(x)):[];
 return sort==='case'?[...featured,...rows]:[...rows,...featured];
}
function draw(keep=false){
 score();visible=filtered();
 if(!visible.includes(cur))cur=visible[0];
 tree();const total=sample().length,big=form==='大题',hasCases=big||s;
 const examples=visible.filter(mark).length;
 const best=C.filter(c=>valid(c)&&(!sub||c.major===sub)&&(g<0||c.g===g)&&(!topic||c.topic===topic)&&(!key||c.key===key)).reduce((a,c)=>Math.max(a,c.n),0);
 $('#filters').innerHTML=`<div class="row"><h2>${s?'搜索结果':key||sub||topic||G[g]||sheetTitle(form)}<em>${visible.length-examples} 种</em></h2>
 <select id="sort" aria-label="考法排序">${hasCases?option('case','综合题优先',sort):''}${option('count','考频优先',sort)}${option('tree','知识顺序',sort)}</select></div>
 <div class="chips">${join([[-1,'全部'],[4,'高频'],[3,'中频'],[2,'低频'],[1,'补充'],[0,'待补']],([v,l])=>ctrl('lv',v,l,v===level?'chosen':''))}</div>
 <div class="fine">${form==='判断'?'仅 1 份节选见独立判断题':(examples?examples+' 道综合题 · ':'')+(visible.length-examples)+' 种考法'} ${ctrl('guide','','统计说明 '+I('help',13))}</div>`;
 const old=$('#list').scrollTop;
 $('#list').innerHTML=visible.length?join(visible,c=>`<button class="result ${cur===c?'active':''}" data-do="pick" data-v="${c.id}">${mark(c)?`<div class="row"><span class="badge f1">原创综合题</span><small>${c.steps.length} 问 · 两种思路</small></div><strong>${esc(c.strategy.title)}</strong><p>${c.kind} · ${c.keys.length} 个相关考法</p>`:`<div class="row"><span>${rank(c)} ${c.n} / ${total} 卷</span><small>${c.methods.length} 种解法</small></div><strong>${esc(c.name)}</strong><p>${big?esc(c.major):esc(c.topic)} · ${esc(c.key)}</p>`}</button>`):`<div class="empty">${level===4&&best/total<.5?'本类最高为 '+best+' / '+total+' 卷，未达到 50%。':level===3&&best/total<.25?'本类最高为 '+best+' / '+total+' 卷，未达到 25%。':'当前条件下没有找到考法。'}<br>${level!==-1?ctrl('lv','-1','看全部频次','smallBtn')+'　':''}${ctrl('root','','清除筛选','primary')}</div>`;
 $('#list').scrollTop=keep?old:0;
 detail();
}
function rel(c){return `<a href="#card/${c.id}/${encodeURIComponent(c.forms.includes(form)?form:'全部')}" class="rel">${esc(c.name)}${I('right',14)}</a>`}
function detailHead(path){
 return `<div class="detailTop"><div class="bread">${ctrl('back','',I('back',20),'mback','返回列表')}${path}</div><div class="tools">${ctrl('print','',I('print',19),'tool','打印本页')}</div></div>
 <div class="detailBody">${from?ctrl('sourceBack','',I('back',15)+' 返回'+(from.startsWith('#mind')?'思维导图':from.startsWith('#papers')?'试卷索引':from.startsWith('#models')?'解题模型':from.startsWith('#choose')?'判断树':'大题拆解'),'linkBack'):''}`;
}
const toggle=()=>ctrl('hide','',I('eye',16)+(hide?' 查看解法':' 先自己做'));
const reveal=()=>ctrl('hide','','查看解法与验算','primary reveal');
const tableOf=rows=>`<div class="tableWrap"><table class="caseTable">${join(rows,(r,i)=>'<tr>'+join(r,t=>i?'<td>'+math(t)+'</td>':'<th>'+math(t)+'</th>')+'</tr>')}</table></div>`;
function refs(rows){
 return `<section id="refs"><h3>试卷出处 <em>${rows.length}</em></h3>${rows.length?join(rows,({p,rows})=>`<div class="source"><div class="row"><a href="#papers/${p.id}">${nameOf(p)} · ${origin(p)} ${I('right',14)}</a>${ext(p.url,'看原卷')}</div>${join(rows,([no,desc,id,f])=>`<p><a href="#papers/${p.id}/${encodeURIComponent(no)}"><b>${esc(no)}</b> · ${sheetTitle(f)}</a>　${esc(desc)}</p>`)}</div>`):'<p>基础补充题，所选范围中暂无对应记录。</p>'}</section>`
}
function caseView(c){
 const rows=P.map(p=>({p,rows:p.items.filter(r=>c.keys.includes(r[2])&&r[3]==='大题')})).filter(x=>x.rows.length);
 return `${detailHead(ctrl('form','大题','大题')+I('right',14)+ctrl('group',kinds.indexOf(c.kind),c.kind))}<div class="heading"><h2>${esc(c.strategy.title)}</h2><span class="badge f1">综合题</span></div>
 <div class="keyline">${ctrl('refs','','相关大题出处 · '+rows.length+' 份资料 '+I('down',14))}</div>
 ${exerciseStrategy(c)}${modelEntry(window.BJ.caseModels[c.id])}
 <section class="example"><div class="row"><b>原创例题 · ${c.steps.length} 问</b>${toggle()}</div>
 <h3 class="storyName">${esc(c.name)}</h3><div class="problem">${math(c.problem).replace(/([①②③④])/g,'<br>$1')}</div>${c.table?tableOf(c.table):''}</section>
 <div class="solves ${hide?'hidden':''}"><div class="row subhead"><h3>逐问解答</h3><small>${c.kind}</small></div>
 <div class="answerSteps">${join(c.steps,(t,i)=>`<div><b>${i+1}</b><span>${math(t.replace(/^[①②③④]\s*/,''))}</span></div>`)}</div>
 <h3 class="spacer">换一种思路</h3><p class="idea">${math(c.other)}</p><div class="danger"><b>易错点</b> ${math(c.pit)}</div>
 <div class="check"><div><b>验算</b><span>${math(c.verify)}</span></div></div></div>${hide?reveal():''}
 <section class="near"><h3>拆开看每一步</h3>${join(c.keys,id=>rel(indexed.get(id)))}</section>
 <p class="fine spacer">下方原卷考过其中的步骤。综合例题为重新设计，单独展示。</p>${refs(rows)}</div>`;
}
function detail(){
 const box=$('#detail'),c=cur;
 if(!box)return;
 if(!c){box.innerHTML='<div class="empty">选中考法后，这里会显示例题、解法和易错点。</div>';return}
 if(mark(c)){box.innerHTML=caseView(c);return}
 let path=[G[c.g],c.topic,c.key],f=detailForm||form,show=c.sources.filter(x=>x.rows.some(r=>f==='全部'||f===r[3]));
 const otherForms=c.forms.filter(x=>x!==f);
 const siblings=C.filter(x=>x!==c&&x.key===c.key),related=cases.filter(x=>x.keys.includes(c.id));
 let specific=null;
 if(f==='大题'){
  const [,cid,,pid,no]=location.hash.slice(1).split('/');
  if(cid===c.id&&pid&&no){
   try{const r=rowModels.get(pid+'/'+decodeURIComponent(no));if(r?.a.row[2]===cid)specific=r}catch{}
  }
 }
 const exact=show.map(({p,rows})=>({p,rows:rows.filter(r=>f==='全部'||f===r[3])})),hit=specific?.a.row||exact[0]?.rows[0];
 const choice=f==='选择'?exams[c.id]:null,v=f==='判断'?verdicts[c.id]:null;
 box.innerHTML=`${detailHead(path.map((x,i)=>ctrl('trail',i,esc(x))).join(I('right',12)))}
 <div class="heading"><h2>${esc(c.name)}</h2>${rank(c)}</div>
 ${f==='大题'&&pathsForCard.has(c.id)&&!specific?`<a class="clueLink" href="${pickPath(c.id).url}">按条件找第一步 ${I('right',14)}</a>`:''}
 ${specific?`<div class="stepModels"><b>${esc(nameOf(specific.q.p))} · ${esc(specific.a.n)}</b>${modelLinks(specific.chain)}<div>${esc(specific.tip)}</div></div>`:f==='大题'||f==='全部'?modelEntry([c.id]):''}
 <div class="keyline">${ctrl('refs','',sheetTitle(f)+' · '+c.n+' / '+sample().length+' 套整卷 · '+show.length+' 份资料 '+I('down',14))}</div>
 ${f!=='全部'?`<div class="examcue"><b>${sheetTitle(f)}怎么考</b>${hit?esc(hit[1]):''}<div>${specific?'下方为同类考法的原创例题。实际小问的做法见上方。':esc(f==='大题'?ways[c.major]:formTips[f])}</div></div>`:''}
 ${f==='大题'&&hit?'<div class="caseSource">'+planLink((specific?.q||byStep.get(exact[0].p.id+'/'+hit[0])).uid,'看这组原卷小问怎么接')+'</div>':''}
 <div class="rule"><b>怎么认</b><span>${math(c.cue)}</span></div>
 <details class="note"><summary>知识点　${esc(c.key)}</summary>${math(c.note)}</details>
 ${otherForms.length?'<div class="swap">还考过 '+join(otherForms,t=>ctrl('switchForm',t,sheetTitle(t)))+'</div>':''}
 <section class="example"><div class="row"><b>${choice?'选一选':v?'判断并解释':f==='填空'?'填一填':'同型例题'}</b>${toggle()}</div>
 <div class="problem">${math(v?v[0]:choice?.q||c.q)}${f==='填空'?'　（　　　　）':''}</div>
 ${choice||v?'<div class="answers">'+join(choice?choice.options:['正确','错误'],(a,i)=>{const ch=String.fromCharCode(65+i);return ctrl('answer',ch,'<b>'+ch+'</b><span>'+math(a)+'</span>')})+'</div><div class="verdict" role="status"></div>':''}
 ${hide||v?'':bar(c)+window.exampleFigure(c.id)}</section>
 <div class="solves ${hide?'hidden':''}">${v?'<div class="check"><div><b>判断</b><span>'+math(v[1])+'</span></div></div><p class="spacer">相关例题　'+math(c.q)+'</p>':''}
 ${reviewMethods(c)}
 <div class="row subhead"><h3>${c.methods.length} 种解法</h3>${ctrl('guide','','按检查项由少到多 '+I('help',14))}</div>
 <div class="methods">${join(c.methods,(m,i)=>method(c,m,i))}</div>
 <div class="check"><div><b>答案</b><span>${choice?choice.correct+'　':''}${math(c.a)}</span></div><div><b>验算</b><span>${math(c.check)}</span></div></div>
 </div>${hide?reveal():''}
 ${related.length?'<section class="near"><h3>放进综合大题怎么考？</h3>'+join(related,x=>`<a class="rel" href="#case/${x.id}">${esc(x.strategy.title)}${I('right',14)}</a>`)+'</section>':''}
 ${siblings.length?`<section class="near"><h3>同一知识点，还会怎么问？</h3>${join(siblings,rel)}</section>`:''}
 ${refs(exact)}</div>`;
}

function papersPage(){
 const params=[['area','全部区域',regions.filter(x=>districts.includes(x)),area],['yr','全部年份',years,yr],['paperForm','全部题型',sectionNames.slice(0,-1),paperForm]];
 $('#main').innerHTML=`<section class="intro"><div><h1>试卷索引　${ctrl('coverage','','查看区县覆盖','smallBtn')} <a href="#samples" class="smallBtn">逐年对照</a></h1><p>2023–2026 · 北京 14 区与燕山 · ${regular.length} 份整卷 · ${P.filter(p=>!p.complete&&!p.extra).length} 份节选 · 1 份校卷 · ${entries} 条记录</p></div>
 <div class="search">${I('search',21)}<input type="search" id="paperQuery" aria-label="搜索试卷" placeholder="搜区名、学校、题号或题干线索" value="${esc(pq)}"></div></section>
 <section class="paperGrid"><div class="panel paperMenu"><div class="pickers">${join(params,([id,label,opts,v])=>`<select aria-label="${label}" id="${id}">${option('',label,v)}${join(opts,x=>option(x,sheetTitle(x),v))}</select>`)}
 <select id="priority" aria-label="试卷优先级">${join(priority,(x,i)=>option(i||'',x,priorityFilter))}</select>${ctrl('clearPaper','','重置','resetPaper')}</div>
 <div id="paperList"></div></div><article class="panel" id="paperView"></article></section>`;
 showPapers();
}
function showPapers(){
 const match=p=>(!area||area===p.district)&&(!yr||yr===String(p.year))&&(!priorityFilter||Number(priorityFilter)===p.priority);
 const pass=x=>normalize(x).includes(normalize(pq)), hits=p=>p.items.filter(r=>(!paperForm||paperForm===r[3])&&(pass(p.title+p.school+p.district+p.year)||pass(r[0]+r[1]+r[3]+indexed.get(r[2]).name)));
 const list=P.filter(p=>match(p)&&hits(p).length);
 if(!list.includes(paper(focusPaper)))focusPaper=list[0]?.id;
 $('#paperList').innerHTML=join(list,(p,i)=>`${list[i-1]?.priority!==p.priority?'<div class="tierTitle">'+priority[p.priority]+' · '+list.filter(v=>v.priority===p.priority).length+'</div>':''}
 <a href="#papers/${p.id}" class="paperRow ${p.id===focusPaper?'active':''}"><div class="row"><span>${nameOf(p)}</span><small>${origin(p)}</small></div><b>${esc(p.title)}</b><p>${hits(p).length} 条记录 · ${uniq(hits(p).map(r=>r[2])).length} 种考法</p></a>`)||'<div class="empty">没有匹配的试卷。'+ctrl('clearPaper','','清除筛选','smallBtn')+'</div>';
 let p=paper(focusPaper);
 $('#paperView').innerHTML=p?`<div class="paperHead">${ctrl('backPapers','',I('back')+' 试卷列表','mback')}<div class="row"><span class="badge f2">${priority[p.priority]}</span>${ext(p.url,'打开原始来源')}</div>
 <h2>${esc(p.title)}</h2><p>${esc(p.coverage)}</p><p>${sample().includes(p)?'本卷计入当前考频。':'本资料不计入当前考频。'} 题号下方是考法摘要，点开可看同类例题。</p>
 ${p.additional?.length?'<div class="altLinks">'+join(p.additional,(l,i)=>ext(l,'其他来源 '+(i+1)))+'</div>':''}
 <div class="paperTabs">${ctrl('filterRow','','全部 '+p.items.length,paperForm?'':'chosen')}${join(sectionNames.slice(0,-1).filter(x=>p.items.some(r=>r[3]===x)),x=>ctrl('filterRow',x,sheetTitle(x)+' '+p.items.filter(r=>r[3]===x).length,paperForm===x?'chosen':''))}</div></div>
 ${plans.some(q=>q.p===p)&&(!paperForm||paperForm==='大题')?'<div class="paperPlans"><b>整题拆解</b>'+join(plans.filter(q=>q.p===p),q=>planLink(q.uid,q.no))+'</div>':''}
 <div class="sheet"><div><b>题号</b><b>考法摘要</b><b>对应考法</b></div>
 ${join(hits(p),([no,desc,id,f])=>`<a href="#card/${id}/${encodeURIComponent(f)}${f==='大题'?'/'+p.id+'/'+encodeURIComponent(no):''}" class="${selectedNo===no?'pointed':''}"><b>${esc(no)}<small>${sheetTitle(f)}</small></b><span>${esc(desc)}</span><span>${esc(indexed.get(id).name)} ${I('right',13)}</span></a>`)}</div>`:'<div class="empty">换一个地区或关键词试试。</div>';
 $('#paperView').scrollTop=0;
 if(selectedNo)requestAnimationFrame(()=>$('.pointed')?.scrollIntoView({block:'center'}));
}
function coverage(){
 modal('北京六下数学 · 2023–2026',`<div class="read"><p>按试卷年份整理。点击有记录的格子进入原卷索引。空白表示尚未核到试卷。燕山单列。</p>
 <div class="covergrid"><strong>地区</strong>${join(years,y=>'<strong>'+y+'</strong>')}${join(regions,r=>'<b>'+r+'</b>'+join(years,y=>{
 const v=P.find(x=>x.year===y&&x.district===r&&!x.extra);return v?`<a class="priority${v.priority}" href="#papers/${v.id}">${v.complete?(v.priority===1?'整卷':'配套'):'节选'}</a>`:'<span>—</span>';
 }))}</div><p>整卷为毕业或期末主卷。配套含指导、练习、样卷和质量监测整卷。校卷不代表区级试卷。怀柔、石景山还缺可核验的六下卷。</p>
 <p>仅有预告、无题目的链接，以及来源不清的零散题均不计入。<a href="#samples">查看历年试卷与模型对照</a></p>
 <h3>跨区试卷目录</h3><p>${ext('https://www.xschu.com/xiaoshengchu/28/48362.html','2023')}　${ext('https://www.xschu.com/zhengcezixun/71725.html','2024')}　${ext('https://www.xschu.com/zhengcezixun/79752.html','2025')}　${ext('https://www.xschu.com/zhengcezixun/86539.html','2026')}</p></div>`)
}
function guide(){
 modal('范围、考频和易错点',`<div class="read"><h3>按课改时间划分</h3>
 <p>${ext('https://hudong.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html','2022 版义务教育数学课程标准')} 于 2022 年秋季执行。${ext('https://www.beijing.gov.cn/zhengce/gfxwj/sj/202209/t20220908_2811104.html','北京实施办法')} 自 2022–2023 学年度施行。这里从 2023 年夏季六年级毕业卷开始。新课标实施和各年级教材更换有时间差。</p>
 <p>优先看 ${strict.length} 套可核全部题型的毕业、期末主卷，再看 ${regular.length-strict.length} 套指导、练习、样卷和质量监测整卷。另有 ${P.length-regular.length-1} 份节选及一份署名清华附小的拓展卷。署名未经学校确认。卷面、重排版本和可见页数见索引。${ctrl('coverage','','查看覆盖表','smallBtn')}</p>
 <h3>解题模型</h3><p>${modelList.length} 个模型覆盖 ${modelFor.size} 种已收录的大题考法。${ctrl('modelInfo','','查看归并口径','smallBtn')}</p><h3>大题拆解</h3><p>先分清每一问的主要动作，再找可复用的结果。按分项显示，可能比印刷小问更细。顺序是教学建议。<a href="#mind/steps">打开简图</a></p><h3>两条查找路线</h3><p>按试卷上的选择、填空、判断、口算、计算、解方程、作图操作、大题备考。优先按印刷分区归类，混合区按子问要求拆开。只在选择题里判断对错，仍归选择题。独立判断题目前仅见房山 2023 节选。</p>
 <p>另可沿五个知识分支找考法。${C.length} 种考法中，${C.filter(x=>x.forms.length).length} 种有本期试卷记录，其他为基础补充。考法可出现在多种题型里。大题分组按小问的主要考法整理。复合题可能涉及更多知识点。</p>
 <h3>考频怎么读</h3><p>分子是以当前问法考过这个考法的整卷数。同卷重复只计一次。分母是所选整卷总数（当前 ${sample().length} 套），包括没有设置这种题型的卷子。</p>
 <p>至少 50% 标高频，至少 25% 且低于 50% 标中频，其余有整卷命中的为低频。大题分得较细，单个考法可能都不到 50%。选“考频优先”可按出现卷数排序。仅补充卷表示只在范围外的资料出现。待补样本表示暂无命中。样本分布不均，不能代表全市出题概率。</p>
 <h3>解法比较</h3><p>大题考法另列示例首选解法和理由。表中步数按讲解步骤计，计算量按例题估计。${ctrl('howCompared','','比较依据','textOnly')}</p>
 <h3>解法风险</h3><p>详细步骤按人工标出的检查项数排序。1 项为低风险，2 项为中风险，3 项及以上为高风险。用来提醒易错步骤，没有学生实测失误率。</p>
 <p>例题与综合题均为原创。试卷索引提供考法摘要与出处。外部网站可能只开放部分预览。新题型和其他正确解法仍可继续补充。</p></div>`)
}

const palette=['#435bd2','#117c71','#bc6815','#7d50ba','#bc4975'];
const pastel=['#eef1ff','#e5f6f0','#fff3dd','#f3eeff','#ffedf3'];
let zoom=1,scene=null;
const topicList=i=>uniq(C.filter(c=>c.g===i).map(c=>c.topic));
function topicHref(i,t){return '#mind/'+i+'/'+topicList(i).indexOf(t)}
const inside=(t,k)=>C.filter(c=>c.topic===t&&(!k||c.key===k));
const names=['总图',...G,'按题型','大题拆解','解题模型','判断树'];
function graphSpec(parts){
 if(parts[1]==='choose'){
  return {root:'先判断，再列式',subtitle:'6 个方向 · 31 组条件',index:9,branches:decisions.tree.map((g,i)=>({
   label:g.name,tone:i%5,url:'#choose/'+g.id,children:g.branches.map(b=>({label:b.name,url:'#choose/'+g.id+'/'+b.id,count:b.results.length}))
  }))};
 }
 if(parts[1]==='models'){
  return {root:'大题解题模型',subtitle:modelGroups.length+' 组 · '+modelList.length+' 个模型',index:8,branches:modelGroups.map((g,i)=>({
    label:g,tone:i%5,url:'#models/group/'+i,children:modelList.filter(m=>m.group===g).map(m=>({label:m.no+' '+m.name,url:modelHref(m),count:m.ids.length}))
  }))};
 }
 if(parts[1]==='steps'){
  const sets=[['从哪下手',['读','顺','逆']],['要下什么结论',['比','找','说']]];
  return {root:'大题怎么拆',subtitle:'六个动作 · 三种顺序',index:7,branches:[
   ...sets.map(([label,a],j)=>({label,tone:j,url:'#steps',children:a.map(k=>({label:acts[k][0]+' · '+acts[k][1],url:'#steps/home/mix/'+actKeys.indexOf(k)}))})),
   ...['split','chain','mix'].map((key,j)=>({label:relations[key][0],url:'#steps/home/'+key,tone:j+2,children:[{label:relations[key][1],url:uidOf(byPlan.get(relations[key][3]))},{label:'查看这类原卷题组',url:'#steps/list/'+key}]}))
  ]};
 }

 const i=Number(parts[1]),t=topicList(i)[Number(parts[2])];
 if(parts[1]==='exam'&&kinds[Number(parts[2])]){
  const kind=kinds[Number(parts[2])], a=C.filter(c=>c.forms.includes('大题')&&c.major===kind);
  const keys=uniq(a.map(c=>c.key));
  return {root:kind,subtitle:'大题 · '+a.length+' 种考法',index:6,parent:'#mind/exam',branches:keys.map((k,j)=>({label:k,url:'#study/0/'+parts[2]+'/'+j,tone:j%5,children:a.filter(c=>c.key===k).map(c=>({label:c.name,url:'#card/'+c.id+'/'+encodeURIComponent('大题'),count:c.methods.length+' 解'}))}))}
 }
 if(parts[1]==='exam'){
  return {root:'按试卷题型备考',subtitle:'八种问法',index:6,branches:sectionNames.slice(0,-1).map((f,j)=>{
   const a=C.filter(c=>c.forms.includes(f));
   const labels=f==='大题'?kinds:G.filter((_,x)=>a.some(c=>c.g===x));
   return {label:sheetTitle(f),url:j===0?'#map':'#study/'+j,tone:j%5,children:labels.map(x=>({label:x,url:f==='大题'?'#mind/exam/'+kinds.indexOf(x):'#study/'+j+'/'+G.indexOf(x),count:a.filter(c=>f==='大题'?c.major===x:c.g===G.indexOf(x)).length}))}
  })};
 }
 if(i>=0&&i<5&&t){
  return {root:t,subtitle:G[i]+' · '+inside(t).length+' 种考法',index:i+1,parent:'#mind/'+i,branches:uniq(inside(t).map(c=>c.key)).map((k,j)=>({label:k,url:'#knowledge/'+inside(t,k)[0].id,tone:(i+j)%5,children:inside(t,k).map(c=>({label:c.name,url:'#card/'+c.id,count:c.methods.length+' 解'}))}))}
 }
 if(i>=0&&i<5){
  return {root:G[i],subtitle:topicList(i).length+' 个专题 · '+C.filter(c=>c.g===i).length+' 种考法',index:i+1,parent:'#mind',branches:topicList(i).map((t,j)=>({label:t,url:topicHref(i,t),tone:(i+j)%5,children:uniq(inside(t).map(c=>c.key)).map(k=>({label:k,url:topicHref(i,t),count:inside(t,k).length}))}))}
 }
 return {root:'北京小学数学',subtitle:'5 个分支 · '+topics.length+' 个专题',index:0,branches:G.map((name,i)=>({label:name,url:'#mind/'+i,tone:i,children:topicList(i).map(t=>({label:t,url:topicHref(i,t),count:inside(t).length}))}))};
}
function diagram(data){
 const single=data.branches.length===1,w=1320,x=single?178:w/2,gap=11,mainSize=200,rel=single?388:243,leaf=single?865:497;
 const unit=t=>Array.from(t).reduce((n,k)=>n+(k.charCodeAt(0)<128?.59:1),0);
 const split=(s,n)=>{let a=[''];for(const c of s){let i=a.length-1;if(unit(a[i]+c)>n)a.push(c);else a[i]+=c}return a};
 const groups=data.branches.map(b=>{
  let lines=split(b.label,11),kids=b.children.map(v=>({...v,lines:split(v.label,16)}));
  kids.forEach(k=>k.h=12+k.lines.length*18);
  let h=Math.max(lines.length*18+22,sum(kids,k=>k.h+5)-5);
  return {...b,lines,h,kids}
 });
 const halves=[[],[]],heights=[0,0];
 const place=(b,i)=>{halves[i].push(b);heights[i]+=b.h+gap};
 if(single)place(groups[0],1);
 else if(data.index===0){[0,1].forEach(j=>place(groups[j],0));[2,3,4].forEach(j=>place(groups[j],1))}
 else for (const b of groups)place(b,heights[0]<=heights[1]?0:1);
 let h=Math.max(395,Math.max(...heights)+30),y=h/2;
 let links='',nodes='';
 function connect(x1,y1,x2,y2,color,sw){
  let mid=(x1+x2)/2;
  links+=`<path d="M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${sw}" opacity="${sw>2?.78:.54}"/>`
 }
 function node(cx,cy,width,height,lines,tone,url,main=false,n=''){
  const color=palette[tone],start=cy-(lines.length-1)*9+5;
  const anchor=main?'middle':'start',tx=main?cx:cx-width/2+14;
  nodes+=`<a href="${url}" aria-label="${esc(lines.join(''))}" class="node"><title>${esc(lines.join(''))}${n!==''?' · '+n:''}</title>
   <rect x="${cx-width/2}" y="${cy-height/2}" width="${width}" height="${height}" rx="${main?12:8}" fill="${main?color:pastel[tone]}" stroke="${color}" stroke-opacity="${main?.9:.2}"/>
   <text x="${tx}" y="${start}" text-anchor="${anchor}" fill="${main?'white':'#192948'}" font-size="${main?16:14}" font-weight="${main?650:500}">${join(lines,(l,j)=>`<tspan x="${tx}" dy="${j?18:0}">${esc(l)}</tspan>`)}</text>
   ${n!==''?`<text x="${cx+width/2-12}" y="${cy+4.5}" text-anchor="end" fill="${color}" font-size="13" font-weight="600">${n}</text>`:''}</a>`;
 }
 halves.forEach((bs,i)=>{
  const dir=i?1:-1;let yy=(h-heights[i]+gap)/2;
  for(const b of bs){
   const color=palette[b.tone],cx=x+dir*rel,cy=yy+b.h/2,cw=Math.min(200,Math.max(118,Math.max(...b.lines.map(unit))*16+24));
   connect(x+dir*mainSize/2,y,cx-dir*cw/2,cy,color,3.5);
   node(cx,cy,cw,b.lines.length*18+22,b.lines,b.tone,b.url,true);
   const inner=sum(b.kids,k=>k.h+5)-5;
   let ky=cy-inner/2;
   b.kids.forEach(k=>{
    let ly=ky+k.h/2,lx=x+dir*leaf;
    connect(cx+dir*cw/2,cy,lx-dir*146,ly,color,1.65);
    node(lx,ly,292,k.h,k.lines,b.tone,k.url,false,k.count);ky+=k.h+5;
   });
   yy+=b.h+gap;
  }
 });
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="group" aria-label="${esc(data.root)}思维导图" font-family="PingFang SC,Microsoft YaHei,sans-serif"><rect width="100%" height="100%" fill="#fcfdff"/>${links}${nodes}<rect x="${x-100}" y="${y-38}" width="200" height="76" rx="19" fill="#192d54"/><text x="${x}" y="${y-3}" text-anchor="middle" font-size="${data.root.length>8?17:21}" fill="white" font-weight="700">${esc(data.root)}</text><text x="${x}" y="${y+20}" text-anchor="middle" font-size="13" fill="#cad8ff">${esc(data.subtitle)}</text></svg>`;
 return {svg,w,h};
}
function smallGraph(data){
 const w=360, mid=w/2, elements=[],edges=[];
 const path=(d,i)=>edges.push('<path d="'+d+'" stroke="'+palette[i]+'" stroke-width="2.3" stroke-opacity=".65" fill="none"/>');
 function tile(b,x,y,width,height,i,main){
  let l=b.label,lines=[l];
  if(!main&&l.length>14){lines=[l.slice(0,14),l.slice(14)]}
  let tx=main?x+width/2:x+10;
  elements.push('<a class="node" href="'+b.url+'" aria-label="'+esc(l)+'"><title>'+esc(l)+'</title>'+
  '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="9" fill="'+(main?palette[i]:pastel[i])+'"/>'+
  '<text text-anchor="'+(main?'middle':'start')+'" fill="'+(main?'white':'#192948')+'" font-size="'+(main?15:14)+'" font-weight="'+(main?650:500)+'" x="'+tx+'" y="'+(y+height/2+5-(lines.length-1)*9)+'">'+join(lines,(s,j)=>'<tspan x="'+tx+'" dy="'+(j?18:0)+'">'+esc(s)+'</tspan>')+'</text>'+
  (b.count==null?'':'<text text-anchor="end" fill="'+palette[i]+'" font-size="13" x="'+(x+width-11)+'" y="'+(y+height/2+5)+'">'+b.count+'</text>')+'</a>');
 }
 let h=0,rootY=48;
 if(!data.index){
  rootY=173;
  for(const [j,[cx,cy]] of [[68,88],[64,258],[292,88],[295,258],[180,311]].entries()){
   const b=data.branches[j];
   path('M180 '+rootY+' Q180 '+cy+' '+cx+' '+cy,j);
   tile(b,cx-59,cy-21,118,42,j,true)
  }
  h=369;
 }else{
  let y=110;
  const endY=data.branches.slice(0,-1).reduce((a,b)=>a+61+sum(b.children,k=>(k.label.length>14?54:37)+5),130);
  path('M 180 74 Q 180 91 160 91 H 36 Q 19 91 19 108 V '+endY,data.index%5);
  for(const b of [...data.branches]){
   let cx=46;
   path('M 19 '+(y+20)+' H '+cx,b.tone);
   tile(b,cx,y,Math.max(155,b.label.length*15+22),40,b.tone,true);y+=47;
   let sy=y-18;
   for(const k of b.children){
    let dy=k.label.length>14?54:37;
    path('M 61 '+sy+' V '+(y+dy/2)+' H 77',b.tone);
    sy=y+dy/2;tile(k,77,y,270,dy,b.tone,false);y+=dy+5;
   }
   y+=14;
  }
  h=y+5;
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="group" aria-label="'+esc(data.root)+'思维导图" font-family="PingFang SC,Microsoft YaHei,sans-serif"><rect width="100%" height="100%" fill="#fcfdff"/>'+edges.join('')+elements.join('')+'<rect x="79" y="'+(rootY-31)+'" width="202" height="62" rx="16" fill="#192d54"/><text x="'+mid+'" y="'+(rootY-2)+'" text-anchor="middle" fill="white" font-weight="700" font-size="'+(data.root.length>8?16:19)+'">'+esc(data.root)+'</text><text x="180" y="'+(rootY+18)+'" text-anchor="middle" font-size="12.5" fill="#cad8ff">'+esc(data.subtitle)+'</text></svg>';
 return {svg,w,h};
}
function defaultScale(pane){
 return scene.small?Math.min(1.32,pane.clientWidth/scene.w):Math.min(1.4,Math.max(.68,Math.min(pane.clientWidth/scene.w,pane.clientHeight/scene.h)));
}

function applyZoom(center=false){
 const pane=$('#canvas'),svg=$('#canvas svg');if(!pane||!svg)return;
 const sx=(pane.scrollLeft+pane.clientWidth/2)/Math.max(1,svg.clientWidth),sy=(pane.scrollTop+pane.clientHeight/2)/Math.max(1,svg.clientHeight);
 let factor=zoom*defaultScale(pane);
 if(zoom===0)factor=Math.min(pane.clientWidth/scene.w,pane.clientHeight/scene.h);
 svg.style.width=scene.w*factor+'px';svg.style.height=scene.h*factor+'px';
 pane.scrollLeft=svg.clientWidth*(center?.5:sx)-pane.clientWidth/2;pane.scrollTop=center&&scene.small?0:svg.clientHeight*(center?.5:sy)-pane.clientHeight/2;
 $('#scale').textContent=Math.round(factor*100)+'%';
}
function mindPage(parts){
 let data=graphSpec(parts),small=innerWidth<760;scene={...(small?smallGraph(data):diagram(data)),small,data,hash:location.hash};zoom=1;
 $('#main').innerHTML=`<section class="intro"><div><h1>思维导图<span>${esc(data.root)}</span></h1>
 <p>${data.index===9?'先选方向，再点条件看具体问法。数字是这一组可选的问法数。':data.index===8?'点模型看公式和操作。最右侧的数字是归入该模型的考法数。':data.index===7?'每问选一个动作。再看下一问需要什么，点节点查看例题。':data.index===0?(small?'点五个分支，逐层展开专题、知识点和考法。':'从中心读到专题，点分支进入下一张图。数字为考法数。'):data.parent==='#mind/exam'?'点知识点筛选大题。点最外层考法，查看例题、解法和原卷题号。':data.index===6?'点大题类别展开分图。点其他题型进入备考列表。数字为考法数。':data.parent==='#mind'?'点专题或知识点展开具体考法。右侧数字为考法数。':'点最外层考法，查看例题和解法。'}</p></div>
 <div class="actions">${data.parent?`<a class="smallBtn" href="${data.parent}">${I('back',15)} 上一层</a>`:''}${ctrl('diagram','','下载本图','smallBtn')}${ctrl('print','',I('print',16)+' 打印','primary')}</div></section>
 <div class="panel mindBox"><div class="mindNav"><div class="viewTabs">${join(names,(t,i)=>`<a class="${data.index===i?'chosen':''}" href="${i===0?'#mind':i===6?'#mind/exam':i===7?'#mind/steps':i===8?'#mind/models':i===9?'#mind/choose':'#mind/'+(i-1)}">${t}</a>`)}</div>
 <div class="zoomTools">${ctrl('zoom','-','−','','缩小')}<span id="scale"></span>${ctrl('zoom','+','+','','放大')}${ctrl('zoom','fit','全图')}${ctrl('zoom','reset','居中')}</div></div>
 <div id="canvas">${scene.svg}</div></div>`;
 applyZoom(true);
 const pane=$('#canvas');let moving=false,origin=null;
 pane.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button===0){moving=false;origin=[e.clientX,e.clientY,pane.scrollLeft,pane.scrollTop];e.preventDefault()}};
 pane.onpointermove=e=>{if(!origin||!e.buttons)return;let dx=e.clientX-origin[0],dy=e.clientY-origin[1];if(Math.abs(dx)+Math.abs(dy)>4){moving=true;pane.scrollLeft=origin[2]-dx;pane.scrollTop=origin[3]-dy}};
 pane.onpointerup=()=>{origin=null};
 pane.addEventListener('click',e=>{if(moving){e.stopPropagation();e.preventDefault();moving=false}},true);
}
function downloadSVG(){
 let data=(scene.small?diagram(scene.data).svg:scene.svg).replaceAll('href="#','href="https://bergman97979.github.io/beijing-math-map/#');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'image/svg+xml;charset=utf-8'}));a.download='开卷数学-'+scene.data.root+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
window.addEventListener('resize',()=>{if(mode==='mind'){if(scene.small!==(innerWidth<760))mindPage(location.hash.slice(1).split('/'));else applyZoom(false)}});

function clearMap(f='大题'){
 g=-1;topic=key=s=sub='';level=-1;cur=null;from='';hide=false;detailForm='';form=f;sort=f==='大题'?'case':'count';
}
function clearP(){area=yr=priorityFilter=pq=paperForm=focusPaper=selectedNo=''}
function selectCard(id){
 const c=visible.find(x=>x.id===id);if(!c)return;
 if(!document.body.classList.contains('hasCard'))savedMapY=window.scrollY;
 from='';cur=c;hide=false;detailForm='';document.body.classList.add('hasCard');
 draw(true);$('#detail').scrollTop=0;
 if(innerWidth<=968)window.scrollTo(0,0);
 const hash=mark(c)?'#case/'+id:'#card/'+id+'/'+encodeURIComponent(form);
 if(location.hash!==hash)history.pushState(null,'',hash);
 document.title=(c.strategy?.title||c.name)+' · 开卷数学';
}
function route(){
 if(dlg.open)dlg.close();
 const parts=location.hash.slice(1).split('/'),[page,id]=parts;let tag='';
 try{tag=decodeURIComponent(parts[2]||'')}catch{}
 const prev=mode,prevHash=$('.introPlans,.standalone,.routeBank,.modelsPage')?(document.body.dataset.routeHash||'#map'):mode==='mind'?scene?.hash:mode==='papers'?'#papers/'+(focusPaper||''):'';
 const oldY=$('#list')?.scrollTop||0;
 document.body.dataset.routeHash=location.hash||'#map';
 mode=page==='papers'?'papers':page==='mind'?'mind':'map';
 document.body.classList.remove('hasCard','hasPaper');top();
 document.title='开卷数学 · 北京小学题型地图';from='';
 exercise=null;
 if(page==='choose')choosePage(parts);
 else if(page==='chains')startChain(Number(id));
 else if(page==='samples')sampleReview();
 else if(page==='outline')reviewOutline();
 else if(!page||page==='map'||page==='models'){
   if(modelIndex.has(id))modelDetail(modelIndex.get(id));
   else modelHome(id==='group'?tag:undefined);
 }else if(page==='test'){mixedTest()}
 else if(page==='steps'){
   goPlan(parts);
 }else if(mode==='papers'){
   if(id&&paper(id)){
    if(!document.querySelector('#paperList a[href="#papers/'+id+'"]')||tag)clearP();
    focusPaper=id;document.body.classList.add('hasPaper');
   }else clearP();
   selectedNo=tag;papersPage();
   const a=$('.paperRow.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
 }else if(mode==='mind'){mindPage(parts);scene.hash=location.hash}
 else if(page==='study'){
  clearMap(sectionNames[Number(id)]||'大题');
  if(form==='大题'){
   sub=kinds[Number(tag||-1)]||'';
   if(sub&&parts[3]!=null)key=uniq(C.filter(c=>c.forms.includes('大题')&&c.major===sub).map(c=>c.key))[Number(parts[3])]||'';
  }
  else if(G[Number(tag||-1)])g=Number(tag);
  renderMap();
 }else if(page==='knowledge'&&indexed.has(id)){
  clearMap('全部');const c=indexed.get(id);g=c.g;topic=c.topic;key=c.key;renderMap();
 }else if((page==='card'&&indexed.has(id))||(page==='case'&&cases.some(x=>x.id===id))){
   const c=indexed.get(id)||cases.find(x=>x.id===id);
   const f=mark(c)?'大题':c.forms.includes(tag)?tag:'全部';
   if(prev!=='map'||!$('#list')||form!==f||!filtered().includes(c)){
     clearMap(f);
     if(f==='大题')sub=c.major;
   }
   cur=c;from=prevHash;
   if(prev==='papers'&&parts[3]===focusPaper&&parts[4]&&f==='大题')from+='/'+parts[4];
   hide=false;document.body.classList.add('hasCard');renderMap();
   $('#list').scrollTop=oldY;
   const a=$('.result.active');if(a&&a.offsetParent)a.scrollIntoView({block:'nearest'});
   document.title=(c.strategy?.title||c.name)+' · 开卷数学';
 }else{
  if(page!=='map'||!history.state?.restore)clearMap();
  renderMap();
 }
 window.scrollTo(0,0);
 if(page==='models'&&id==='group')$('#modelIndex')?.scrollIntoView();
 if(page==='steps'&&id==='home'&&innerWidth<=900){
  const target=parts[3]?$('.sixActs'):$('.relationList');
  if(target)target.scrollIntoView({block:'start'});
 }
}
function refresh(leaf=false){
 const y=$('#tree').scrollTop;
 from='';hide=false;cur=null;detailForm='';
 document.body.classList.remove('hasCard');
 if(location.hash!=='#study/'+sectionNames.indexOf(form))history.replaceState(null,'','#study/'+sectionNames.indexOf(form));
 document.title='开卷数学 · 北京小学题型地图';
 $('#search').value=s;draw();$('#detail').scrollTop=0;
 if(leaf)$('#tree').scrollTop=y;
 const a=$('#tree .leaves .current')||$('#tree .twig .current')||$('#tree .group.current');
 if(leaf&&a&&a.offsetParent&&$('#tree').clientHeight<$('#tree').scrollHeight)a.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]'),anchor=e.target.closest('a');
 if(anchor&&anchor.getAttribute('href')?.startsWith('#')){if(dlg.open)dlg.close();if(anchor.getAttribute('href')===location.hash){e.preventDefault();route();return}}
 if(!el)return;
 const v=el.dataset.v;
 switch(el.dataset.do){
 case 'openForm':location.hash=v==='0'?'#map':'#study/'+v;break;
 case 'switchDemo':demoSaved=v==='1';$('#demoPair').innerHTML=exampleSwitch();$('#demoPair [aria-pressed=true]').focus({preventScroll:true});break;
 case 'howCompared':comparisonNotes();break;
 case 'focusMethod':jumpMethod(v);break;
 case 'nextPart':advancePart();break;
 case 'chooseStep':tryStep(Number(v),el);break;
 case 'retryChain':if(exercise)startChain(exercise.index);break;
 case 'modelInfo':modal('解题模型怎么归并',modelInfo());break;
 case 'newQuiz':newQuiz();$('#quizBox summary').focus({preventScroll:true});break;
 case 'resetModels':modelQuery='';$('#modelSearch').value='';showIndex();break;
 case 'planInfo':modal('大题怎么归类',planStat());break;
 case 'printPlan':window.print();break;
 case 'planPick':planFilter=v;$('#planFilter').value=v;routeResults();break;
 case 'planReset':planScope='main';planListView();break;
 case 'answer':{
  const right=form==='判断'?(verdicts[cur.id][1].startsWith('对')?'A':'B'):exams[cur.id].correct;
  $('#detail .answers').querySelectorAll('button').forEach(btn=>{
    btn.className=btn===el?(v===right?'right':'wrong'):'';
    btn.setAttribute('aria-pressed',btn===el?'true':'false');
  });
  const out=$('#detail .verdict');
  out.textContent=v===right?'选对了。'+(form==='判断'?verdicts[cur.id][1]:cur.check):'再想一想。'+cur.methods[0].pitfall;
  out.className='verdict '+(v===right?'yes':'no');break;
 }
 case 'close':dlg.close();break;
 case 'guide':guide();break;
 case 'coverage':coverage();break;
 case 'root':clearMap(form);refresh();break;
 case 'form':if(v==='大题'){location.hash='#map';break}clearMap(v);refresh();break;
 case 'group':{
   let i=Number(v),same=form==='大题'?sub===kinds[i]:g===i&&!topic;
   clearMap(form);
   if(!same){if(form==='大题')sub=kinds[i];else g=i}
   refresh(true);break;
 }
 case 'topic':topic=topic===v?'':v;key=s='';level=-1;refresh(true);break;
 case 'key':key=key===v?'':v;s='';level=-1;refresh(true);break;
 case 'trail':{
  const c=cur;clearMap('全部');g=c.g;if(Number(v)>0)topic=c.topic;if(Number(v)>1)key=c.key;refresh(true);break;
 }
 case 'switchForm':{let c=cur;clearMap(v);cur=c;$('#search').value='';draw();selectCard(c.id);$('.result.active')?.scrollIntoView({block:'nearest'});break}
 case 'lv':level=Number(v);refresh();break;
 case 'pick':selectCard(v);break;
 case 'print':if(mode==='map'){hide=false;detail()}window.print();break;
 case 'hide':{const box=$('#detail'),pos=box.scrollTop;hide=!hide;detail();box.scrollTop=pos;break}
 case 'refs':$('#refs').scrollIntoView({behavior:'smooth',block:'start'});break;
 case 'clearPaper':clearP();papersPage();break;
 case 'filterRow':paperForm=v;pq='';selectedNo='';papersPage();break;
 case 'sourceBack':location.hash=from;break;
 case 'back':document.body.classList.remove('hasCard');history.replaceState(null,'','#study/'+sectionNames.indexOf(form));window.scrollTo(0,savedMapY);$('.result.active')?.scrollIntoView({block:'nearest'});break;
 case 'backPapers':document.body.classList.remove('hasPaper');history.replaceState(null,'','#papers');$('.paperRow.active')?.scrollIntoView({block:'nearest'});break;
 case 'diagram':downloadSVG();break;
 case 'zoom':{
  const b=$('#canvas svg').clientWidth/scene.w;
  const factor=defaultScale($('#canvas'));
  zoom=v==='fit'?0:v==='reset'?1:Math.min(3.5,Math.max(.25,b/factor*(v==='+'?1.22:.82)));
  applyZoom(v==='fit'||v==='reset');break;
 }
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='planSearch'){planQuery=e.target.value;routeResults();return}
 if(e.target.id==='search'){const val=e.target.value;clearMap('全部');s=val;refresh()}
 if(e.target.id==='paperQuery'){pq=e.target.value;document.body.classList.remove('hasPaper');showPapers()}
});
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='planScope'||id==='planFilter'){if(id==='planScope')planScope=value;else planFilter=value;routeResults();return}
 if(id==='scope'){scope=value;refresh()}
 if(id==='sort'){sort=value;refresh()}
 if(['area','yr','priority','paperForm'].includes(id)){
  if(id==='area')area=value;if(id==='yr')yr=value;if(id==='priority')priorityFilter=value;if(id==='paperForm')paperForm=value;
  selectedNo='';showPapers();
 }
});
dlg.addEventListener('click',e=>{if(e.target===dlg&&(e.clientX<dlg.getBoundingClientRect().left||e.clientX>dlg.getBoundingClientRect().right))dlg.close()});
document.addEventListener('keydown',e=>{
 if(dlg.open||/INPUT|SELECT/.test(e.target.tagName))return;
 if(e.key==='/'&&$('.search input')){e.preventDefault();$('.search input').focus()}
});
window.addEventListener('hashchange',route);
clearMap();route();
})();
