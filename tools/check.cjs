// Run with node tools/check.cjs. No browser or third-party packages needed.
const {readFileSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=f=>readFileSync(path.resolve(__dirname,'..',f),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="(.*?\.js)\?v=\d+">/g)].map(m=>m[1]);
const app=read('app.js');
const data=scripts.filter(s=>s!=='app.js').map(read).join('\n');
const helpers=app.slice(app.indexOf('const number='),app.indexOf('function answerMatches'))+
  app.slice(app.indexOf('const chooseWay='),app.indexOf('function markFor'))+
  app.slice(app.indexOf('const sheetInputs='),app.indexOf('function wireTool'));
const names='byNumber,solutions,ways,lessonWays,lessons,patterns,stepsByPart,routes,chooseWay,paperMarks,questions,substitute';
const m=vm.runInNewContext(data+'\n'+helpers+'\n({'+names+'})');
const refs=Object.entries(m.byNumber).flatMap(([pid,idx])=>[...idx].flatMap(([no,parts])=>parts.map((_,k)=>pid+'/'+no+'/'+(k+1))));
assert.deepEqual([...Object.keys(m.ways)].sort(),refs.sort());
assert.deepEqual(Object.keys(m.lessonWays).sort(),Object.keys(m.lessons).sort());
for(const [k,w] of [...Object.entries(m.ways),...Object.entries(m.lessonWays)]){
  assert(w.length>=3&&w.length%3===0&&w.slice(0,3).every(Boolean),k);
  for(let i=3;i<w.length;i+=3)assert(w[i]&&Array.isArray(w[i+1])&&w[i+1].length&&w[i+1].every(Boolean)&&w[i+2],k);
}
for(const [id,w] of Object.entries(m.lessonWays))assert(w.length>=6&&m.lessons[id].work.length,id);
for(const r of m.routes)for(const [key,,,,ids] of r.items){
  assert(m.chooseWay[key],key);
  for(const k of ids)assert(m.ways[k]&&m.stepsByPart[k][2]===key,k);
}
for(const [id,,,,,,ids] of m.patterns)assert(m.lessons[id]&&ids.length&&ids.every(k=>m.ways[k]),id);
for(const k of Object.keys(m.paperMarks)){
  const [p,n]=k.split('/');
  assert(m.byNumber[p]?.has(n),k);
}
assert.equal(Object.keys(m.paperMarks).filter(k=>k.startsWith('ft2025/')).length,35);
for(const [no,ans] of [[7,'280'],[25,'8/9'],[26,'20/7']]){
  assert(m.byNumber.ft2025.get(String(no))[0][3].at(-1).includes(ans));
}
for (const [n,input,answer] of [[10,['100'],'301'],[27,['1.2','60%'],'0.75'],[31,['16','10%'],'160'],[33,['120','6','9000'],'450']]){
  assert(m.substitute(n,input).join('').includes(answer));
}
assert.throws(()=>m.substitute(31,['16','0%']));
const count=xs=>xs.filter(k=>m.ways[k].length>3).length;
const big=Object.keys(m.stepsByPart);
console.log({parts:refs.length,alternatives:count(refs),large:big.length,largeAlternatives:count(big),lessons:Object.keys(m.lessonWays).length,patterns:m.patterns.length});
