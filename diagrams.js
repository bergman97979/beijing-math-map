'use strict';
// Line drawings use the measurements in the cited questions.
const pen='#274971',blue='#2d67cc',orange='#a43d16',sky='#bfd9ff',mint='#a2e4cd',gold='#ffcf67',bg='#eaf2ff';
const draw=(d,fill='none',stroke=pen,w=1.8,attr='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${attr}/>`;
const dot=(x,y,r=3,fill=blue,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
const box=(x,y,w,h,f=sky,s=pen,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.4"/>`;
const txt=(x,y,t,c=pen,size=14,anchor='middle')=>`<text x="${x}" y="${y}" stroke="none" fill="${c}" font-size="${size}" font-weight="600" text-anchor="${anchor}">${t}</text>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=(title,h,body,w=340,cls='plot')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${body}</svg>`;
function sketch(i){
  const signs=[
   box(10,26,80,24,'white',pen,4)+box(10,26,48,24,gold,pen,4)+txt(34,43,'60%',pen,13)+draw('M10 57v5h80v-5')+txt(50,20,'?',pen,22),
   times(5,n=>box(8+n*17,21,16,31,n===4?gold:mint,pen,2))+draw('M9 58v5h66v-5')+txt(82,15,'1',pen,14),
   box(12,15,52,16,mint,pen,3)+box(12,42,77,16,mint,pen,3)+box(64,42,25,16,gold,pen,2)+draw('M64 14v-5h25v5M64 34v5M89 18v21', 'none',pen,1.7)+txt(76,30,'?',pen,17),
   draw('M10 58H90M10 58V13')+draw('M13 48H40V30H64V14H88','none',blue,4)+dot(40,30,5,gold,pen)+dot(64,14,5,gold,pen),
   draw('M20 18H76V57H20Z',sky)+draw('M20 33L76 18V57H20Z','#ffad82')+draw('M20 33H76','none',pen,1.6,'stroke-dasharray="4 4"')+draw('M34 18q-7-15-18 2m-2-7 2 7 7-1'),
   box(7,29,32,26,'#d4c4ff',pen,5)+box(58,29,35,26,gold,pen,5)+txt(23,47,'0.8')+txt(75,47,'12.5',pen,13)+txt(48,48,'×',pen,18)+draw('M24 25Q50 0 75 25')
  ];
  return svg('',73,signs[i],100,'sketch');
}
function grid(nx,ny,make){
  const d=Math.min(26,298/nx),x=a=>21+a*d,y=a=>18+(ny-a)*d,P=(a,b)=>x(a)+' '+y(b);
  const poly=(pts,fill='none',stroke=blue)=>draw('M'+pts.map(p=>P(...p)).join('L')+'Z',fill,stroke,2.1);
  const mark=(a,b,t,dx=0,dy=-5,c=pen)=>dot(x(a),y(b),2.7,c)+txt(x(a)+dx,y(b)+dy,t,c,13);
  const rect=(a,b,w,h,f=sky,s=blue)=>poly([[a,b],[a+w,b],[a+w,b+h],[a,b+h]],f,s);
  const frame=times(nx+1,n=>draw('M'+P(n,0)+'V18','none','#b9cfe6',.8))+times(ny+1,n=>draw('M'+P(0,n)+'H'+x(nx),'none','#b9cfe6',.8));
  return svg('原图用蓝色，作图步骤用橙色',ny*d+41,frame+make({d,x,y,P,poly,mark,rect}),42+nx*d);
}
function gridFig(key,answer){
  if(key==='cp2025/23①'||key==='cp2025/23②'||key==='3.5')return grid(17,13,({d,P,poly,mark})=>{
    const orig=poly([[1,5],[5,5],[1,12]],sky)+mark(1,5,'A',-11,4)+mark(1,12,'C')+mark(5,5,'B',4,-6);
    if(!answer)return orig;
    const other=poly([[10,5],[14,5],[12,12]],'#ffeac6',orange);
    const rotate=poly([[1,5],[1,1],[8,5]],'none',orange)+draw(`M${P(1,5)}H${P(5,5).split(' ')[0]}A${4*d} ${4*d} 0 0 1 ${P(1,1)}Z`,gold,orange)+mark(8,5,'C′',5,-6,orange)+mark(1,1,'B′',0,16,orange);
    return orig+(key==='cp2025/23①'?other:rotate);
  });
  if(key.startsWith('ft2025/27')||['ft2025/28','ft2025/29','3.3'].includes(key))return grid(15,8,({d,P,poly,mark})=>{
    const orig=poly([[1,2],[4,2],[1,5]],sky)+mark(1,2,'A',0,16)+mark(4,2,'B',0,16)+mark(1,5,'C');
    if(key==='ft2025/27①')return orig;
    const big=poly([[8,2],[14,2],[8,8]])+mark(8,2,'A′',0,16)+mark(14,2,'B′',0,16)+mark(8,8,'C′');
    return orig+big+(answer&&key!=='ft2025/27②'?draw(`M${P(14,2)}L${P(8,2)}A${6*d} ${6*d} 0 0 1 ${P(14-Math.SQRT1_2*6,2+Math.SQRT1_2*6)}Z`,gold,orange):'');
  });
  if(key.startsWith('cp2026/23'))return grid(13,8,({rect,mark})=>rect(3,5,3,2)+mark(3,5,'D',-11,7)+mark(3,7,'A')+mark(6,7,'B')+mark(6,5,'C',9,12)+(key.endsWith('①')?rect(9,5,3,2,gold,orange):rect(3,2,2,3,gold,orange)+mark(5,5,'A′',0,16,orange)+mark(3,2,'C′',0,16,orange)+mark(5,2,'B′',0,16,orange)));
  if(key.startsWith('fs2026/22'))return grid(25,8,({poly,rect,mark,x,y})=>{
    const axes=times(26,i=>txt(x(i),y(0)+14,i,pen,9))+times(8,i=>txt(x(0)-11,y(i+1)+3,i+1,pen,10));
    const original=rect(2,5,3,2)+mark(2,7,'A',-6,-5)+mark(5,7,'B',6,-5)+mark(5,5,'C',7,14)+mark(2,5,'D',-7,14);
    const highlight=draw(`M${x(0)} ${y(7)}H${x(2)}V${y(0)}`,'none',orange,1.5,'stroke-dasharray="3 3"');
    return axes+original+(!answer?'':key.endsWith('①')?highlight:key.endsWith('②')?poly([[7,1],[10,1],[7,5]],gold,orange):rect(14,1,6,4,gold,orange));
  });
  if(key.startsWith('fs2025/21'))return grid(13,5,({poly,mark})=>poly([[1,1],[7,1],[1,3]],sky)+mark(1,1,'A',0,15)+mark(7,1,'B',0,15)+mark(1,3,'C')+(key.endsWith('②')?poly([[9,1],[12,1],[9,2]],gold,orange):''));
  if(key.startsWith('sy2026/25①'))return grid(6,9,({poly,mark})=>poly([[1,5],[1,8],[5,5]],sky)+mark(1,5,'A',-11,4)+(key.endsWith('乙')?poly([[1,5],[4,5],[1,1]],gold,orange):''));
  if(key==='sy2026/25②')return grid(14,9,({rect})=>rect(7,4,6,4)+rect(8,1,3,2,gold,orange));
  if(key==='sy2026/25③')return svg('分别以 E、F 为圆心，弧相交于 O',215,draw('M80 31H260L170 187Z',gold,orange)+draw('M80 31H260','none',blue,3)+draw('M135 202A180 180 0 0 0 198 167M205 202A180 180 0 0 1 142 167','none',blue,1.2)+txt(80,22,'E')+txt(260,22,'F')+txt(170,208,'O'));
  if(/^sy2026\/25[③④]/.test(key))return svg('以 EF 为底向下作等边三角形',211,draw('M80 31H260L170 187Z','#ffedc3',orange)+draw('M80 31H260','none',blue,3)+draw('M170 187V6','none',pen,1.3,'stroke-dasharray="5 5"')+txt(80,22,'E')+txt(260,22,'F')+txt(170,204,'O')+txt(150,18,'北')+txt(151,127,'30°')+txt(94,113,'3 cm'));
  return '';
}


function twoCharts(sport,full){
  const names=sport?['篮球','足球','羽毛球','乒乓球']:['电瓶车','私家车','公交车','步行'];
  const counts=sport?[36,30,30,24]:[48,72,24,16],rates=sport?[30,25,25,20]:[30,45,15,10];
  const colors=sport?['#f7b28e','#a1ceff','#bfc2f8',mint]:['#a1ceff','#f7b28e','#bfc2f8',mint];
  const missing=sport?0:1;
  let angle=-Math.PI/2;
  const pie=times(4,i=>{
    const a=angle,b=a+rates[i]*Math.PI/50;angle=b;
    const point=t=>[243+69*Math.cos(t),89+69*Math.sin(t)].join(' ');
    return draw(`M243 89L${point(a)}A69 69 0 0 1 ${point(b)}Z`,colors[i],'#fff',1.6)+txt(243+44*Math.cos((a+b)/2),94+44*Math.sin((a+b)/2),sport&&!full&&i>1?'':i===missing&&!full?'?%':rates[i]+'%',i===missing&&full?orange:pen,13);
  });
  const bars=times(4,i=>{
    const x=i*38+10,h=counts[i]*110/Math.max(...counts),unknown=i===(sport?3:2);
    return (unknown&&!full&&!sport?'':box(x,152-h,23,h,colors[i],'none',2))+txt(x+11,unknown&&!full&&!sport?140:145-h,(unknown&&!full?'?':counts[i]),unknown&&full?orange:pen,14)+txt(x+11,171,names[i],pen,12);
  });
  return svg('条形图和扇形图，同一种颜色代表同一类',218,txt(12,23,'人',pen,12)+draw('M3 33V152H155','none',pen,1.3)+bars+pie+times(4,i=>box(15+i*81,192,12,12,colors[i],'none',2)+txt(32+i*81,203,names[i],pen,13,'start')));
}
function bucket(){
  const vessel=x=>draw(`M${x} 84l100 -50v137h-100Z`,'none',pen,2.2)+box(x+1,85,98,85,sky,'none');
  return svg('沿桶身看截面。蓝色是原有的水，橙色是多装的水',228,
    vessel(27)+vessel(202)+draw('M202 84L302 34V84Z',gold,orange)+draw('M202 84V34H302M127 84h12m-12-50h12m-6 0v50','none',pen,1.3,'stroke-dasharray="4 3"')+
    txt(77,22,'平放')+txt(252,22,'斜放后，沿桶身看')+txt(77,135,'水深 35 cm')+txt(252,135,'原来的水')+txt(158,63,'20 cm',orange,13)+txt(275,76,'多装',orange,13)+txt(77,193,'内径 40 cm')+txt(252,193,'多出半个圆柱',orange)+txt(170,218,'虚线表示补上的另一半',pen,13));
}
function cutCylinder(){
  const ellipse=(y,fill)=>`<ellipse cx="152" cy="${y}" rx="37" ry="10" fill="${fill}" stroke="${pen}" stroke-width="1.7"/>`;
  return svg('将同样的斜切圆柱倒扣拼合，总高二十厘米，直径六厘米',306,
    draw('M115 31H189V271H115Z','#deebff')+ellipse(31,sky)+draw('M115 127L189 175V271A37 10 0 0 1 115 271Z','#ffe0a3')+
    draw('M115 127C122 139 169 173 189 175C182 163 135 129 115 127Z',gold,orange)+
    draw('M101 31H91V271H101M115 31H189M115 127H76M189 175H239M189 271H239','none',pen,1.3,'stroke-dasharray="4 3"')+
    txt(152,15,'6 cm')+txt(48,205,'12 cm')+txt(48,84,'8 cm')+txt(152,87,'补上')+txt(152,220,'原图',orange)+txt(224,107,'12 cm')+txt(224,224,'8 cm')+txt(266,150,'高 20 cm')+txt(152,300,'两个同样大的斜切圆柱'));
}
function gradePie(grade,full=true){
  const a=grade===5? [30,30,24,16]:[17.5,45,25,12.5];
  const names=['创编真实问题','讲述数学故事','研制学习手册','编排数学话剧'];
  const colors=['#ffd7ad',mint,sky,'#decaf9'];
  let angle=0;
  const pie=times(4,i=>{
    const start=angle,end=start-a[i]*Math.PI/50;angle=end;
    const pt=t=>[85+79*Math.cos(t),99+79*Math.sin(t)].join(' ');
    const mid=(start+end)/2;
    if(!full){
      const blank=grade===5?i===1:i===2,hide=blank||(grade===5&&i===3);
      const fill=hide?'#e6ebf4':colors[i];
      const x=85+54*Math.cos(mid),y=99+54*Math.sin(mid);
      const index=grade===5?[0,2,3,1][i]:[0,3,2,1][i];
      return draw(`M85 99L${pt(start)}A79 79 0 0 0 ${pt(end)}Z`,fill,'#fff',2)+
        txt(x,y-3,hide?'？':names[i].slice(0,2),pen,11)+txt(x,y+12,blank?'？%':a[i]+'%',pen,12)+
        box(175,41+33*index,13,13,fill,'none',3)+txt(196,53+33*index,hide?(blank?'类别和占比待填':'类别待填'):names[i],pen,13,'start');
    }
    return draw(`M85 99L${pt(start)}A79 79 0 0 0 ${pt(end)}Z`,colors[i],'#fff',2)+txt(85+51*Math.cos(mid),103+51*Math.sin(mid),a[i]+'%',pen,12)+box(178,41+33*i,13,13,colors[i],'none',3)+txt(199,53+33*i,names[i],pen,14,'start');
  });
  return svg(full?'作品数量按本年级合计求占比':grade===5?'五年级，创编真实问题占30%，研制学习手册占24%，右下角占16%，填写空白的类别和百分比':'六年级，创编真实问题占17.5%，讲述数学故事占45%，编排数学话剧占12.5%，补下方类别和百分比',200,pie+txt(238,22,grade===5?'五年级 · 50 件':'六年级 · 40 件'));
}
function bars(labels,counts,highlight,step){
  const d=160/(Math.ceil(Math.max(...counts)/step)*step);
  return svg('补图后，橙色直条是缺失项',237,
   times(Math.ceil(Math.max(...counts)/step)+1,i=>draw('M35 '+(196-i*step*d)+'H335','none','#c4d5e9',.9)+txt(19,201-i*step*d,i*step,pen,12))+
   draw('M35 28V196H335')+txt(25,18,'人数',pen,12)+
   times(4,i=>box(56+73*i,196-counts[i]*d,32,counts[i]*d,i===highlight?gold:sky,'none',2)+txt(72+73*i,189-counts[i]*d,counts[i],i===highlight?orange:pen)+txt(72+73*i,217,labels[i],pen,13)));
}
function candle(showPoint=true){
  return svg('蜡烛剩余长度和燃烧时间的关系',220,
   times(6,i=>draw(`M43 ${178-30*i}H293M${43+50*i} 28V178`,'none','#c5d2e6',1)+txt(25,182-30*i,i*2,pen,12)+txt(43+i*50,196,i*10,pen,12))+
   draw('M43 23V178H305')+draw('M43 28L293 178','none',blue,2.5)+(showPoint?draw('M43 58H93V178','none',orange,2,'stroke-dasharray="4 4"')+dot(93,58,4,orange):'')+txt(88,15,'剩余长度（厘米）',pen,12)+txt(278,214,'时间（分）',pen,12));
}
function pursuit(){
  return svg('哥哥从 B 出发，沿三条边才能到达 A',213,box(96,27,150,150,'none',pen)+draw('M246 177V27H96V177','none',blue,3)+
    draw('M238 99l8-10 8 10M175 19l-10 8 10 8M88 106l8 10 8-10','none',blue,3)+
    txt(171,15,'90 米')+txt(76,32,'D')+txt(266,32,'C')+txt(77,182,'A')+txt(265,182,'B')+txt(97,206,'弟弟')+txt(246,206,'哥哥')+txt(171,98,'先看这 3 条边',blue)+txt(171,120,'共 270 米',blue));
}

function figure(key,answer){
  if(answer){
    const extra=eastFig(key)||ftDraw(key)||moreFig(key);
    if(extra)return extra;
  }
  if(key==='cp2025/15')return grid(7,6,({poly,mark})=>poly([[2,1],[4,3],[2,5]],sky)+mark(2,1,'A',-11,6)+mark(2,5,'C',-12,4)+mark(4,3,'D',10,4)+mark(1,4,'B')+mark(5,1,'E'));
  if(key==='ft2025/34①')return gradePie(5);
  if(key==='ft2025/34②')return gradePie(6);
  if(key==='fs2025/25②')return bars(['足球','篮球','排球','乒乓球'],[70,38,65,27],2,10);
  if(key==='sy2026/30②')return bars(['重度近视','中度近视','轻度近视','视力正常'],[6,12,18,84],0,10);
  if(key==='sy2026/27')return pursuit();
  if(key==='sy2026/28①'||key==='2.9'&&!answer)return candle();

  const gridKey=key;
  const aliases={'cp2025/13':'4.5','cp2025/14①':'3.8','ft2025/8':'4.6','fs2026/6':'0.8','cp2026/5':'3.4','ft2025/33③':'4.3','cp2025/27②':'2.5','cp2026/26':'2.6','cp2026/27':'4.4','cp2025/16':'5.5'};
  key=aliases[key]||key;
  if((key==='5.0'||key==='1.1')&&!answer||key==='cp2025/28①'||key==='cp2025/28②')return twoCharts(false,key==='cp2025/28②');
  if(key==='cp2026/28①'||key==='cp2026/28②')return twoCharts(true,key==='cp2026/28②');
  if(key==='3.8'&&(!answer||gridKey!==key))return svg('五个正方形中有三个同高的阴影三角形',117,
    times(5,i=>box(10+64*i,19,64,64,'white',pen))+draw('M10 83H74V19ZM138 83H202L74 19ZM202 83H330L288 19Z',sky,blue)+
    (answer?txt(42,104,'1')+txt(170,104,'1')+txt(266,104,'2')+draw('M11 83H73M139 83H201M203 83H329','none',orange,3):''));
  if(key==='4.5')return svg('正方体展开图，有志者事竟成',176,times(6,i=>{
    const x=61+Math.ceil(i/2)*54,y=7+Math.floor(i/2)*54;
    return box(x,y,54,54,answer&&[1,4].includes(i)?gold:'white')+txt(x+27,y+35,'有志者事竟成'[i],pen,22);
  }));
  if(key==='4.6'&&(!answer||gridKey!==key))return svg('左面、上面、右面看到的形状',106,
    [['10','11'],['010','111'],['01','11']].map((g,i)=>times(2,y=>times(g[0].length,x=>g[y][x]==='1'?box([23,128,260][i]+x*28,12+y*28,28,28,sky):''))+txt([51,170,288][i],92,['左面','上面','右面'][i])).join(''));
  if(key==='4.6'&&answer)return svg('每格数字表示这一格积木的高度',120,box(150,9,40,40,gold)+txt(170,35,'2')+times(3,i=>box(110+i*40,49,40,40,sky)+txt(130+i*40,76,'1'))+txt(81,35,'后排')+txt(81,76,'前排')+txt(170,112,'从上面看，每格标出层数'));
  if(key==='5.8'&&!answer){
    const line=(a,color,dy)=>draw('M'+a.map((n,i)=>[27+56*i,165-6*n].join(' ')).join('L'),'none',color,2,dy?'stroke-dasharray="5 4"':'')+a.map((n,i)=>dot(27+56*i,165-6*n,3,color)+(dy?'':txt(27+56*i,156-6*n,n,color))).join('');
    return svg('超市收支变化，收入画实线，支出画虚线',200,txt(35,18,'万元')+draw('M20 30V165H324')+line([6,12,12,9,12,9],orange,true)+line([9,12,9,18,15,21],blue)+times(6,i=>txt(27+56*i,186,(i+1)+'月'))+txt(140,18,'实线为收入',blue)+txt(238,18,'虚线为支出',orange));
  }
  if(key==='3.4'&&(!answer||gridKey!==key))return svg('以教学楼为中心，正北方向顺时针转六十度',156,draw('M99 145V24l-5 8m5-8 5 8M66 129H292M99 129L245 44')+draw('M99 81A48 48 0 0 1 140.57 105','none',orange)+dot(99,129)+dot(245,44)+txt(99,17,'北')+txt(305,134,'东')+txt(56,149,'教学楼')+txt(277,37,'机器人')+txt(137,73,'60°',orange)+txt(214,91,'50 米'));
  if(!answer)return ['3.5','3.3'].includes(key)?gridFig(key,false):'';
  if(key==='4.3')return bucket();
  if(key==='sy2026/29')return cutCylinder();
  if(key==='0.8')return svg('乘法竖式，第二行末位在十位',180,box(136,4,26,168,'#fff0c5','none',4)+txt(149,20,'十',orange)+txt(175,20,'个')+[' 123','× 48',' 984','492 '].map((line,i)=>times(4,j=>txt(97+j*26,[47,75,111,139][i],line[j],i===3?orange:pen,22))).join('')+draw('M77 84H194M77 147H194')+txt(232,109,'× 8')+txt(237,138,'× 40',orange)+txt(149,166,'↑',orange));
  if(key==='1.0')return svg('五份中的三份是三千六百步',107,times(5,i=>box(20+i*60,32,60,35,i<3?mint:bg))+txt(110,22,'3600 步，占 60%')+draw('M20 74v6h300v-6')+txt(170,101,'全天目标 100%'));
  if(key==='2.5')return svg('两人向右跑，快的到五十米处返回，第一次在四十七点五米处相遇',121,draw('M18 50H318v22h-15l5-5m-5 5 5 5','none',blue,3)+draw('M18 89H303l-6-5m6 5-6 5','none',orange,3)+draw('M303 65V95','none',pen,1.3,'stroke-dasharray="3 3"')+txt(34,39,'起点')+txt(286,39,'50 米折返')+txt(150,38,'聪聪 →',blue)+txt(150,80,'明明 →',orange)+txt(257,112,'相遇处 47.5 米'));
  if(key==='2.6')return svg('把路看成二十四份，先修六份',93,times(24,i=>box(14+i*13,31,13,30,i<6?mint:bg))+txt(53,21,'甲先修 6 份')+txt(210,21,'还剩 18 份')+txt(170,86,'合修一天完成 3 ＋ 2 ＝ 5 份'));
  if(key==='4.4')return svg('杯内水位上升两厘米',208,box(131,72,78,130,sky,'none')+box(131,46,78,26,gold,'none')+draw('M131 7V202H209V7M131 72H209M131 46H209')+txt(89,78,'10 cm')+txt(89,51,'12 cm')+txt(267,65,'升高 2 cm',orange)+txt(170,27,'内径 6 cm')+times(30,i=>dot(140+(i%6)*12,194-12*Math.floor(i/6),5,blue)));
  if(key==='5.5')return svg('每次多三个点，两个相邻菱形共用一个点',115,times(3,i=>draw(`M${26+i*96} 47l48-38 48 38-48 38Z`,bg))+times(3,i=>dot(74+96*i,9,5)+dot(74+96*i,85,5))+times(4,i=>dot(26+96*i,47,5,(i===1||i===2)?orange:blue))+txt(170,109,'红色的点只数一次',orange));
  if(key==='fs2026/28②')return svg('四行四列一共十六个圆',235,times(16,i=>box(70+(i%4)*50,9+Math.floor(i/4)*50,50,50,'white')+dot(95+(i%4)*50,34+Math.floor(i/4)*50,25,sky,blue))+txt(170,230,'每小格的边长是 3 厘米'));
  return gridFig(key,answer);
}

// 东城。方格只保留作图用到的区域。蓝色为原图，橙色为答案。
function eastFig(key) {
  const dash='stroke-dasharray="4 4"';
  const tri=(poly,x,y,w,h,accent=true)=>poly([[x,y],[x,y+h],[x+w,y]],accent?gold:sky,accent?orange:blue);
  if(key==='dc2025/五.1①')return grid(14,5,({poly,x,y})=>
    tri(poly,3,1,3,3,false)+tri(poly,9,1,3,3)+txt(x(3.85),y(1.65),'A')+txt(x(9.85),y(1.65),'B',orange)+
    draw(`M${x(3)} ${y(4.55)}H${x(9)}l-6-4m6 4-6 4`,'none',orange)+txt(x(6),y(4.55)-7,'向右 6 格',orange,13));
  if(key==='dc2025/五.1②')return grid(14,8,({poly,x,y})=>
    tri(poly,1,4,3,3,false)+tri(poly,7,1,6,6)+txt(x(1.8),y(4.62),'A')+txt(x(8.7),y(2.5),'C',orange,18)+
    txt(x(5.9),y(4),'6 格',orange)+txt(x(10),y(.2),'6 格',orange));
  if(key==='dc2024/六.1')return grid(8,5,({poly,mark})=>
    tri(poly,4,1,2,3,false)+poly([[4,1],[1,1],[4,3]],gold,orange)+
    mark(4,1,'O',0,19)+mark(4,4,'A',12,4)+mark(6,1,'B',12,4)+
    mark(1,1,'A′',-10,16,orange)+mark(4,3,'B′',-13,-6,orange));
  if(key==='dc2024/六.2①')return grid(11,8,({poly,mark,x,y})=>
    tri(poly,1,5,2,3,false)+mark(1,5,'O',-9,13)+mark(1,8,'A')+mark(3,5,'B',8,14)+
    tri(poly,6,1,4,6)+txt(x(5.15),y(4),'6 格',orange)+txt(x(8),y(.25),'4 格',orange));
  if(key==='dc2024/六.2②')return grid(11,11,({rect,x,y})=>
    rect(1,4,9,6)+rect(4,1,3,2,gold,orange)+txt(x(5.5),y(7)+5,'9 格 × 6 格')+txt(x(5.5),y(2)+5,'3 × 2',orange));
  if(key.startsWith('dc2025/五.2')){
    const route=key.endsWith('②'),R=48,cx=69,cy=67,sy=cy+R;
    const theta=20*Math.PI/180;
    const ax=cx+72*Math.cos(theta),ay=sy+72*Math.sin(theta);
    const arcX=cx+33*Math.cos(theta),arcY=sy+33*Math.sin(theta);
    const map=dot(cx,cy,R,bg,blue)+dot(cx,cy)+dot(cx,sy)+dot(cx+R,cy)+txt(cx,cy-17,'体育馆')+
      txt(cx+R+23,cy+5,'东门')+txt(cx-25,sy+13,'南门')+
      draw('M302 69V27l-5 7m5-7 5 7')+txt(302,19,'北')+
      draw('M183 57v6h24v-6')+txt(183,50,'0',pen,12)+txt(217,50,'20 米',pen,12);
    const length=draw('M69 67H117','none',orange,2.5)+dot(93,67,2.5,orange)+txt(93,86,'40 米',orange,13);
    const path=draw(`M${cx} ${sy}H220`,'none',pen,1.3,dash)+txt(233,sy+4,'东',pen,12)+
      draw(`M${cx+33} ${sy}A33 33 0 0 1 ${arcX} ${arcY}`,'none',orange,1.5)+
      draw(`M${cx} ${sy}L${ax} ${ay}h120`,'none',orange,2.6)+
      dot(ax,ay,3.5,orange)+dot(ax+120,ay,3.5,orange)+
      txt(122,sy-6,'20°',orange)+txt(95,sy+34,'60 米',orange)+txt(ax,ay+19,'A')+txt(ax+60,ay-7,'100 米',orange)+txt(ax+122,ay+19,'一号餐厅');
    return svg(route?'从南门沿东偏南 20 度方向走 60 米，再向东走 100 米':'图上半径是比例尺中 20 米线段的两倍',route?175:144,map+(route?path:length));
  }
  // All slices start at the top. Each percentage sets its true angular size.
  function pie(x,y,r,values,labels,colors){
    let a=-Math.PI/2;
    return values.map((pct,i)=>{
      const b=a+pct*Math.PI/50;
      const point=angle=>(x+r*Math.cos(angle))+' '+(y+r*Math.sin(angle));
      const wedge=draw(`M${x} ${y}L${point(a)}A${r} ${r} 0 ${pct>50?1:0} 1 ${point(b)}Z`,colors[i],'#fff',1.5);
      const mid=(a+b)/2;
      a=b;
      const d=pct>50?r*.38:pct>=30?r*.54:r*.70;
      const tx=x+d*Math.cos(mid),ty=y+d*Math.sin(mid);
      return wedge+txt(tx,ty-3,labels[i],pen,pct<=10?12:13)+txt(tx,ty+13,pct+'%',colors[i]===gold?orange:pen,13);
    }).join('');
  }
  if(key==='dc2025/六.6②'){
    const labels=['步行','公交车','自行车','私家车','打车'];
    const bars=times(8,i=>draw('M32 '+(158-20*i)+'H332','none','#c3d8ee',1)+txt(17,162-20*i,10*i,pen,12))+
      draw('M32 11V158H332')+txt(48,13,'人数',pen,12)+
      [30,60,30,18,12].map((n,i)=>{
        const known=i!==2&&i!==3,x=62+i*60;
        return box(x-15,158-2*n,30,2*n,known?sky:gold,'none',1)+txt(x,152-2*n,n,known?pen:orange)+txt(x,177,labels[i],pen,13);
      }).join('');
    return svg('补齐骑自行车 30 人、开私家车 18 人，开私家车占 12%',420,bars+
      pie(170,304,108,[20,40,20,12,8],labels,[sky,mint,'#dad0ff',gold,'#ffdfd3']));
  }
  if(key==='dc2024/七.6①'){
    const curve=draw('M30 23V123H305M30 52H50V123M190 52V123','none',pen,1.3,dash)+
      draw('M30 25V123H310')+draw('M30 123L50 52H190L230 123','none',blue,2.5)+
      txt(66,16,'离家距离（千米）',pen,12)+txt(18,57,'8')+
      txt(26,140,'0',pen,12)+txt(50,140,'15',pen,12)+txt(190,140,'120',pen,12)+txt(230,140,'150',orange,12)+txt(288,155,'时间（分）',pen,12)+
      txt(120,45,'看书 105 分钟',orange,13)+txt(257,95,'公交 30 分钟',orange,13);
    return svg('地铁占 10%，看书占 70%，公交车占 20%',378,curve+pie(170,265,104,[10,70,20],['地铁','看书','公交车'],[sky,mint,gold]));
  }
  if(key.startsWith('dc2024/二.8')){
    return svg('十厘米的长由五个相同的半径组成',175,box(35,39,270,108,'white')+
      dot(89,93,54,sky,blue)+dot(197,93,54,bg,blue)+draw('M305 39A54 54 0 0 0 305 147Z',bg,blue)+
      draw('M35 30v-6h270v6')+txt(170,17,'10 厘米')+txt(89,69,'甲')+
      draw('M35 93H305','none',orange,2)+
      times(6,i=>dot(35+i*54,93,2.5,orange))+times(5,i=>txt(62+i*54,112,'2',orange))+
      txt(170,167,'每个半径都是 2 厘米',orange));
  }
  if(key==='dc2025/六.4'){
    return svg('外直径 10 厘米，内直径 8 厘米，套管长 100 厘米',181,
      dot(96,85,75,sky,blue)+dot(96,85,60,'white',blue)+dot(96,85)+
      draw('M96 85H156','none',orange,2.3)+txt(122,76,'4 cm',orange,13)+
      draw('M96 85V160','none',blue,2.3)+txt(122,128,'5 cm',blue,13)+
      txt(246,60,'蓝色圆环是用料')+txt(246,98,'外半径 5 厘米')+txt(246,124,'内半径 4 厘米'));
  }
  return '';
}


function ftDraw(key){
  const dash='stroke-dasharray="4 3"';
  if(/^ft2024\/四\.27[①②]$/.test(key))return grid(14,5,({x,y,P,poly,d})=>{
    const arc=key.endsWith('②');
    const small=poly([[1,3],[2,4],[4,4],[4,3]],sky);
    const big=poly([[4,1],[7,4],[13,4],[13,1]],'none',orange);
    const labels=txt(x(10),y(4)-7,'6 格',orange,13)+txt(x(8.5),y(1)+17,'9 格',orange,13)+txt(x(13)+20,y(2.5)+5,'3 格',orange,13);
    if(!arc)return small+big+labels;
    const sector=draw(`M${P(13,1)}L${P(10,1)}A${3*d} ${3*d} 0 0 1 ${P(13,4)}Z`,gold,orange,2.3);
    const corner=draw(`M${P(12.6,1)}v${-0.4*d}h${0.4*d}`,'none',orange,1.5);
    return small+big+sector+corner+dot(x(13),y(1),3.5,orange)+txt(x(13),y(1)+17,'圆心',orange,13)+
      txt(x(11.5),y(1)-8,'3 格',orange,13)+txt(x(13)+20,y(2.5)+5,'3 格',orange,13);
  });
  if(/^ft2023\/七\.34[①②]$/.test(key))return grid(14,9,({x,y,d,poly,P})=>{
    const original=poly([[1,5],[1,7],[3,5]],sky);
    const big=poly([[9,4],[9,8],[13,4]],'none',orange)+draw(`M${P(9,4.4)}h${.4*d}v${.4*d}`,'none',orange,1.4);
    const levels=txt(x(9)-20,y(6)+4,'4 格',orange,13)+txt(x(11),y(4)+18,'4 格',orange,13);
    if(key.endsWith('①'))return original+big+levels;
    return original+draw(`M${P(5,4)}a${4*d} ${4*d} 0 1 0 ${8*d} 0a${4*d} ${4*d} 0 1 0 ${-8*d} 0Z`,'none',orange,2.4)+
      big+levels+dot(x(9),y(4),3.6,orange)+txt(x(9)-20,y(4)+18,'圆心',orange,13);
  });
  if(/^dx2023\/四\.24[①②③]$/.test(key))return grid(23,8,({x,y,P,poly})=>{
    const given=draw(`M${P(3,6)}L${P(1,2)}L${P(9,2)}`,'none',blue,2.4);
    const added=draw(`M${P(3,6)}L${P(11,6)}L${P(9,2)}`,'none',orange,2.4);
    const base=txt(x(5),y(2)+18,'8 格',pen,13);
    if(key.endsWith('①'))return given+added+base;
    if(key.endsWith('②'))return given+added+base+
      draw(`M${P(3,6)}L${P(3,2)}`,'none',orange,1.5,dash)+draw(`M${P(3,2)}v-7h7v7`,'none',orange,1.4)+
      txt(x(3)+8,y(4)+4,'高 4 格',orange,13,'start');
    return given+added+base+poly([[15,2],[16,4],[20,4],[19,2]],gold,orange)+txt(x(17),y(2)+18,'4 格',orange,13);
  });
  if(/^my2023\/四\.24[①②③]$/.test(key))return grid(12,5,({x,y,P,poly,mark})=>{
    const ticks=times(13,i=>txt(x(i),y(0)+17,i,pen,12))+times(5,i=>txt(x(0)-12,y(i+1)+4,i+1,pen,12));
    const first=poly([[0,1],[4,1],[0,3]],sky)+mark(0,1,'A',-1,16)+mark(4,1,'B',0,16)+mark(0,3,'C',2,-7);
    if(key.endsWith('①'))return ticks+first;
    const moved=poly([[5,1],[9,1],[5,3]],'none',orange)+mark(5,1,'A′',0,16,orange)+mark(9,1,'B′',0,16,orange)+mark(5,3,'C′',2,-7,orange);
    if(key.endsWith('②'))return ticks+first+moved+
      draw(`M${P(0,4.3)}L${P(5,4.3)}l-7-4m7 4-7 4`,'none',orange,1.7)+txt(x(2.5),y(4.3)-7,'向右 5 格',orange,13);
    return ticks+first+moved+poly([[10,1],[12,1],[10,2]],gold,orange)+txt(x(11),y(2)-8,'1∶2',orange,13);
  });
  if(key==='ft2024/六.33①'||key==='dx2023/四.30②'){
    const ft=key==='ft2024/六.33①';
    const title=ft?'春峰小学学生最喜欢的实践活动场馆统计图':'六年级学生数学学习自信心情况统计图';
    const names=ft?['博物馆类','科技馆类','游艺场馆类','其它场馆']:['自信心较低','自信心低','自信心高','自信心较高'];
    const rates=ft?[15,47,27.5,10.5]:[12,3,45,40];
    const colors=ft?[sky,gold,mint,'#d8c7ff']:[mint,sky,'#d8cbff','#ffdeac'];
    let a=-Math.PI/2;
    const pt=(t,r)=>[89+r*Math.cos(t),137+r*Math.sin(t)].join(' ');
    const pie=times(4,i=>{
      const b=a+rates[i]*Math.PI/50,mid=(a+b)/2,row=82+i*37;
      const sector=draw(`M89 137L${pt(a,82)}A82 82 0 0 1 ${pt(b,82)}Z`,colors[i],'#fff',1.5);
      a=b;
      const value=rates[i]+'%';
      const onPie=rates[i]<5?draw(`M${pt(mid,72)}L${pt(mid,99)}`,'none',pen,1.3)+txt(170,68,value,pen,12):
        txt(89+54*Math.cos(mid),141+54*Math.sin(mid),value,pen,13);
      return sector+onPie+box(186,row-11,13,13,colors[i],'none',2)+txt(206,row,names[i],pen,14,'start')+
        txt(334,row,value,(ft?i>0:i%2===0)?orange:pen,14,'end');
    });
    return svg(title+'。'+names.map((s,i)=>s+rates[i]+'%').join('，'),230,
      txt(170,21,title,pen,14)+txt(170,42,ft?'2024 年春季学期 · 共 400 人':'2023 年 1 月 · 共 500 人',pen,13)+pie);
  }
  if(key==='dx2023/四.30③'){
    const counts=[15,60,200,225],labels=['自信心低','自信心较低','自信心较高','自信心高'];
    const axis=times(6,i=>draw(`M35 ${206-i*32}H334`,'none','#b9cfe6',1)+txt(18,210-i*32,i*50,pen,12))+
      txt(20,29,'人数',pen,12)+draw('M35 35V206H334','none',pen,1.5);
    const cols=times(4,i=>{
      const cx=72+74*i,h=counts[i]*32/50,added=i===1||i===2;
      return box(cx-16,206-h,32,h,added?gold:sky,'none')+txt(cx,200-h,counts[i],added?orange:pen)+txt(cx,226,labels[i],pen,13);
    });
    return svg('补上自信心较低的 60 人和较高的 200 人',240,
      txt(184,20,'六年级学生数学学习自信心情况统计图',pen,14)+axis+cols);
  }
  return '';
}

function moreFig(key){
  if(key==='sy2025/一.8')return svg('徵管有三份，商管只有两份',114,
    txt(31,32,'徵')+txt(31,79,'商')+
    times(3,i=>box(53+i*72,10,72,32,sky,blue)+txt(89+i*72,32,'1 份'))+
    times(2,i=>box(53+i*72,57,72,32,mint,blue)+txt(89+i*72,79,'1 份'))+
    draw('M197 57H269V89H197','none',orange,1.5,'stroke-dasharray="5 4"')+txt(233,79,'短 1 份',orange));
  if(key==='sy2025/四.25②')return svg('从 B 向北偏西三十度，作图长度一点五厘米',208,
    draw('M189 170V20M183 30L189 20L195 30','none',pen,1.5,'stroke-dasharray="4 4"')+
    draw('M89 170H189','none',blue,2.8)+draw('M189 170L114 40.096','none',orange,2.8)+
    draw('M189 125 A45 45 0 0 0 166.5 131.03','none',blue,1.6)+txt(180,115,'30°',blue,13)+
    dot(89,170)+dot(189,170)+dot(114,40,3.5,orange)+txt(89,190,'A')+txt(189,190,'B')+txt(106,30,'C',orange)+
    txt(210,24,'北')+txt(139,189,'1 厘米')+txt(88,106,'1.5 厘米',orange)+txt(265,162,'示意图',pen,12)+txt(265,181,'请在原卷上量',pen,12));
  if(key==='pg2025/一.10')return svg('蓝色大三角形去掉橙色角，剩余面积为阴影',205,
    box(38,45,120,120,'white',blue)+box(158,21,144,144,'white',blue)+
    draw('M38 165H158A144 144 0 0 0 302 21Z',sky,blue,2)+
    draw('M158 165A144 144 0 0 0 302 21V165Z','#ffe5b8',orange,2)+
    draw('M158 21V165','none',pen,1.3,'stroke-dasharray="4 4"')+dot(158,21)+
    txt(98,186,'5 厘米')+txt(230,186,'6 厘米')+txt(268,149,'扣掉',orange)+txt(156,132,'保留',pen,14,'end'));
  if(key==='pg2025/三.16(4)')return svg('压路机不变，推土机增加一份',150,
    txt(31,33,'原来')+txt(31,84,'现在')+times(2,n=>times(8+n,i=>{
      const x=82-27*n+i*27, f=i<5?sky:(i===5&&n?gold:mint);
      return box(x,12+51*n,27,31,f,pen);
    }))+txt(154,33,'推土机 5 份')+txt(257,33,'压路机')+txt(257,84,'3 份')+txt(121,84,'原有 5 份')+
    draw('M208.5 95V111','none',orange,1.5)+txt(208.5,129,'多 1 份，正好 6 辆',orange));
  if(key==='pg2025/三.14(4)')return svg('两次分别扩建，新增面积都是四百五十平方米',145,
    times(2,i=>box(16+i*171,38,103,78,'white',blue))+
    box(119,38,22,78,gold,orange)+box(187,16,103,22,mint,blue)+
    txt(130,29,'5 米',orange)+txt(316,32,'5 米',blue)+
    txt(68,80,'原来的高')+txt(240,80,'原来的底')+
    txt(79,137,'只加长底')+txt(239,137,'只加高'));
  if(key==='sy2025/四.28①')return svg('十七分钟还差五千卡，十八分钟达到要求',124,
    draw('M25 70H315','none',pen,2)+draw('M134 25V93','none',orange,2,'stroke-dasharray="4 4"')+
    dot(57,70,5,blue)+dot(134,70,4,orange)+dot(288,70,5,blue)+txt(57,48,'795')+txt(288,48,'810')+
    txt(134,18,'至少 800',orange)+txt(57,107,'17 分钟')+txt(288,107,'18 分钟'));
  if(key==='dx2023/四.27'||key==='fs2026/19'){
    const spill=key==='fs2026/19';
    return svg('蓝色为原有水量，黄色为物体排开的缸内水量',164,
      box(42,86,132,63,sky,blue)+box(42,spill?18:49,132,spill?68:37,gold,orange)+
      draw('M42 18V149H174V18','none',pen,2.6)+txt(108,120,spill?'原深 2.5 分米':'原深 8 厘米')+
      txt(108,spill?56:73,spill?'1.5 分米':'4 厘米',orange)+
      draw('M186 18V149M181 18H191M181 149H191')+txt(257,103,spill?'缸高 4 分米':'缸高 15 厘米')+
      (spill?draw('M164 18Q205 8 212 45','none',blue,3)+txt(268,48,'另溢出 2 升',blue):txt(257,49,'水面没到缸口',blue)));
  }
  if(key==='ft2024/五.32②')return svg('两块一样大的斜底泳池拼成长方体',160,
    box(54,30,232,98,'white',pen)+draw('M54 30H286V84.45L54 73.55Z',sky,blue)+
    draw('M54 73.55L286 84.45V128H54Z','#ffedc6',orange)+txt(170,58,'原来的水')+
    txt(170,107,'倒过来拼上')+txt(26,55,'1.2 米',blue,12)+txt(312,60,'1.5 米',blue,12)+txt(170,149,'两边拼出的总高都是 2.7 米'));
  if(key==='my2023/五.28②')return svg('游十五次，两种卡的总价相同',136,
    box(80,16,234,32,sky,blue)+box(80,68,124.8,32,gold,orange)+box(204.8,68,109.2,32,mint,blue)+
    txt(42,38,'单次卡')+txt(42,90,'会员卡')+txt(197,38,'30 × 15 ＝ 450 元')+
    txt(142,90,'会费 240 元')+txt(259,90,'14 × 15 元')+txt(197,125,'每次少付 16 元，15 次省回会费'));
  if(key==='pg2025/三.17')return svg('两人走同一段路，五小时中每小时少走的合起来等于原速一小时走的路',146,
    txt(24,36,'李')+txt(24,94,'方')+
    times(4,i=>box(43+56*i,15,56,31,sky,blue)+txt(71+56*i,36,'1 时',blue,12))+
    times(5,i=>box(43+44.8*i,72,44.8,31,mint,blue)+txt(65.4+44.8*i,93,'1 时',pen,12))+
    draw('M267 11V110','none',orange,1.6,'stroke-dasharray="4 4"')+
    txt(300,64,'中点',orange)+txt(160,131,'骑的时间不同，路程相等'));
  return '';
}

function shunyiGrid(){
  return grid(21,12,({x,y,poly,rect,mark,P})=>
   times(22,i=>txt(x(i),y(0)+15,i,pen,10))+times(12,i=>txt(x(0)-11,y(i+1)+4,i+1,pen,10))+
   poly([[1,5],[1,8],[5,5]],bg)+mark(1,5,'A',-7,13)+rect(7,4,6,4,bg,blue)+
   draw('M'+P(18,10)+'H'+x(21),'none',blue,3)+mark(18,10,'E',-3,-6)+mark(21,10,'F',0,-6)+
   draw('M'+P(16,8)+'V'+y(10)+'l-4 6m4-6 4 6','none',pen,1.6)+txt(x(16),y(10)-6,'北',pen,12));
}

// 只按整题号匹配。题图中只画原卷给出的线、点和标注。
function extraPrompt(key){
  const sketch=(title,h,body)=>svg(title,h,'<title>'+title+'</title>'+body);
  function paperGrid(title,nx,ny,make,axes=false){
    const art=grid(nx,ny,g=>{
      const {x,y,P}=g;
      const ticks=axes?
        draw('M'+P(0,ny)+'V'+y(0)+'H'+x(nx),'none',pen,1.35)+
        times(nx+1,i=>txt(x(i),y(0)+16,i,pen,12))+
        times(ny,i=>txt(x(0)-11,y(i+1)+4,i+1,pen,12)):'';
      return ticks+make(g);
    });
    return art.replace(/aria-label="[^"]*">/,'aria-label="'+title+'"><title>'+title+'</title>');
  }
  if(key==='dc2025/5-1')return paperGrid('方格示意图，左上方是三角形 A',29,10,({x,y,poly})=>
    poly([[3,6],[3,9],[6,6]],'none')+txt(x(3.85),y(6.55),'A',pen,12));
  if(key==='dc2024/6-1'||key==='dc2024/6-2')return paperGrid('方格示意图，左边是三角形 AOB，右边是长方形',24,12,({rect,poly,mark})=>
    poly([[4,8],[4,11],[6,8]])+mark(4,11,'A',-9,-4)+mark(4,8,'O',-9,13)+mark(6,8,'B',9,13)+
    rect(13,5,9,6,'none'));
  if(key==='dx2023/24')return paperGrid('方格示意图，两条线段共用左下端点',23,8,({P})=>
    draw('M'+P(3,6)+'L'+P(1,2)+'L'+P(9,2),'none',blue,2.5));
  if(key==='ft2024/27')return paperGrid('方格示意图，左上方是直角梯形',14,5,({poly})=>
    poly([[1,3],[2,4],[4,4],[4,3]]));
  if(key==='ft2023/34')return paperGrid('方格示意图，左上方是直角三角形',14,9,({poly})=>
    poly([[1,5],[1,7],[3,5]]));
  if(key==='cp2026/23')return paperGrid('方格示意图，长方形 ABCD',16,8,({rect,mark})=>
    rect(3,5,3,2,'none')+mark(3,7,'A',-9,-4)+mark(6,7,'B',9,-4)+mark(6,5,'C',9,14)+mark(3,5,'D',-9,14),true);
  if(key==='ft2025/27'||key==='fs2025/21'){
    const ft=key==='ft2025/27',row=ft?2:3,end=ft?4:7;
    return paperGrid('方格示意图，已给出线段 AB',ft?15:22,ft?8:7,({P,mark})=>
      draw('M'+P(1,row)+'L'+P(end,row),'none',blue,2.5)+mark(1,row,'A',-4,15)+mark(end,row,'B',4,15),ft);
  }
  if(key==='my2023/24')return paperGrid('方格示意图，纵轴上标有 A 点',12,5,({mark})=>
    mark(0,1,'A（0，1）',34,-5),true);

  const north=(x,y)=>draw('M'+x+' '+(y+40)+'v-30l-5 8m5-8 5 8')+txt(x,y,'北');
  const scale=(x,y,d,s)=>draw('M'+x+' '+y+'v6h'+d+'v-6')+txt(x+d/2,y-6,s,pen,13);
  if(key==='dc2025/5-2')return sketch('体育馆平面示意图，东门、南门和比例尺',193,
    box(8,7,324,154,'none','#b9cfe6',3)+dot(67,62,48,bg,blue)+dot(67,62)+txt(67,46,'体育馆')+
    dot(115,62)+txt(139,67,'东门')+dot(67,110)+txt(67,130,'南门')+north(302,28)+
    scale(286,143,24,'20 米')+txt(170,184,'示意图，量长度和画路线请用原卷。',pen,13));
  if(key==='ft2023/32'||key==='ft2023/33')return sketch('北京丰台站、北京西站和北京南站的位置示意图',232,
    box(9,6,322,193,bg,'#b9cfe6',4)+north(302,30)+scale(257,175,45,'2 千米')+
    draw('M49 168L263 120','none',blue,2)+dot(49,168,4)+dot(107,20,4)+dot(263,120,4)+
    txt(57,189,'北京丰台站')+txt(118,25,'北京西站',pen,14,'start')+txt(264,109,'北京南站')+
    txt(170,221,'示意图，量角和量长度请用原卷。',pen,13));
  if(key==='fs2025/22'){
    const X=(r,a)=>170+r*Math.cos(a),Y=(r,a)=>133-r*Math.sin(a);
    const ticks=times(36,i=>{
      const a=i*Math.PI/18;
      return draw('M'+X(93,a)+' '+Y(93,a)+'L'+X(99,a)+' '+Y(99,a),'none',pen,1.3)+
        (i>0&&i<9?txt(X(113,a),Y(113,a)+4,i*10,pen,12):'');
    });
    const p=69*Math.SQRT1_2;
    return sketch('本船 O 与失联船 P 的方位示意图，正上方为北，正右方为东',272,
      dot(170,133,99,'white',pen)+ticks+draw('M170 25V241M62 133H278','none',pen,1.5)+
      txt(170,18,'北')+txt(293,138,'东')+scale(16,41,46,'100 海里')+
      draw('M170 133l'+p+' -'+p,'none',blue,2.6)+dot(170,133)+dot(170+p,133-p,4)+
      txt(157,151,'O')+txt(170+p+12,133-p+9,'P',blue)+
      txt(170,261,'示意图，读角度请看原卷。',pen,13));
  }
  if(key==='sy2026/29')return sketch('斜切圆柱示意图，左边高 12 厘米，右边高 8 厘米，底面直径 6 厘米',238,
    draw('M128 20L212 76V188A42 11 0 0 1 128 188Z',bg,blue)+
    draw('M128 20C128 36 212 92 212 76C212 60 128 4 128 20Z',sky,blue)+
    draw('M128 188A42 11 0 0 1 212 188','none',blue,1.4,'stroke-dasharray="4 3"')+
    draw('M120 20H108V188H120M220 76H232V188H220M128 205V211H212V205','none',pen,1.4)+
    txt(76,109,'12 厘米')+txt(261,137,'8 厘米')+txt(170,230,'6 厘米'));
  if(key==='ft2023/31')return sketch('蔬菜大棚示意图，蓝色部分是覆盖拱形棚顶的塑料膜',166,
    draw('M68 67L245 18C276 11 300 42 300 100L123 149C123 91 99 60 68 67Z',sky,blue)+
    times(3,i=>draw('M'+(68+44.25*(i+1))+' '+(67-12.25*(i+1))+'c31 -7 55 24 55 82','none',blue,1.2))+
    draw('M18 134C20 95 40 73 68 67C99 60 123 91 123 149Z','white',pen)+
    draw('M49 138V103H84V144M66 104V140','none',pen,1.5)+
    box(174,60,62,24,'white','none',5)+txt(205,77,'塑料膜'));
  return '';
}

// 题干用的图。只显示原卷给出的数，缺项在图和读屏文字中都保留为空。
function extraCharts(key){
  const colors=[sky,mint,'#ffdeac','#d8cbff','#ffc8c1'];
  const line='#b8cde3',dash='stroke-dasharray="3 3"';
  const chart=(title,height,body)=>svg(title,height,'<title>'+title+'</title>'+body);
  const group=(y,body)=>'<g transform="translate(0 '+y+')">'+body+'</g>';
  // 只有成绩图断开了纵轴，按原图省略 0 到 50 之间的刻度。
  function columns(title,names,values,step,top,scores=false){
    const base=188,offset=scores?40:0,scale=144/(top-offset);
    const y=n=>base-(n-offset)*scale;
    const grid=times((top-offset)/step,i=>{
      const tick=offset+step*(i+1);
      return draw('M34 '+y(tick)+'H334','none',line,1,dash)+txt(28,y(tick)+5,tick,pen,13,'end');
    });
    const axes=draw(scores?'M34 35V171l4 4-8 5 4 4V188H334':'M34 35V188H334','none',pen,1.5)+txt(28,193,0,pen,13,'end');
    const bars=times(names.length,i=>{
      const x=34+300*(i+.5)/names.length,n=values[i];
      const bar=n==null?txt(x,180,'？',blue,16):box(x-16,y(n),32,base-y(n),colors[i],pen,1)+txt(x,y(n)-6,n,pen,15);
      return bar+txt(x,209,names[i],pen,names.length===5?13:14);
    });
    return txt(6,19,title,pen,16,'start')+txt(331,19,scores?'单位：分':'单位：人',pen,13,'end')+grid+axes+bars;
  }
  // 扇形大小沿用原图。图例中的文字独立给出，避免自动填出待求百分比。
  function disk(x,y,r,sizes,order,start=-90,marks=false){
    let a=start*Math.PI/180;
    const point=t=>[x+r*Math.cos(t),y+r*Math.sin(t)].join(' ');
    const pieces=times(sizes.length,i=>{
      const b=a+sizes[i]*Math.PI/50;
      const d='M'+x+' '+y+'L'+point(a)+'A'+r+' '+r+' 0 '+(sizes[i]>50?1:0)+' 1 '+point(b)+'Z';
      a=b;
      return draw(d,marks?(i%2?'white':sky):colors[order[i]],pen,1.35);
    });
    if(!marks)return pieces;
    return pieces+times(10,i=>{
      const t=(i/5-.5)*Math.PI;
      return draw('M'+x+' '+y+'L'+point(t),'none','#8ca9c6',.85,dash)+dot(x+r*Math.cos(t),y+r*Math.sin(t),2.5,pen);
    })+dot(x,y,2.5,pen);
  }
  function shares(title,names,labels,sizes,order,start){
    const legend=times(names.length,i=>{
      const y=113+(i-(names.length-1)/2)*33;
      return box(181,y-12,15,15,colors[i],pen,3)+txt(204,y+1,names[i],pen,14,'start')+
        txt(333,y+1,labels[i],labels[i]==='？%'?blue:pen,15,'end');
    });
    return txt(6,17,title,pen,16,'start')+disk(86,109,79,sizes,order,start)+legend;
  }
  if(key==='dc2024/7-6'){
    const lineChart=txt(6,18,'图 1　离家距离（千米）',pen,16,'start')+
      draw('M31 35V126H326M27 42L31 35L35 42M319 122L326 126L319 130','none',pen,1.6)+
      draw('M31 53H55V126M223 53V126','none',pen,1.1,dash)+
      draw('M31 126L55 53H223L271 126','none',blue,2.8)+
      txt(19,58,'8')+txt(25,145,'0')+txt(55,145,'15')+txt(223,145,'120')+
      txt(139,45,'图书馆')+txt(330,163,'离家时间（分）',pen,14,'end');
    return chart('图 1，出门后第 15 分钟到达离家 8 千米的图书馆，第 120 分钟开始返回。图 2，乘地铁占 10%，乘公交车和看书的占比待填。',382,
      lineChart+group(182,shares('图 2　各项用时占比',['乘地铁','乘公交车','看书'],['10%','？%','？%'],[10,70,20],[0,2,1])));
  }
  if(key==='ft2024/33'){
    const headers=['年级','博物馆类','科技馆类','游艺场馆类','其它场馆'];
    const counts=[[5,15,30,9],[8,15,28,11],[6,32,22,7],[10,41,12,5],[13,40,10,4],[18,45,8,6],[60,188,110,42]];
    const centers=[28,87,153,225,300];
    const table=txt(6,17,'各年级调查结果',pen,16,'start')+txt(332,17,'单位：人',pen,13,'end')+
      times(8,i=>{
        const row=i?[i===7?'合计':'一二三四五六'[i-1]+'年级',...counts[i-1]]:headers;
        return box(2,28+i*27,336,27,i===0||i===7?bg:i%2?'white':'#f5f9ff','none')+
          times(5,j=>txt(centers[j],47+i*27,row[j],pen,i===0||j===0?14:16));
      })+[54,120,186,264].map(x=>draw('M'+x+' 28V244','none',line,.8)).join('');
    const empty=txt(6,273,'图名',pen,14,'start')+draw('M42 275H211M220 275H262M288 275H311','none',pen,1.1)+
      txt(275,274,'年')+txt(324,274,'月');
    const pie=disk(170,409,113,[15,47,27.5,10.5],null,-90,true)+
      txt(205,336,'博物馆类',pen,13)+txt(205,353,'15%',pen,15);
    const alt=counts.map((row,i)=>(i===6?'合计':'一二三四五六'[i]+'年级')+row.join('、')).join('。');
    return chart('人数依次为博物馆类、科技馆类、游艺场馆类、其它场馆。'+alt+'。扇形图只给出博物馆类 15%，请补图名、年月及其他扇形的名称和占比。',532,table+empty+pie);
  }
  if(key==='pg2025/18'){
    const values=[['学校','A','B','C','D','E'],['学生总数',160,243,40,80,240],['优秀人数',130,180,36,70,200]];
    return chart('A 到 E 校学生总数依次是 160、243、40、80、240 人。优秀人数依次是 130、180、36、70、200 人。',118,
      times(3,i=>box(1,2+38*i,338,38,i?'white':bg,line)+times(6,j=>txt(j?52+52*j:39,27+38*i,values[i][j],pen,15)))+
      times(5,j=>draw('M'+(78+j*52)+' 2v114','none',line,1)));
  }
  if(key==='dx2023/30'){
    const names=['低','较低','较高','高'];
    return chart('按自信心低、较低、较高、高排列。图 1，低 15 人，高 225 人，另两根直条待补。图 2，低占 3%，较高占 40%，另两项占比待填。图 3，四组数学成绩依次为 81、86、90.3、93.4 分。',674,
      columns('图 1　各组人数',names,[15,null,null,225],50,250)+
      group(236,shares('图 2　各组人数占比',names,['3%','？%','40%','？%'],[12,3,45,40],[1,0,3,2]))+
      group(454,columns('图 3　各组数学成绩',names,[81,86,90.3,93.4],10,100,true)));
  }
  if(key==='dc2025/6-6'){
    const names=['步行','乘公交车','骑自行车','开私家车','打车'];
    return chart('步行 30 人，占 20%。乘公交车 60 人，占 40%。骑自行车占 20%。打车 12 人，占 8%。骑自行车和开私家车的人数、开私家车的占比待补。',438,
      columns('3 月上下班出行人数',names,[30,60,null,null,12],10,70)+
      group(236,shares('各出行方式占比',names,['20%','40%','20%','？%','8%'],[20,40,20,12,8],[0,1,2,3,4])));
  }
  if(key==='sy2026/30'){
    const names=['重度近视','中度近视','轻度近视','视力正常'];
    return chart('重度近视占 5%，人数待补。中度近视 12 人，占 10%。轻度近视 18 人，占比待填。视力正常 84 人，占 70%。',438,
      columns('视力抽查人数',names,[null,12,18,84],10,90)+
      group(236,shares('各类人数占比',names,['5%','10%','？%','70%'],[5,10,15,70],[0,1,2,3])));
  }
  if(key==='fs2025/25'){
    const names=['足球','篮球','排球','乒乓球'];
    return chart('最喜爱的球类运动。足球 70 人，占 35%。篮球 38 人，乒乓球 27 人。排球的直条待补。',438,
      columns('最喜爱的球类运动',names,[70,38,null,27],10,80)+
      group(236,shares('各类人数占比',names,['35%','','',''],[35,19,13.5,32.5],[0,1,3,2],-180)));
  }
  return '';
}
