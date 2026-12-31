// Run without network access. Search by query only. Never return worked examples or answer keys.
// node tools/locate.cjs questions.json > run.json
// node tools/locate.cjs --rules > methods.txt
// node tools/locate.cjs --check
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="(.*?\.js)\?v=\d+">/g)].map(m=>m[1]);
const el={main:{dataset:{}},'#q':{value:'test'},'#results':{}};
const context={document:{querySelector:s=>el[s]??{},querySelectorAll:()=>[]},location:{hash:''},history:{replaceState(){}}};
const source=scripts.map(read).join('\n').split("window.addEventListener('hashchange'")[0];
const m=vm.runInNewContext(source+'\n;home();({coreSteps,groups,branches,patterns,routes,specialCases,focusRules,guideFor,tidy,pathParts,practicePapers,ruleStep,replayArt})',context);
const records={};
m.groups.forEach((group,i)=>group.topics.forEach((t,j)=>{
 const id=i+'.'+j;
 assert(m.coreSteps[i][j]);
 const lines=[...t.lines,...(t.detail||[]),t.check,
  ...(m.specialCases[id]||[]).map(r=>r.slice(1).join('。')),
  ...m.focusRules.filter(r=>r[0]===id).map(r=>r.slice(2).join('。')),
  ...m.patterns.filter(r=>r[0]===id).map(r=>r[1]+'。'+[...r[4],r[5]].join(''))];
 records[id]={path:m.pathParts(id),lines};
}));
function methodSheet(){
 const methods=Object.entries(records).map(([id,r])=>id+' '+r.path.join('/')+'\n'+r.lines.map((t,i)=>id+'-'+(i+1)+' '+t).join('\n'));
 const routes=m.routes.flatMap(r=>r.items.map(([slug,name,rule,check])=>[slug,name,rule,check].join(' ')));
 return [...methods,...routes].join('\n')+'\n';
}
function locate({id,query}){
 assert(typeof query==='string'&&query.trim()&&query.length<=500,'请按小问填写 1 至 500 字的题意');
 el['#q'].value=query;
 el['#q'].oninput();
 const matches=[...el['#results'].innerHTML.matchAll(/href="#(topic|case)\/([^"]+)"/g)];
 const hits=matches.slice(0,3).map(([,kind,key])=>{
  const ref=kind==='case'?m.patterns[+key-1][0]:key.split('/').slice(0,2).join('.');
  const tip=kind==='case'?m.patterns[+key-1][1]:m.guideFor(ref,m.tidy(query))?.[1];
  return {topic:ref,path:records[ref].path,tip};
 });
 return {id,query,hits};
}
const arg=process.argv[2];
if(arg==='--core')console.log(Object.entries(records).map(([id,r])=>{
 const [i,j]=id.split('.');
 return id+' '+r.path.join('/')+'　'+m.coreSteps[i][j];
}).join('\n'));
else if(arg==='--rules')process.stdout.write(methodSheet());
else if(arg==='--check'){
 assert.equal(m.groups.length,6);
 assert.equal(m.branches.flat().length,18);
 assert.equal(Object.keys(records).length,58);
 m.groups.forEach((g,i)=>{
   const all=m.branches[i].flatMap(branch=>branch[1]);
   assert.equal(all.length,g.topics.length);
   g.topics.forEach((_,j)=>assert(all.includes(j)));
 });
 let n=0,unreadable=0,hit=0,missing=[];
 for(const [k,p] of Object.entries(m.practicePapers)){
   assert.match(p.url,/^https:\/\//);
   assert.equal(p.items.length,new Set(p.items.map(x=>x.id)).size);
   for(const x of p.items){
     n++;
     if(x.verified===false){unreadable++;continue}
     assert(records[x.topic]&&x.work.length&&x.work.every(s=>typeof s==='string'&&s.trim())&&x.source,k+x.id);
     assert(!/undefined|NaN/.test(m.ruleStep(x)+m.replayArt(k,x.id)),k+x.id);
     const found=locate(x);
     if(found.hits[0]?.topic===x.topic)hit++;
     else missing.push([k,x.id,x.topic,found.hits[0]?.topic]);
   }
 }
 for(const [k,id] of [['cy24','27①'],['cy22','25①'],['ft22','一（4）'],['ft22','一（5）']]){
   const x=m.practicePapers[k].items.find(x=>x.id===id);
   assert.equal(locate(x).hits[0]?.topic,x.topic,k+id);
 }
 console.log({papers:Object.keys(m.practicePapers).length,items:n,unreadable,first:hit,missing});
}else if(arg){
 const qs=JSON.parse(fs.readFileSync(arg,'utf8'));
 process.stdout.write(JSON.stringify(qs.map(locate),null,1)+'\n');
}else throw Error('指定题目 JSON 文件或使用 --rules、--check');
