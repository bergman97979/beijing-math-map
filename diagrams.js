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
  if(key.startsWith('cp2026/23'))return grid(13,8,({rect,mark})=>rect(3,5,3,2)+mark(3,5,'D',-11,7)+mark(3,7,'A')+mark(6,7,'B')+mark(6,5,'C',9,12)+(key.endsWith('①')?rect(9,5,3,2,gold,orange)+mark(9,7,'A′'):rect(3,2,2,3,gold,orange)+mark(5,5,'A′',0,16,orange)+mark(3,2,'C′',0,16,orange)+mark(5,2,'B′',0,16,orange)));
  if(key.startsWith('fs2026/22'))return grid(23,8,({poly,rect,mark})=>rect(1,5,4,2)+mark(1,7,'A')+(key.endsWith('①')?'':key.endsWith('②')?poly([[7,1],[11,1],[7,5]],gold,orange):rect(14,1,8,4,gold,orange)));
  if(key.startsWith('fs2025/21'))return grid(13,5,({poly,mark})=>poly([[1,1],[7,1],[1,3]],sky)+mark(1,1,'A',0,15)+mark(7,1,'B',0,15)+mark(1,3,'C')+(key.endsWith('②')?poly([[9,1],[12,1],[9,2]],gold,orange):''));
  if(key.startsWith('sy2026/25①'))return grid(6,9,({poly,mark})=>poly([[1,5],[1,8],[5,5]],sky)+mark(1,5,'A',-11,4)+(key.endsWith('乙')?poly([[1,5],[4,5],[1,1]],gold,orange):''));
  if(key==='sy2026/25②')return grid(14,9,({rect})=>rect(7,4,6,4)+rect(8,1,3,2,gold,orange));
  if(/^sy2026\/25[③④]/.test(key))return svg('以 EF 为底向下作等边三角形',211,draw('M80 31H260L170 187Z','#ffedc3',orange)+draw('M80 31H260','none',blue,3)+draw('M170 187V6','none',pen,1.3,'stroke-dasharray="5 5"')+txt(80,22,'E')+txt(260,22,'F')+txt(170,204,'O')+txt(150,18,'北')+txt(151,127,'30°')+txt(94,113,'3 cm'));
  return '';
}


function twoCharts(sport,full){
  const names=sport?['篮球','足球','羽毛球','乒乓球']:['私家车','电瓶车','公交车','步行'];
  const counts=sport?[36,30,30,24]:[72,48,24,16],rates=sport?[30,25,25,20]:[45,30,15,10];
  const colors=['#f7b28e','#a1ceff','#bfc2f8',mint];
  let angle=-Math.PI/2;
  const pie=times(4,i=>{
    const a=angle,b=a+rates[i]*Math.PI/50;angle=b;
    const point=t=>[243+69*Math.cos(t),89+69*Math.sin(t)].join(' ');
    return draw(`M243 89L${point(a)}A69 69 0 0 1 ${point(b)}Z`,colors[i],'#fff',1.6)+txt(243+44*Math.cos((a+b)/2),94+44*Math.sin((a+b)/2),!i&&!full?'?%':rates[i]+'%',!i&&full?orange:pen,13);
  });
  const bars=times(4,i=>{
    const x=i*38+10,h=counts[i]*110/counts[0],unknown=i===(sport?3:2);
    return (unknown&&!full?'':box(x,152-h,23,h,colors[i],'none',2))+txt(x+11,unknown&&!full?140:145-h,(unknown&&!full?'?':counts[i]),unknown&&full?orange:pen,14)+txt(x+11,171,names[i],pen,12);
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
function gradePie(grade){
  const a=grade===5? [30,30,24,16]:[17.5,45,25,12.5];
  const names=['创编真实问题','讲述数学故事','研制学习手册','编排数学话剧'];
  const colors=['#ffd7ad',mint,sky,'#decaf9'];
  let angle=0;
  const pie=times(4,i=>{
    const start=angle,end=start-a[i]*Math.PI/50;angle=end;
    const pt=t=>[85+79*Math.cos(t),99+79*Math.sin(t)].join(' ');
    const mid=(start+end)/2;
    return draw(`M85 99L${pt(start)}A79 79 0 0 0 ${pt(end)}Z`,colors[i],'#fff',2)+txt(85+51*Math.cos(mid),103+51*Math.sin(mid),a[i]+'%',pen,12)+box(178,41+33*i,13,13,colors[i],'none',3)+txt(199,53+33*i,names[i],pen,14,'start');
  });
  return svg('作品数量按本年级合计求占比',200,pie+txt(238,22,grade===5?'五年级 · 50 件':'六年级 · 40 件'));
}
function bars(labels,counts,highlight,step){
  const d=160/(Math.ceil(Math.max(...counts)/step)*step);
  return svg('补图后，橙色直条是缺失项',237,
   times(Math.ceil(Math.max(...counts)/step)+1,i=>draw('M35 '+(196-i*step*d)+'H335','none','#c4d5e9',.9)+txt(19,201-i*step*d,i*step,pen,12))+
   draw('M35 28V196H335')+txt(25,18,'人数',pen,12)+
   times(4,i=>box(56+73*i,196-counts[i]*d,32,counts[i]*d,i===highlight?gold:sky,'none',2)+txt(72+73*i,189-counts[i]*d,counts[i],i===highlight?orange:pen)+txt(72+73*i,217,labels[i],pen,13)));
}
function candle(){
  return svg('蜡烛剩余长度和燃烧时间的关系',220,
   times(6,i=>draw(`M43 ${178-30*i}H293M${43+50*i} 28V178`,'none','#c5d2e6',1)+txt(25,182-30*i,i*2,pen,12)+txt(43+i*50,196,i*10,pen,12))+
   draw('M43 23V178H305')+draw('M43 28L293 178','none',blue,2.5)+draw('M43 58H93V178','none',orange,2,'stroke-dasharray="4 4"')+dot(93,58,4,orange)+txt(88,15,'剩余长度（厘米）',pen,12)+txt(278,214,'时间（分）',pen,12));
}
function pursuit(){
  return svg('哥哥从 B 出发，沿三条边才能到达 A',213,box(96,27,150,150,'none',pen)+draw('M246 177V27H96V177','none',blue,3)+
    draw('M238 99l8-10 8 10M175 19l-10 8 10 8M88 106l8 10 8-10','none',blue,3)+
    txt(171,15,'90 米')+txt(76,32,'D')+txt(266,32,'C')+txt(77,182,'A')+txt(265,182,'B')+txt(97,206,'弟弟')+txt(246,206,'哥哥')+txt(171,98,'先看这 3 条边',blue)+txt(171,120,'共 270 米',blue));
}

function figure(key,answer){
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
