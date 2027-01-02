// A child can walk from one printed question to the map and back.
// The only state is the hash. No scores or study history are stored.
function replayIndex(district,year,winter=false){
 const list=Object.entries(practicePapers).filter(([,p])=>(p.term==='winter')===winter&&(!district||p.district===district)&&(!year||String(p.yr)===year))
   .sort(([,a],[,b])=>(Number(b.yr)||0)-(Number(a.yr)||0));
 const part=(label,items)=>items.length?'<h2>'+label+'</h2>'+rows(items.map(([k,p])=>link('#review/'+k,`<span>${esc(p.title)}<small>${p.items.length} 个小问 · 选题号查方法</small></span>`))):'';
 if(winter)return part('按题号看解法',list);
 return part('历年毕业卷',list.filter(([,p])=>!p.term&&p.kind.includes('毕业')))+part('指导卷和练习',list.filter(([,p])=>!p.term&&!p.kind.includes('毕业')))+part('六下节选',list.filter(([,p])=>p.term==='clip'));
}
function paperResults(q,year,no,term){
 return Object.entries(practicePapers).flatMap(([c,p])=>{
  if((p.term==='winter')!==(term==='winter')||!q.includes(p.district)||!year||year!==String(p.yr))return [];
  if(!no)return [link('#review/'+c,esc(p.title))];
  const section=q.match(/[一二三四五六七八](?:大题)?(?:第)?\d/)?.[0][0]||'';
  const items=p.items.flatMap((x,i)=>{
    const n=x.id.match(/[0-9]+/);
    return n&&+n[0]===+no&&(!section||x.id.startsWith(section))?[link('#review/'+c+'/'+(i+1),`<span>${esc(p.title)} · ${esc(x.id)}<small>${esc(x.query)}</small></span>`)]:[];
  });
  return items.length?items:[link('#review/'+c,esc(p.title)+' · 从题单选择')];
 });
}
function mapExample(id){
 const picks=[];
 for(const [c,p] of Object.entries(practicePapers)){
   const i=p.items.findIndex(x=>x.topic===id && x.verified!==false);
   if(i>=0)picks.push([c,p,i]);
 }
 return picks.length?`<details class="more sheet"><summary>换张卷找这一步</summary>${rows(picks.map(([c,p,i])=>link('#review/'+c+'/'+(i+1),`<span>${esc(p.items[i].query)}<small>${esc(p.title)} · ${esc(p.items[i].id)}</small></span>`)))}</details>`:'';
}
function ruleStep(x){
 if(!x.topic)return '<p>这张照片缺少关键条件，暂时无法选定方法。</p>';
 const chosen=findFocus(tidy(x.query),x.topic),[i,j]=x.topic.split('.');
 const tip=x.first||x.move||(chosen?.[0]===x.topic?chosen[3]:coreSteps[i][j]);
 return `${trail(x.topic)}<p>${math(tip)}</p><a class="go" href="${byId(x.topic)}/${encodeURIComponent(x.query)}">看这类题的解法${arrow}</a>${cardForTopic(x.topic)}`;
}
function sketchGrid(cols,lines,groupsToDraw){
 const d=21,off=19,w=cols*d+2*off,h=lines*d+2*off;
 const xy=([x,y])=>[off+x*d,h-off-y*d];
 let pic=`<svg class="replay-grid" role="img" aria-label="在方格中按下列坐标连线" viewBox="0 0 ${w} ${h}"><g stroke="#bfcee5" stroke-width=".85">`;
 for(let x=0;x<=cols;x++)pic+=`<path d="M${xy([x,0])}V${off}"/>`;
 for(let y=0;y<=lines;y++)pic+=`<path d="M${xy([0,y])}H${w-off}"/>`;
 pic+='</g>';
 for(const [name,pts,col] of groupsToDraw){
   pic+=`<polygon points="${pts.map(xy).join(' ')}" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-width="2.4"/>`;
   pts.forEach((pt,n)=>{
    const [x,y]=xy(pt);
    pic+=`<circle cx="${x}" cy="${y}" r="3.1" fill="${col}"/><text x="${x+3}" y="${y+(pt[1]<=1?16:-5)}" fill="${col}" font-size="15" font-weight="650">${esc(name[n]||'')}</text>`;
   })
 }
 return pic+'</svg>';
}
function shareExample(here){
 const examples=[['cy22w/26','读统计图','15 万人占 62.5%'],['dx25w/15','读文字','10 人占 25%']];
 if(here&&!examples.some(([key])=>key===here))return '';
 return `<details class="more sheet"><summary>同一招 · 从一部分找总数</summary><p>把同一组的人数和百分数圈在一起。总人数＝这组人数÷这组占比。</p>${rows(examples.filter(([key])=>here!==key).map(([key,title,hint])=>link('#review/'+key,`<span>${title}<small>${hint}</small></span>`)))}</details>`;
}
function aroundCircles(here){
 const examples=[['sj25w/35','一排 3 个桶','上、下各一条直线'],['fs26w/36','一排圆管','每加一根，上下各多一个直径'],['sj23w/42','两排饮料罐','四条直边，四段弧合成一个圆']];
 if(here&&!examples.some(([key])=>key===here))return '';
 return `<details class="more sheet"><summary>同一招 · 绕一圈有多长</summary><p>沿外面走一圈。先加直边，再把弧拼成一个圆。</p>${rows(examples.filter(([key])=>here!==key).map(([key,title,hint])=>link('#review/'+key,`<span>${title}<small>${hint}</small></span>`)))}</details>`;
}
function reassembledCircle(){
 // Alternate 24 equal sectors. Each long edge contains 12 equal arcs.
 const r=78,a=r*Math.sin(Math.PI/24),h=r*Math.cos(Math.PI/24);
 let pieces='';
 for(let i=0;i<24;i++){
  const y=i%2?0:h;
  pieces+=`<path d="M${i*a} ${y}A${r} ${r} 0 0 ${i%2} ${(i+2)*a} ${y}L${(i+1)*a} ${h-y}Z" fill="${i%2?'#cddfff':'#b0eee0'}"/>`;
 }
 return `<svg class="paper-drawing" role="img" aria-label="圆等分成二十四个扇形，交错排列。下方十二段弧合起来长十二点五六厘米，约等于拼成的长方形的底。高接近半径。" viewBox="0 0 332 156">
 <g transform="translate(14 28)" stroke="#315a92" stroke-width=".9" stroke-linejoin="round">${pieces}
 <path d="M0 85v7H${24*a}v-7" fill="none" stroke="#087665" stroke-width="2"/>
 <path d="M263 0h8m-4 0V${h}m-4 0h8" fill="none" stroke-width="1.4"/></g>
 <g font-size="14" text-anchor="middle" fill="#244679"><text x="143" y="16">上边也是半个圆周</text><text x="306" y="63">约为</text><text x="306" y="82">半径</text><text x="137" y="142" fill="#086c60">下边的弧合起来长 12.56 厘米</text></g></svg>`;
}
function replayArt(c,id){
 if(c==='sy17pick'&&id==='一7')return cutGuide('七巧板',true);
 if(c==='sy17pick'&&id==='一6')return `<svg class="paper-drawing" viewBox="0 0 300 122" role="img" aria-label="D 选项沿水平中线对折，第一行和第三行重合"><path fill="#b6dfef" d="M91 8h35v35h35v35h-35v35H91Z"/><path fill="none" stroke="#37536b" d="M91 8h105v105H91ZM126 8v105M161 8v105M91 43h105M91 78h105"/><path d="M64 60.5H218" stroke="#e65a20" stroke-width="2" stroke-dasharray="5 2"/><text x="225" y="66" fill="#9c4300" font-size="14">对折</text></svg>`;
 if(c==='ftOld'&&id==='四'){
  const pts=[3.06,2.80,3.12,3.20,3.46,4.26].map((v,i)=>[38+52*i,168-v*30]);
  return `<svg class="paper-drawing" role="img" aria-label="2001年补点2.80，连接2000和2002年的两个点" viewBox="0 0 325 201">
   <g font-size="11" fill="#264466">${Array.from({length:11},(_,i)=>`<path d="M35 ${168-15*i}H295" stroke="#d5dfeb"/><text x="10" y="${172-15*i}">${i/2}</text>`).join('')}<text x="7" y="10">元</text>
   <path d="M${pts.slice(2).join('L')}" fill="none" stroke="#315598" stroke-width="2"/>
   <path d="M${pts.slice(0,3).join('L')}" fill="none" stroke="#087665" stroke-width="3"/>
   ${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===1?4:3}" fill="${i===1?'#087665':'#315598'}"/><text x="${x}" y="186" text-anchor="middle">${2000+i}</text>`).join('')}<text x="90" y="101" text-anchor="middle" fill="#087665" font-size="13">2.80</text><text x="307" y="186">年</text></g></svg>`;
 }
 if(c==='ftOld'&&id==='一10')return `<svg class="paper-drawing" viewBox="0 0 330 138" role="img" aria-label="沿两条对角线剪成四片，再将两片一组拼成两个正方形"><g transform="translate(4 11)" stroke="#244368" stroke-width="1.3">
 <path d="M0 0H112V112H0Z" fill="#9fdccd"/><path d="M0 0L112 112V0L0 112Z" fill="#cddfff" fill-rule="evenodd"/><path d="M118 56H147l-6 -5m6 5l-6 5" fill="none"/>
 <path d="M154 16h160v80H154Z" fill="#9fdccd"/><path d="M154 16h80v80ZM234 16h80v80Z" fill="#cddfff"/></g>
 <g text-anchor="middle" font-size="13" fill="#223d61"><text x="198" y="125">5 厘米</text><text x="278" y="125">5 厘米</text></g></svg>`;

 if(c==='yq23w'&&id==='二14')return reassembledCircle();
 const art=paperSketches[c+'/'+id];
 if(art)return art.replace('<svg ','<svg class="paper-drawing" ');
 if(c==='cy21'||c==='dc23')return extraArt(c,id);
 if(c==='hd24'&&id==='9'){
  const fixed='<path d="M0 0V-44H66V-22Z" fill="#c3ddfa" stroke="#2155a4" stroke-width="1.7"/>';
  return '<svg viewBox="0 0 468 116" role="img" class="replay-grid" aria-label="选 A。蓝色部分不动。把同一块橙色三角形放在三个不同的位置，分别得到三角形、平行四边形、梯形。">'+[
   [12,78,'原图 A','M0 0H66V-22Z'],[111,78,'三角形','M66 -22V-44H132Z'],[277,78,'平行四边形','M0 -44H66V-66Z'],[382,78,'梯形','M66 -44H0V-66Z']
  ].map(([x,y,name,d],i)=>`<g transform="translate(${x},${y})">${fixed}<path d="${d}" fill="#ffd494" stroke="#b75916" stroke-width="1.7"/><text y="25" x="${i===1?66:33}" fill="#223a61" text-anchor="middle" font-size="15">${name}</text></g>`).join('')+'</svg>';
 }
 if(c==='hd24'&&id.startsWith('19')){
   const parts=[['',[[1,2],[5,6],[7,2]],'#1b60c4']];
   if(id==='19②')parts.push(['',[[9,2],[13,2],[15,5],[11,5]],'#006859']);
   return sketchGrid(18,9,parts).replace('</svg>','<text x="112" y="142" font-size="17" fill="#174b98">A</text>'+[0,1,5,7,9,13,15,18].map(t=>`<text text-anchor="middle" fill="#3d536e" font-size="11" y="223" x="${19+21*t}">${t}</text>`).join('')+[2,5,6,9].map(t=>`<text x="5" fill="#3d536e" font-size="11" y="${212-21*t}">${t}</text>`).join('')+'</svg>');
 }
 if(c==='hd24'&&id.startsWith('25')){
   const last=id==='25④';
   const rolls=id==='25③'?[[6,2,'③'],[2,6,'④']]:[[3,4,'①'],[4,3,'②']];
   if(last)rolls.push([6,2,'③'],[2,6,'④']);
   const w=rolls.length*108;
   return `<svg class="replay-grid" viewBox="0 0 ${w} 121" role="img" aria-label="竖直的转轴作高，横向的边作半径。单位是厘米。">`+rolls.map(([r,h,name],i)=>{
    const y=81-10*h,a=r*7.6;
    return `<g transform="translate(${54+i*108} 0)" font-size="11" text-anchor="middle"><path d="M-${a} ${y}V81a${a} 7 0 0 0 ${2*a} 0V${y}Z" fill="#ebf3ff" stroke="#608aca"/><ellipse cy="${y}" rx="${a}" ry="7" fill="#d7e8ff" stroke="#608aca"/><path d="M0 ${y}H${a}V81H0Z" fill="#ffdd8c" fill-opacity=".5" stroke="#b77420"/><path d="M0 ${y-9}V90" stroke="#2051a0" stroke-dasharray="4 2"/><text fill="#17468e" x="-7" y="${(y+81)/2+3}">${h}</text><text x="${a/2}" y="${y-9}" fill="#8d420d">${r}</text><text y="107" fill="#263f64">${name}　高 ${h}　半径 ${r}</text></g>`;
   }).join('')+'</svg>';
 }

 if(c==='dc22')return {"六1": "<svg xmlns=\"http://www.w3.org/2000/svg\" lang=\"zh-CN\" viewBox=\"0 0 784 464\" class=\"replay-grid\" role=\"img\" aria-labelledby=\"title desc\">\n  <title id=\"title\">第六大题 · 方格纸作图</title>\n  <desc id=\"desc\">蓝色表示本问的画法。</desc>\n  <rect width=\"784\" height=\"464\" fill=\"#fff\"/>\n  <g font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"19\" fill=\"#17293b\">\n    <text x=\"32\" y=\"43\" font-size=\"23\" font-weight=\"600\">六　方格纸作图</text>\n    <path d=\"M536 36 h36\" stroke=\"#17293b\" stroke-width=\"4\"/>\n    <text x=\"584\" y=\"43\">原图</text>\n    <path d=\"M660 36 h36\" stroke=\"#0563bc\" stroke-width=\"4\"/>\n    <text x=\"708\" y=\"43\" fill=\"#0563bc\">答案</text>\n    <path d=\"M32,72 L32,432 M72,72 L72,432 M112,72 L112,432 M152,72 L152,432 M192,72 L192,432 M232,72 L232,432 M272,72 L272,432 M312,72 L312,432 M352,72 L352,432 M392,72 L392,432 M432,72 L432,432 M472,72 L472,432 M512,72 L512,432 M552,72 L552,432 M592,72 L592,432 M632,72 L632,432 M672,72 L672,432 M712,72 L712,432 M752,72 L752,432 M32,72 L752,72 M32,112 L752,112 M32,152 L752,152 M32,192 L752,192 M32,232 L752,232 M32,272 L752,272 M32,312 L752,312 M32,352 L752,352 M32,392 L752,392 M32,432 L752,432\" stroke=\"#bfccd5\" fill=\"none\" stroke-width=\"1.25\"/>\n    <path d=\"M232 72 V252\" stroke=\"#52606d\" stroke-dasharray=\"8 6\" stroke-width=\"2.5\"/>\n    <g stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n      <g stroke=\"#17293b\" fill=\"#17293b\" fill-opacity=\"0.045\">\n        <path id=\"a\" d=\"M232,112 L152,112 L112,192 L232,192\"/>\n        <path id=\"b\" d=\"M72,272 L192,272 L152,352 L32,352 Z\"/>\n        <path id=\"c\" d=\"M432,192 L432,112 L552,192 Z\"/>\n      </g>\n      <g stroke=\"#0563bc\" fill=\"#0563bc\" fill-opacity=\"0.08\">\n        <path id=\"a-reflected\" d=\"M232,112 L312,112 L352,192 L232,192\"/>\n\n\n      </g>\n    </g>\n    <g text-anchor=\"middle\" font-weight=\"600\">\n      <text x=\"174\" y=\"139\">A</text>\n      <text x=\"92\" y=\"299\">B</text>\n      <text x=\"452\" y=\"179\">C</text>\n    </g>\n  </g>\n</svg>", "六2": "<svg xmlns=\"http://www.w3.org/2000/svg\" lang=\"zh-CN\" viewBox=\"0 0 784 464\" class=\"replay-grid\" role=\"img\" aria-labelledby=\"title desc\">\n  <title id=\"title\">第六大题 · 方格纸作图</title>\n  <desc id=\"desc\">蓝色表示本问的画法。</desc>\n  <rect width=\"784\" height=\"464\" fill=\"#fff\"/>\n  <g font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"19\" fill=\"#17293b\">\n    <text x=\"32\" y=\"43\" font-size=\"23\" font-weight=\"600\">六　方格纸作图</text>\n    <path d=\"M536 36 h36\" stroke=\"#17293b\" stroke-width=\"4\"/>\n    <text x=\"584\" y=\"43\">原图</text>\n    <path d=\"M660 36 h36\" stroke=\"#0563bc\" stroke-width=\"4\"/>\n    <text x=\"708\" y=\"43\" fill=\"#0563bc\">答案</text>\n    <path d=\"M32,72 L32,432 M72,72 L72,432 M112,72 L112,432 M152,72 L152,432 M192,72 L192,432 M232,72 L232,432 M272,72 L272,432 M312,72 L312,432 M352,72 L352,432 M392,72 L392,432 M432,72 L432,432 M472,72 L472,432 M512,72 L512,432 M552,72 L552,432 M592,72 L592,432 M632,72 L632,432 M672,72 L672,432 M712,72 L712,432 M752,72 L752,432 M32,72 L752,72 M32,112 L752,112 M32,152 L752,152 M32,192 L752,192 M32,232 L752,232 M32,272 L752,272 M32,312 L752,312 M32,352 L752,352 M32,392 L752,392 M32,432 L752,432\" stroke=\"#bfccd5\" fill=\"none\" stroke-width=\"1.25\"/>\n    <path d=\"M232 72 V252\" stroke=\"#52606d\" stroke-dasharray=\"8 6\" stroke-width=\"2.5\"/>\n    <g stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n      <g stroke=\"#17293b\" fill=\"#17293b\" fill-opacity=\"0.045\">\n        <path id=\"a\" d=\"M232,112 L152,112 L112,192 L232,192\"/>\n        <path id=\"b\" d=\"M72,272 L192,272 L152,352 L32,352 Z\"/>\n        <path id=\"c\" d=\"M432,192 L432,112 L552,192 Z\"/>\n      </g>\n      <g stroke=\"#0563bc\" fill=\"#0563bc\" fill-opacity=\"0.08\">\n\n        <path id=\"b-shifted\" d=\"M232,272 L352,272 L312,352 L192,352 Z\"/>\n\n      </g>\n    </g>\n    <g text-anchor=\"middle\" font-weight=\"600\">\n      <text x=\"174\" y=\"139\">A</text>\n      <text x=\"92\" y=\"299\">B</text>\n      <text x=\"452\" y=\"179\">C</text>\n    </g>\n  </g>\n</svg>", "六3": "<svg xmlns=\"http://www.w3.org/2000/svg\" lang=\"zh-CN\" viewBox=\"0 0 784 464\" class=\"replay-grid\" role=\"img\" aria-labelledby=\"title desc\">\n  <title id=\"title\">第六大题 · 方格纸作图</title>\n  <desc id=\"desc\">蓝色表示本问的画法。</desc>\n  <rect width=\"784\" height=\"464\" fill=\"#fff\"/>\n  <g font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"19\" fill=\"#17293b\">\n    <text x=\"32\" y=\"43\" font-size=\"23\" font-weight=\"600\">六　方格纸作图</text>\n    <path d=\"M536 36 h36\" stroke=\"#17293b\" stroke-width=\"4\"/>\n    <text x=\"584\" y=\"43\">原图</text>\n    <path d=\"M660 36 h36\" stroke=\"#0563bc\" stroke-width=\"4\"/>\n    <text x=\"708\" y=\"43\" fill=\"#0563bc\">答案</text>\n    <path d=\"M32,72 L32,432 M72,72 L72,432 M112,72 L112,432 M152,72 L152,432 M192,72 L192,432 M232,72 L232,432 M272,72 L272,432 M312,72 L312,432 M352,72 L352,432 M392,72 L392,432 M432,72 L432,432 M472,72 L472,432 M512,72 L512,432 M552,72 L552,432 M592,72 L592,432 M632,72 L632,432 M672,72 L672,432 M712,72 L712,432 M752,72 L752,432 M32,72 L752,72 M32,112 L752,112 M32,152 L752,152 M32,192 L752,192 M32,232 L752,232 M32,272 L752,272 M32,312 L752,312 M32,352 L752,352 M32,392 L752,392 M32,432 L752,432\" stroke=\"#bfccd5\" fill=\"none\" stroke-width=\"1.25\"/>\n    <path d=\"M232 72 V252\" stroke=\"#52606d\" stroke-dasharray=\"8 6\" stroke-width=\"2.5\"/>\n    <g stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n      <g stroke=\"#17293b\" fill=\"#17293b\" fill-opacity=\"0.045\">\n        <path id=\"a\" d=\"M232,112 L152,112 L112,192 L232,192\"/>\n        <path id=\"b\" d=\"M72,272 L192,272 L152,352 L32,352 Z\"/>\n        <path id=\"c\" d=\"M432,192 L432,112 L552,192 Z\"/>\n      </g>\n      <g stroke=\"#0563bc\" fill=\"#0563bc\" fill-opacity=\"0.08\">\n\n\n        <path id=\"c-enlarged\" d=\"M432,392 L432,232 L672,392 Z\"/>\n      </g>\n    </g>\n    <g text-anchor=\"middle\" font-weight=\"600\">\n      <text x=\"174\" y=\"139\">A</text>\n      <text x=\"92\" y=\"299\">B</text>\n      <text x=\"452\" y=\"179\">C</text>\n    </g>\n  </g>\n</svg>", "七6②": "<svg xmlns=\"http://www.w3.org/2000/svg\" lang=\"zh-CN\" viewBox=\"0 0 784 464\" class=\"replay-grid\" role=\"img\" aria-labelledby=\"title desc\">\n  <title id=\"title\">七（6）②　补全条形统计图</title>\n  <desc id=\"desc\">小区这一周产生可回收物10吨、厨余垃圾22吨、有害垃圾1.6吨、其他垃圾6.4吨。蓝色直条为补画答案。</desc>\n  <rect width=\"784\" height=\"464\" fill=\"#fff\"/>\n  <g font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"19\" fill=\"#17293b\">\n    <text x=\"32\" y=\"43\" font-size=\"23\" font-weight=\"600\">七（6）②　小区一周的垃圾数量</text>\n    <rect x=\"538\" y=\"26\" width=\"20\" height=\"17\" fill=\"#425970\"/>\n    <text x=\"570\" y=\"43\">原图</text>\n    <rect x=\"658\" y=\"26\" width=\"20\" height=\"17\" fill=\"#0563bc\"/>\n    <text x=\"690\" y=\"43\" fill=\"#0563bc\">补画</text>\n    <text x=\"32\" y=\"76\">数量（吨）</text>\n    <g text-anchor=\"middle\">\n    <path d=\"M85 398 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"405\">0</text>\n    <path d=\"M85 338 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"345\">5</text>\n    <path d=\"M85 278 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"285\">10</text>\n    <path d=\"M85 218 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"225\">15</text>\n    <path d=\"M85 158 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"165\">20</text>\n    <path d=\"M85 98 H730\" stroke=\"#bccbd5\" stroke-dasharray=\"5 5\"/>\n    <text x=\"64\" y=\"105\">25</text>\n    <g fill=\"#0563bc\">\n      <rect x=\"136\" y=\"278\" width=\"68\" height=\"120\" rx=\"1\"/>\n      <text x=\"170\" y=\"269\" font-weight=\"600\">10</text>\n      <text x=\"170\" y=\"430\">可回收物</text>\n    </g>\n    <g fill=\"#425970\">\n      <rect x=\"294\" y=\"134\" width=\"68\" height=\"264\" rx=\"1\"/>\n      <text x=\"328\" y=\"125\" font-weight=\"600\">22</text>\n      <text x=\"328\" y=\"430\">厨余垃圾</text>\n    </g>\n    <g fill=\"#425970\">\n      <rect x=\"452\" y=\"378.8\" width=\"68\" height=\"19.2\" rx=\"1\"/>\n      <text x=\"486\" y=\"369.8\" font-weight=\"600\">1.6</text>\n      <text x=\"486\" y=\"430\">有害垃圾</text>\n    </g>\n    <g fill=\"#425970\">\n      <rect x=\"610\" y=\"321.2\" width=\"68\" height=\"76.8\" rx=\"1\"/>\n      <text x=\"644\" y=\"312.2\" font-weight=\"600\">6.4</text>\n      <text x=\"644\" y=\"430\">其他垃圾</text>\n    </g>\n    </g>\n    <path d=\"M85 88 V398 H741\" stroke=\"#33495c\" stroke-width=\"2\" fill=\"none\"/>\n  </g>\n</svg>"}[id]||'';
 if(c==='hd26'&&id==='四6②'){
  const a=['步行','骑车','公共交通','私家车'];
  return `<svg class="replay-grid" role="img" aria-label="从左到右直条为 80、72、28、20 人，占 40%、36%、14%、10%" viewBox="0 0 360 205"><g font-size="14" text-anchor="middle" fill="#254567">
    ${[0,20,40,60,80].map(n=>`<text x="20" y="${154-n*1.5}">${n}</text><path d="M38 ${150-n*1.5}H350" stroke="#bac8d7"/>`).join('')}
    ${[80,72,28,20].map((n,j)=>{const x=73+78*j;return `<rect x="${x-17}" y="${150-n*1.5}" width="34" height="${n*1.5}" fill="${j===3?'#176a71':'#94bafa'}"/><text x="${x}" y="${145-n*1.5}">${n}</text><text x="${x}" y="171">${a[j]}</text><text x="${x}" y="192">${n/2}%</text>`}).join('')}
   </g></svg><p class="paperline">骑车包括自行车或电动车接送。深色是补画的直条。</p>`;
 }
 if(c==='hd26'&&['四7（1）②','四7（2）'].includes(id)){
  const large=id==='四7（2）',p=large?280:72;
  return `<svg class="replay-grid" role="img" aria-label="两条直径分别为 ${large?'10、2':'2、10'} 厘米" viewBox="0 0 352 302">
   <g stroke="#2262bd" stroke-width="2.1" fill="#e7f1ff"><circle cx="${(20+p)/2}" cy="148" r="${(p-20)/2}"/><circle cx="${(332+p)/2}" cy="148" r="${(332-p)/2}"/></g>
   <path stroke="#16345e" d="M20 148H332${Array.from({length:13},(_,i)=>`M${20+i*26} 144v8`).join('')}"/>
   <g font-size="15" fill="#16345e" text-anchor="middle"><text x="12" y="166">A</text><text x="${p}" y="170">P</text><text x="341" y="166">B</text>
   ${[[20,p],[p,332]].map(([x,y])=>`<circle cx="${(x+y)/2}" cy="148" r="3"/><text x="${(x+y)/2}" y="139">${(y-x)/26} cm</text>`).join('')}</g></svg>`;
 }
 if(c==='tz24'&&id==='四（2）')return `<svg class="replay-grid" viewBox="0 0 340 140" role="img" aria-label="从左往右，上排依次连下排第四、第一、第三、第二个">${[4,1,3,2].map((n,i)=>{
   const x=41+i*86,y=41+(n-1)*86,color=['#1d51b2','#a84216','#106c55','#7546a8'][i];
   return `<g stroke="${color}" stroke-width="2.8" fill="white"><path d="M${x} 35L${y} 105"/><circle cx="${x}" cy="23" r="15"/><circle cx="${y}" cy="117" r="15"/></g><g fill="${color}" text-anchor="middle" font-size="16"><text x="${x}" y="29">${i+1}</text><text x="${y}" y="123">${n}</text></g>`
 }).join('')}</svg>`;
 if(c==='ft22'&&id==='三（21）')return sketchGrid(14,6,[
  ['',[[1,3],[3,3],[1,4]],'#687689'],['',[[5,1],[13,1],[5,5]],'#1669c0']
 ])+'<p class="paperline">灰色是原图。蓝色三角形的底和高各是原来的 4 倍。位置可以不同。</p>';
 if(c==='cy22'&&id.startsWith('21')){
  const [pole,flag]={
   '21①':[[[6,4],[6,8]],[[6,8],[6,6],[9,6]]],
   '21②':[[[1,4],[5,4]],[[5,4],[3,4],[3,1]]],
   '21③':[[[8,1],[8,9]],[[8,9],[8,5],[14,5]]]
  }[id];
  const xy=([x,y])=>[19+21*x,229-21*y];
  return sketchGrid(18,10,[['',[[1,8],[1,6],[4,6]],'#8394ac'],['',flag,'#225aca']])
    .replace('</svg>',`<path d="M40 145V61" stroke="#8394ac" stroke-width="2"/><path d="M${xy(pole[0])}L${xy(pole[1])}" stroke="#225aca" stroke-width="3"/><circle cx="${xy(pole[0])[0]}" cy="${xy(pole[0])[1]}" r="3" fill="#225aca"/><text fill="#405777" x="25" y="161" font-size="14">O</text></svg>`)
    .replace('在方格中按下列坐标连线','灰色为原图，蓝色为作图结果');
 }
 if(c==='cy22'&&id==='26②'||c==='cy17'&&id==='二（14）②'){
  const yr=c==='cy22',values=yr?[120,96,24]:[40,70,84,6],d=yr?1.2:1.65;
  return `<svg class="replay-grid" viewBox="0 0 380 222" role="img" aria-label="补图后各柱高度 ${values.join('、')} 人"><defs><pattern id="shadebar" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#086c5c" stroke-width="1.25"/></pattern></defs><g font-size="14" fill="#123867" text-anchor="middle">
   <text x="30" y="15">人</text>
   ${[0,20,40,60,80,100,...(yr?[120]:[])].map(n=>`<text x="32" y="${189-d*n}">${n}</text><path stroke="#c1cee1" d="M52 ${184-d*n}H367"/>`).join('')}
   ${values.map((n,j)=>{const x=yr?103+104*j:90+77*j;return `<rect x="${x-21}" y="${184-n*d}" width="42" height="${n*d}" stroke="#105578" fill="${(yr?j>0:j===1)?'url(#shadebar)':'#a8c7f9'}"/><text x="${x}" y="${177-n*d}">${n}</text><text x="${x}" y="205">${yr?'ABC'[j]:'第'+(j+1)+'类'}</text>`}).join('')}
   </g></svg>`;
 }
 if(c==='cy24'&&id.startsWith('22'))return sketchGrid(15,10,[id.endsWith('①')?['AB',[[2,1],[8,1]],'#285ac0']:['ABCD',[[2,1],[8,1],[9,4],[3,4]],'#285ac0']]).replace(/<polygon[^>]*\/>/,(line)=>id.endsWith('①')?'':line);
 if(c==='cy24'&&id==='26①')return `<svg class="replay-grid" viewBox="0 0 480 202" role="img" aria-label="停放占74.3%，行驶占25.7%，线路故障补8起">
  <circle cx="92" cy="90" r="69" fill="#daebff"/><path d="M92 90V21A69 69 0 0 1 160.933 93.034Z" fill="#80b6fb"/>
  <g fill="#15365f" font-size="14" text-anchor="middle"><text x="120" y="62">25.7%</text><text x="76" y="114">74.3%</text><text x="90" y="188">行驶占 25.7%</text>
  ${[0,5,10,15,20,25].map(n=>`<text x="202" y="${165-n*5.6}">${n}</text><path stroke="#ccdaee" d="M216 ${160-n*5.6}H471"/>`).join('')}
  ${[23,8,4].map((n,j)=>`<rect x="${239+j*84}" y="${160-n*5.6}" width="38" height="${n*5.6}" fill="${j===1?'#0a8064':'#84b9ff'}"/><text x="${258+j*84}" y="${154-n*5.6}">${n}</text><text x="${258+j*84}" y="186">${['电池故障','线路故障','其他'][j]}</text>`).join('')}</g></svg>`;
 if(c==='cy25'&&id.startsWith('21')){
   return sketchGrid(23,9,[
    ['ABCD',[[1,1],[3,3],[6,3],[4,1]],'#285ac0'],
    ['EFG',[[8,1],[12,1],[8,4]],'#0a7962'],
    [['E′','F′','G′'],[[14,1],[22,1],[14,7]],'#7f42b2']
   ].slice(0,1+'①②③'.indexOf(id.at(-1))));
 }
 if(c==='cy17'&&id.startsWith('五（21）'))return sketchGrid(21,5,[
   ['A',[[1,1],[7,1],[7,3],[1,3]],'#285ac0'],['B',[[9,1],[12,1],[12,2],[9,2]],'#0a7962'],
   ['C',[[13,1],[19,1],[20,3],[14,3]],'#7f42b2']
 ].slice(0,id.endsWith('①')?2:3));
 if(c==='cy17'&&id==='五（24）①')return '<svg class="replay-grid" viewBox="0 0 340 156" role="img" aria-label="小军在小明正北方，竖线长为横线的五分之三"><path d="M72 26V134H252" fill="none" stroke="#245bc7" stroke-width="2.5"/><g fill="#1c447f" font-size="14"><circle cx="72" cy="26" r="4"/><circle cx="72" cy="134" r="4"/><circle cx="252" cy="134" r="4"/><text x="84" y="27">小军家</text><text x="12" y="139">小明家</text><text x="264" y="139">小刚家</text><text x="10" y="85">900 米</text><text x="131" y="123">1500 米</text><text x="252" y="38">↑ 北</text></g></svg>';
 if(c==='mt17'&&id==='四1')return '<pre class="divide" aria-label="竖式，除数变12，被除数变34.2">       2.85\n     ──────\n 12 ）34.20\n      24\n      ──\n      10 2\n       9 6\n      ────\n         60\n         60\n         ──\n          0</pre>';
 if(c==='mt17'&&id==='六')return '<div class="rectangle"><b>5 厘米</b><span>2 厘米</span></div>';
 return '';
}
// Local feedback only. A correct number does not certify the written reasoning.
const replayAnswers={
 'ftOld/一10':['10','厘米',{'5':'5 是一个小正方形的边长。两个并排有多长？'}],
 'ftOld/八1':['46','毫米',{'45':'看十分位，最后才四舍五入。','6.29':'去年是整体，应该比今年大。'}],
 'ftOld/八2':['4200','300',{'3900':'这是两者之差。题目问“各”，要写两个数。'}],
 'ftOld/八3':['1835.1','亿元',{'203.9':'你算出的是省下的投资，还要从原计划里减去它。'}],
 'ftOld/八5':['37','元',{'36':'最后一千米要加收一半的单价。','39':'过了 15 千米，只把最后一段加价。'}],
 'yq23w/二14':['50.24','平方厘米',{'4':'已经求出了半径，还要算面积。','12.56':'半个圆周长是底边，还要乘高。'}],
 'yq23w/五30':['180','元',{'31.76':'27 元是省下的钱，对应 15%。','153':'这是折后价，再加回省下的 27 元。'}],
 'cy22w/五22':['320','平方米',{'160':'你求出了一份。黄瓜占两份。'}],
 'hd24w/五21':['450','克',{'150':'这是 1 份，酸梅膏有 3 份。','1050':'这是水的质量。看清问的是哪一种。'}],
 'hd24w/五22':['60','%',{'160':'这是现在占原来的百分比。先减去原来的 100%。','0.6':'已经算出了小数。框后有百分号，请填百分数前面的数字。'}],
 'fs26w/五24':['40','次',{'240':'这是猫的心跳次数。再看大象是猫的几分之几。'}],
 'ys22w/五30①':['150','人',{'3':'求的是全体人数，应该多于选羽毛球的人数。'}]
};
function replayInput(k){
 const data=replayAnswers[k];
 if(!data)return '';
 if(k!=='ftOld/八2')return entryBox('verify',data[0],data[1]);
 return `<form class="entry pair-answer" autocomplete="off">
   ${['铁路','民航'].map(t=>`<label>${t}<input type="text" inputmode="decimal" maxlength="36" aria-label="${t}，单位万人次">万人次</label>`).join('')}
   <button>核对两个数</button><div class="feedback" role="status"></div></form>`;
}
function wireReplayInput(k,x){
 const f=main.querySelector('.entry');
 if(!f)return;
 const fb=f.querySelector('.feedback'),hint=main.querySelector('.hint'),data=replayAnswers[k];
 f.oninput=()=>{fb.textContent='';fb.className='feedback'};
 f.onsubmit=e=>{
  e.preventDefault();
  const a=Array.from(f.querySelectorAll('input'),el=>el.value.normalize('NFKC').trim());
  const valid=a.map((v,i)=>v.includes('%')&&(data[1]!=='%'||!/^\d+(?:\.\d+)?%$/.test(v))?null:equalNumber(v,data[i]));
  const ok=valid.every(t=>t===true);
  fb.className=ok?'feedback ok':'feedback warn';
  if(ok){hint.open=false;fb.textContent='结果正确。'+x.check;return}
  const note=Object.entries(data[2]).find(([v])=>a.some(t=>equalNumber(t,v)));
  const flip=a.length===2&&a.every((v,i)=>equalNumber(v,data[1-i]));
  fb.textContent=note?.[1]||(flip?'两个数对了，铁路和民航填反了。':valid.some(v=>v==null)?(a.length===2?'两个空都要填数字。':'填数字就好，单位已经写在旁边。'):'先核对第一步，再算一次。');
  hint.open=true;
 };
}
function replay(c,n){
 const p=practicePapers[c],base='#review/'+c;
 const selected=Number(n),x=p.items[selected-1];
 const out=(url,title)=>`<a class="pdf" href="${esc(url)}" rel="noopener" target="_blank">${esc(title)}${external}</a>`;
 const url=page=>p.url+(/\.pdf$/i.test(p.url)&&page?'#page='+page:'');
 if(!x||!/^[1-9]\d?$/.test(n)){
   const secs=new Map();
   p.items.forEach((x,i)=>{
     const s=x.id.match(/^[一二三四五六七八]/)?.[0];
     const head=s?s+' · '+x.kind:x.kind;
     if(!secs.has(head))secs.set(head,[]);
     secs.get(head).push(link(base+'/'+(i+1),`<span><b>${esc(x.id)}</b>　${math(x.query)}${x.verified===false?'<small>条件待核</small>':''}</span>`));
   });
   main.innerHTML=`<section class="narrow focus library replay">${p.term==='winter'?back('#papers/winter','六上期末'):back('#papers','全部真题')}<h1>${esc(p.title)}</h1><div class="tag">${out(p.url,p.term==='clip'?'查看题目来源':'打开原卷')}${p.answer?out(p.answer,p.term==='winter'?'看评分参考':'核对来源'):''}</div><p class="note">${esc(p.info)}</p>${[...secs].map(([k,r])=>'<h2>'+esc(k)+'</h2>'+rows(r)).join('')}</section>`;
   return;
 }
 const mark=x.max!=null?' · '+x.max+' 分':'';
 const bad=x.verified===false;

 main.innerHTML=`<section class="narrow focus replay t${x.topic?.[0]||0}">
   ${back(base,p.title)}
   <h1>${esc(x.id)}　${esc(x.kind)}${mark}</h1>
   <article class="example attempt">
    <div class="tag"><b>题目线索</b>${out(x.url||url(x.page),p.term==='clip'?(x.url&&c==='fs24b'?x.source.split('。')[0]:'查看题目来源'):c==='cy17'?'原卷照片 '+x.page:'看原卷第 '+x.page+' 页')}</div>
    <p class="ask">${math(x.query)}</p>
    <div class="paperline">${bad?'有条件需要核实，先对照原卷。':'对照原卷，在纸上写。缺图或条件时，先打开原卷。'}</div>
    ${replayInput(c+'/'+x.id)}
    <details class="reveal hint"><summary>${x.first?"只看第一步":"这题用哪招"}</summary>${ruleStep(x)}</details>
    <details class="reveal solution"><summary>${bad?'查看能确定的部分':'看卷面写法'}</summary>
     ${x.why?`<p class="pick-why">${math(x.why)}</p>`:''}
     ${work(x.work)}${replayArt(c,x.id)}
     ${x.check?proof('复查',x.check):''}
     ${x.alternative?.length?`<details class="more"><summary>换一种写法</summary>${work(x.alternative)}</details>`:''}
     ${aroundCircles(c+'/'+selected)}${shareExample(c+'/'+selected)}
     <details class="more"><summary>${c.startsWith('cy')||c==='hd26'||c==='hd24w'||c==='dx25w'||c==='cp26w'?'怎么给分':'核对依据'}</summary>
     ${x.note?'<p>'+esc(x.note)+'</p>':''}<p class="paperline">${esc(x.source||'')}${c==='tz24'?'。未见逐题分值。':''}</p>${p.answer?out(p.answer,'查原附答'):''}</details>
    </details>
   </article>
   <div class="pager">${selected>1?`<a class="go" href="${base}/${selected-1}">‹ 上一问</a>`:`<a class="go" href="${base}">选题号</a>`}<a class="go onward" href="${selected<p.items.length?base+'/'+(selected+1):base}">${selected<p.items.length?'下一问':'回到题单'}${arrow}</a></div>
  </section>`;
 wireReplayInput(c+'/'+x.id,x);
}
