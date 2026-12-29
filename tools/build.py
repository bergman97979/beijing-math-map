"""从题型卡和逐卷题号生成可离线阅读的静态索引。只依赖 Python 3。"""
from pathlib import Path
import json, re
from collections import Counter

root = Path(__file__).resolve().parents[1]
data = root / 'data'
read = lambda f: json.loads(f.read_text(encoding='utf-8'))
links, cards, papers, ids = {}, [], [], set()
knowledge = {}
PRACTICE={'探索规律','推理与优化','数学文化'}
for line in (data/'knowledge.txt').read_text(encoding='utf-8').splitlines():
    if not line.strip(): continue
    name, note, members = line.split('|')
    for cid in members.split():
        assert cid not in knowledge, cid
        knowledge[cid] = (name,note)
for file in sorted(data.glob('*map.json')):
    for tag,target in read(file).items():
        assert tag not in links or links[tag]==target, (tag,links.get(tag),target)
        links[tag]=target
for bank in ['num','app','geo','stat','special']:
    for line in (data/(bank+'.txt')).read_text(encoding='utf-8').splitlines():
        if not line.strip(): continue
        cid,topic,name,cue,question,answer,check,*methods=line.strip().split('|')
        assert re.fullmatch('[a-zA-Z][a-zA-Z0-9_-]*',cid) and cid not in ids, cid
        ids.add(cid)
        assert len(methods)>=2 and all([topic,name,cue,question,answer,check]),cid
        variants=[]
        for i,m in enumerate(methods):
            title,steps,pitfall,risks=m.split('~')
            steps=steps.split('^')
            risks=risks.split('、')
            assert all([*steps,*risks,title,pitfall]) and len(steps)>1, (cid,title)
            variants.append(dict(title=title,steps=steps,pitfall=pitfall,risks=risks,key=cid+'-'+str(i)))
        variants.sort(key=lambda v:len(v['risks']))
        group={'num':0,'app':1,'geo':2,'stat':3,'special':0}[bank]
        if bank=='special' and topic=='基本数量关系': group=1
        if bank=='stat' and topic in PRACTICE: group=4
        key,note=knowledge.get(cid,(topic,cue))
        cards.append(dict(id=cid,g=group,topic=topic,name=name,key=key,note=note,cue=cue,q=question,a=answer,check=check,methods=variants))
missing = ids - knowledge.keys()
assert not missing, sorted(missing)
assert not (knowledge.keys()-ids),knowledge.keys()-ids
assert not (links.values() and set(links.values())-ids),set(links.values())-ids
for f in sorted((data/'raw').glob('*.json')):
    for p in read(f):
        assert p['url'].startswith('https://') and p['id'] not in {v['id'] for v in papers}
        assert p['items'] and not (p['complete'] and p.get('extra'))
        assert len({r[0] for r in p['items']})==len(p['items']), p['id']
        for row in p['items']:
            num,description,tag,form=row
            assert form in ("大题","操作","选择","填空","判断","计算","口算","解方程")
            target=links.get(description,links.get(tag,tag))
            assert target in ids, (p['id'],row,target)
            row[2]=target
        typ=next((v for k,v in [('指导','指导卷'),('练习','练习卷'),('样卷','样卷'),('样题','样卷'),('质量监控','质量监测'),('质量调研','质量监测')] if k in p['title']), '毕业期末')
        p['kind']='校卷' if p.get('extra') else typ
        p['priority']=4 if p.get('extra') else (3 if not p['complete'] else (1 if typ=='毕业期末' else 2))
        assert p['year'] in range(2023,2027)
        papers.append(p)
papers.sort(key=lambda p:(p['priority'],-p['year'],p['id']))
cases=read(data/'cases.json')
for item in cases:
    assert len(item['steps'])>=3 and set(item['keys'])<=ids,item['name']
assert len({p['url'] for p in papers})==len(papers)
choices=read(data/'choices.json')
assert set(choices)=={r[2] for p in papers for r in p['items'] if r[3]=='选择'}
for cid,v in choices.items():
    assert v['correct'] in list('ABCD') and len(v['options'])==len(set(v['options']))==4,cid
    assert all(isinstance(o,str) and o.strip() for o in v['options']),cid
# Pair each annotated step with a unique row on its source paper.
routes=read(data/'steps.json')
examples=read(data/'examples.json')
def validate(steps):
    for i,(action,label,depends) in enumerate(steps,1):
        assert action in list('读顺逆比找说') and label and all(1<=j<i for j in depends), (i,label,depends)
assert len(examples)==len(cases)
for i,(ex,case) in enumerate(zip(examples,cases),1):
    assert ex['id']=='case'+str(i) and len(ex['steps'])==len(case['steps'])
    validate(ex['steps'])
    case['strategy']=ex
def group_no(pid,no):
    if pid=='xc2026' and no.startswith('卷二.'): return '卷二'
    return re.split(r'[①-⑳(（]',no)[0]
expected={}
for p in papers:
    for num,desc,cid,form in p['items']:
        if form=='大题':
            expected.setdefault((p['id'],group_no(p['id'],num)),[]).append(num)
assert len(routes)==len(expected)
for row in routes:
    key=(row['paper'], row['no'])
    assert expected.pop(key)==[s[0] for s in row['steps']], key
    validate([s[1:] for s in row['steps']])
    assert len(row['steps'])==1 or row.get('note'),key
assert not expected
print('大题题组',len(routes),'多分项',sum(len(r['steps'])>1 for r in routes),'分项',sum(len(r['steps']) for r in routes))


# Every variant has a default model. A source row can specify a more precise route.
model_data=read(data/'models.json')
variants={}; model_ids=set()
for m in model_data['models']:
    mid=m['id']
    assert mid not in model_ids and re.fullmatch(r'[A-Za-z]+',mid),mid
    model_ids.add(mid)
    assert all(m[k] for k in ('name','group','cue','formula','check','members'))
    assert 2<=len(m['steps'])<=3 and len(m['quiz'])==2 and all(m['steps']+m['quiz'])
    for cid,tip in m['members'].items():
        assert cid not in variants and tip,cid
        variants[cid]=mid
all_rows={p['id']+'/'+no:cid for p in papers for no,_,cid,form in p['items'] if form=='大题'}
assert len(all_rows)==sum(len(r['steps']) for r in routes)
assert set(variants)==set(all_rows.values()), set(variants)^set(all_rows.values())
overrides=model_data['paths']
for k,v in overrides.items():
    assert k in all_rows and v['tip'] and v['path'] and all(c in variants for c in v['path']),k
assert set(model_data['caseModels'])=={c['strategy']['id'] for c in cases}
for caseid,path in model_data['caseModels'].items():
    assert path and all(c in variants for c in path),caseid
multi=sum(len({variants[c] for c in v['path']})>1 for v in overrides.values())
print('解题模型',len(model_ids),'考法',len(variants),'分项',len(all_rows),'单独提示',len(overrides),'显式跨模型',multi)


# Group -> situation -> clue. Different entry points may share the same variant.
decisions=read(data/'decisions.json')
families=decisions['families']
covered=[mid for f in families for mid in f['links']]
assert len(covered)==len(set(covered)) and set(covered)<=model_ids
assert all(f['name'] and f['rule'] and f['example'] and f['stop'] and all(f['links'].values()) for f in families)
assert len(families)+len(model_ids)-len(covered)==23
tree=decisions['tree']
branches={};groups=set();routed=set()
for group in tree:
    gid=group['id']
    assert gid not in groups and group['name'] and group['cue'] and group['branches']
    groups.add(gid)
    for b in group['branches']:
        bid=b['id']
        assert bid not in branches and b['name'] and b['ask'] and b['results'],bid
        assert len({opt['card'] for opt in b['results']})==len(b['results']),bid
        branches[bid]=b
        for opt in b['results']:
            assert opt['label'] and opt['line'] and opt['card'] in variants,opt
            assert 'demo' not in opt or len(opt['demo'])==3 and all(opt['demo'])
            routed.add(opt['card'])
assert routed==set(variants)==set(decisions['reviews']),routed^set(variants)
assert set(decisions['starters'])==model_ids
assert all(variants[cid]==mid for mid,cid in decisions['starters'].items())
for c in cards:
    if c['id'] not in routed:continue
    review=decisions['reviews'][c['id']]
    keys={m['key'] for m in c['methods']}
    assert keys==set(review['load']) and review['first'] in keys and review['why'],c['id']
    assert all(x in range(4) for x in review['load'].values()),c['id']
# Compare sequences only within complete papers, after all row overrides.
cohorts={p['id']:p['year'] for p in papers if p['complete']}
sequences={key:tuple(variants[c] for c in overrides.get(key,{'path':[cid]})['path'])
           for key,cid in all_rows.items() if key.split('/')[0] in cohorts}
past={seq for k,seq in sequences.items() if cohorts[k.split('/')[0]]<2026}
unseen={k for k,seq in sequences.items() if cohorts[k.split('/')[0]]==2026 and len(seq)>1 and seq not in past}
challenges=decisions['practice']
assert len({q['source'] for q in challenges})==len(challenges)
assert {q['source'] for q in challenges}==unseen, unseen^{q['source'] for q in challenges}
for q in challenges:
    assert q['title'] and q['q'] and q['check'] and len(q['steps'])==len(sequences[q['source']])
    for s in q['steps']:
        assert s['ask'] and s['work'] and len(s['choices'])==3 and len({v[0] for v in s['choices']})==3
        assert all(len(v)==2 and all(v) for v in s['choices'])
print('判断树',len(groups),'个入口',len(branches),'个分支',len(routed),'种考法',
      sum(len(v['load']) for v in decisions['reviews'].values()),'种解法',len(challenges),'道组合训练')


used=set(x[2] for p in papers for x in p['items'])
print('题型',len(ids),'有样本',len(used),'解法',sum(len(c['methods']) for c in cards),'知识点',len({c['key'] for c in cards}),'卷',len(papers),'整卷',sum(p['complete'] for p in papers),'分项',sum(len(p['items']) for p in papers),'区域',len({p['district'] for p in papers}))
print('领域',Counter(c['g'] for c in cards))
s=json.dumps(dict(cards=cards,papers=papers,cases=cases,choices=choices,routes=routes,decisions=decisions,**model_data),ensure_ascii=False,separators=(',',':'))
assert '</script' not in s.lower()
(root/'data.js').write_text('window.BJ='+s+';\n',encoding='utf-8')
