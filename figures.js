/* Specific diagrams for the original examples, all coordinates in the SVG viewBox. */
window.exampleFigure=function(id){
 const ink='#4055b1',fill='#dfe6ff',green='#118875',orange='#c16a12';
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=(d,c=ink,bg='none',dash=false)=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${bg}" ${dash?'stroke-dasharray="4 3"':''}/>`;
 const txt=(x,y,t,c='#273e78')=>`<text text-anchor="middle" x="${x}" y="${y}" fill="${c}" font-size="12">${t}</text>`;
 const dot=(x,y,c=green,r=3.3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${ink}" stroke-width="1.7" fill="${fill}"/>`;
 const grid=(x,y,n,m,step,color='#b5c3ed')=>path(seq(n+1,i=>`M${x+i*step} ${y}v${step*m}`)+seq(m+1,i=>`M${x} ${y+i*step}h${step*n}`),color);
 const rect=(x,y,w,h,bg=fill)=>path(`M${x} ${y}h${w}v${h}h-${w}z`,ink,bg);
 let z='';
 switch(id){
 case 'gtri':z=[[4,24],[7,50],[6,76],[3,103],[11,129]].map(([l,y],i)=>path('M60 '+y+'h'+l*16,i<2?ink:green)+txt(35,y+4,l)).join('');break;
 case 'point':case 'gtrianglepair':case 'gperp':case 'gparallel':case 'zoom':
 z=grid(60,13,8,6,18)+seq(9,i=>txt(60+i*18,136,i))+seq(6,i=>txt(46,107-i*18,i+1));
 if(id==='point')z+=dot(168,67)+txt(178,60,'P');
 if(id==='gperp')z+=path('M50 85H216')+dot(150,13)+txt(164,18,'P');
 if(id==='gparallel')z+=path('M78 85H168M96 31H132')+txt(78,79,'A')+txt(168,79,'B')+txt(96,25,'C')+txt(132,25,'D');
 if(id==='gtrianglepair')z+=path('M96 103H204')+dot(96,103)+dot(204,103)+dot(96,49)+dot(78,49)+path('M96 103V49L204 103 78 49 96 103',green,'none',true);
 if(id==='zoom')z+=path('M60 121V49L168 121Z')+path('M60 121V85L114 121Z',green,'#b5ebd7');
 break;
 case 'rotate':z=grid(64,10,7,7,17)+path('M115 61L166 27')+dot(115,61)+dot(166,27)+txt(104,57,'O')+txt(176,24,'P')+path('M115 61L149 112',green)+dot(149,112)+txt(162,118,'P′')+path('M166 27A61 61 0 0 1 149 112',green,'none',true);break;
 case 'gtrapezoid':case 'gtrapcut':
 z=path('M44 100L95 32H163L214 100Z',ink,fill)+txt(129,23,'4')+txt(129,130,'10');
 if(id==='gtrapcut')z+=path('M163 32L112 100',green,'none',true)+txt(108,115,'P',green)+txt(55,61,'5')+txt(204,61,'5');
 else z+=path('M95 32V100M95 92h8v8',green,'none',true)+txt(107,73,'4',green);break;
 case 'gtriarea':z=path('M62 111V15L190 111Z',ink,fill)+path('M62 102h9v9')+txt(50,68,'6')+txt(128,128,'8')+txt(143,59,'10');break;
 case 'grectarea':case 'gsymtest':case 'gframe':case 'gcutcircle':case 'gsquarearea':case 'gcenter':{
 let square=!['grectarea','gsymtest'].includes(id);
 z=square?rect(77,16,106,106):rect(48,20,162,96);
 if(id==='gcutcircle'||id==='gcenter')z+=ring(130,69,53)+dot(130,69);
 if(id==='gframe')z+=rect(92,31,76,76,'white')+txt(130,73,'10 米');
 if(id==='gsymtest')z+=path('M129 10V127 M38 68H220',green,'none',true);
 if(id==='grectarea')z+=txt(130,133,'12 米')+txt(28,71,'7 米');
 if(id==='gcenter')z+=txt(50,125,'(1, 2)')+txt(208,19,'(7, 8)');
 if(id==='gcutcircle')z+=txt(130,138,'10 厘米');
 if(id==='gsquarearea')z+=txt(130,73,'周长 36 米');break}
 case 'gangleadd':z=path('M33 113H227M130 113L50 57M130 113L171 25')+txt(27,116,'A')+txt(235,116,'B')+txt(130,129,'O')+txt(40,51,'C')+txt(175,19,'D')+txt(75,105,'35°')+txt(178,96,'65°')+txt(118,64,'?',green);break;
 case 'gcircle':z=seq(3,i=>ring(58+72*i,70,36)+dot(58+72*i,70))+path('M22 70H238')+txt(130,127,'24 厘米');break;
 case 'gcirc':case 'gsector':
 z=ring(130,68,55)+dot(130,68);
 if(id==='gcirc')z+=path('M75 68H185')+txt(130,59,'8 米');
 else z+=path('M130 68H185A55 55 0 0 0 102.5 20.37Z',green,'#afe7d8')+txt(145,46,'120°')+txt(162,83,'6');
 break;
 case 'gsemis':z=path('M30 117A100 100 0 0 1 230 117A60 60 0 0 0 110 117A40 40 0 0 0 30 117Z',ink,fill)+path('M30 117H230',green,'none',true)+txt(70,133,'4')+txt(170,133,'6');break;
 case 'gcside':case 'gcnet':case 'cvol':case 'carea':case 'gcsaw':{
 z=path('M81 28V112A49 14 0 0 0 179 112V28Z',ink,fill)+path('M81 28a49 14 0 1 0 98 0a49 14 0 1 0 -98 0',ink,'white')+path('M81 112A49 14 0 0 1 179 112',ink,'none',true);
 if(id==='gcsaw')z+=path('M81 70a49 14 0 1 0 98 0a49 14 0 1 0 -98 0',green,'#aaebd0',true)+txt(130,74,'切面');
 else z+=path(id==='carea'?'M130 28H179':'M81 28H179',green)+txt(130,12,id==='carea'?'r = 3':id==='cvol'?'d = 10':'d = 8');
 z+=txt(208,75,({gcsaw:'12 cm',cvol:'8 cm',gcside:'10 cm',gcnet:'？',carea:'7 cm'})[id]);break}
 case 'nfarea':z=rect(84,9,96,120)+rect(84,9,72,48,'#91dbc1')+grid(84,9,4,5,24,ink);break;
 case 'ngrid':z=rect(70,10,108,12,'#8cacf9')+grid(70,10,10,10,12,ink);break;
 case 'tgrid':z=grid(72,11,4,4,29,ink);break;
 case 'gnet':z=grid(45,14,3,2,56,ink);break;
 case 'ndistance':case 'nline':{
 let f=id==='nline';z=path('M12 70H248l-7 -4M248 70l-7 4')+seq(17,i=>path('M'+(18+i*14)+' 70v-5')+((i-8)%(f?5:2)===0?txt(18+i*14,89,(i-8)/(f?5:2)):''));if(f)z+=dot(32,70)+txt(32,52,'−1.4');else z+=dot(46,70)+dot(186,70)+path('M46 60V46H186V60',green,'none',true);break}
 case 'smean':case 'bar':{
 const vals=id==='bar'?[24,18,18]:[86,94,90,98],k=id==='bar'?4:1;
 z=path('M22 8V115H248')+vals.map((v,i)=>{let x=40+i*(vals.length===4?51:68);return rect(x,115-v*k,31,v*k,i===2&&id==='bar'?'#bcebdc':fill)+txt(x+15,110-v*k,v)+txt(x+15,131,id==='bar'?['跳绳','足球','跑步'][i]:'第'+(i+1)+'次')}).join('');
 break}
 case 'sline':z=path('M28 12V116H233')+path('M28 116L124 60H172L220 18',green)+[0,8,16,16,28].map((n,i)=>dot(28+i*48,116-3.5*n)+txt(28+i*48,108-3.5*n,n)+txt(28+i*48,134,i+'时')).join('');break;
 case 'pie':case 'spie':case 'charts':{
 const vals=id==='pie'?[35,40,25]:id==='charts'?[30,20,50]:[45,30,25];let t=-Math.PI/2;
 z=vals.map((n,i)=>{let a=t;t+=n*Math.PI/50;let mid=(a+t)/2;return path(`M130 70L${130+58*Math.cos(a)} ${70+58*Math.sin(a)}A58 58 0 0 1 ${130+58*Math.cos(t)} ${70+58*Math.sin(t)}Z`,'white',[fill,'#b1e8d8','#ffdb9f'][i])+txt(130+34*Math.cos(mid),74+34*Math.sin(mid),n+'%')}).join('');break}
 }
 return z?`<svg class="figure" viewBox="0 0 260 142" role="img" aria-label="例题解法示意图">${z}</svg>`:'';
};
