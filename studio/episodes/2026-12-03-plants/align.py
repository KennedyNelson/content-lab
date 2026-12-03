# Refine caption word starts in data/words.json with sherpa zipformer word times on data/mix.wav (tools/words_sherpa.py). Lag-corrected by LAG.
import json, re, difflib, subprocess, shutil
LAG=.15
shutil.copy('data/mix.wav','/tmp/pp/mix.wav'); subprocess.run(['python3','../../tools/words_sherpa.py','/tmp/pp/mix.wav'],capture_output=True)
R=json.load(open('/tmp/pp/mix.words.json')); W=json.load(open('data/words.json')); T=json.load(open('data/timing.json'))
EXP={'2019':'twenty nineteen','100':'a hundred','1,000':'a thousand','1000':'a thousand','metre':'meter','metre?':'meter','metre.':'meter'}
norm=lambda w:re.sub(r"[^a-z0-9:']","",w.lower())
for ln in T:
    i=ln['line']; cw=[w for w in W if w['line']==i]; rw=[r for r in R if ln['start']-.1<=r['s']<=ln['end']+.4]
    toks=[];own=[]
    for k,w in enumerate(cw):
        n=norm(w['w']); ex=EXP.get(n.rstrip('.'),EXP.get(w['w'].lower().strip('?!.,'),n)).split()
        for e in ex: toks.append(re.sub(r"[^a-z']","",e)); own.append(k)
    rt=[re.sub(r"[^a-z']","",r['w'].lower()) for r in rw]
    sm=difflib.SequenceMatcher(None,toks,rt,autojunk=False); first={}
    for a,b,size in sm.get_matching_blocks():
        for j in range(size):
            k=own[a+j]
            if k not in first: first[k]=rw[b+j]['s']-LAG
    # fuzzy single-token fallbacks
    for k,w in enumerate(cw):
        if k in first: continue
        t0=[j for j,o in enumerate(own) if o==k][0]
        best=max(range(len(rt)),key=lambda j:difflib.SequenceMatcher(None,toks[t0],rt[j]).ratio()-abs(j-t0)*.05,default=None)
        if best is not None and difflib.SequenceMatcher(None,toks[t0],rt[best]).ratio()>.5: first[k]=rw[best]['s']-LAG
    ks=sorted(first); 
    for k,w in enumerate(cw):
        if k in first: w['s']=round(max(ln['start'],first[k]),3)
    for k in range(len(cw)):  # monotonic + ends
        if k and cw[k]['s']<cw[k-1]['s']+.08: cw[k]['s']=round(cw[k-1]['s']+.08,3)
    for k in range(len(cw)): cw[k]['e']=round(cw[k+1]['s'] if k+1<len(cw) else ln['end'],3)
    print(i,[(w['w'],w['s']) for w in cw], 'matched',len(first),'/',len(cw))
FIX={(0,"You're"):1.0,(0,'gonna'):1.38,(0,'like'):1.57,(0,'this...'):1.97,(0,'your'):2.41,(0,'plants'):2.61,(0,'are'):3.09,(0,'cleaning'):3.57,(0,'air.'):4.21,(2,'in'):9.93,(2,'tiny'):10.09,(2,'sealed'):10.33,(2,'boxes...'):10.61,(2,'your'):11.77,(2,'room.'):11.97,(4,'Per...'):18.4,(5,'Or'):20.15}
NOTFIX={(0,'not'):[1.2,3.33],(0,'your'):[2.41,4.01],(2,'not'):[11.37],(2,'in'):[9.93,11.69]}
seen={}
for w in W:
    k=(w['line'],w['w'])
    if k in NOTFIX: n=seen.get(k,0); seen[k]=n+1; w['s']=NOTFIX[k][min(n,len(NOTFIX[k])-1)]
    elif k in FIX: w['s']=FIX[k]
for i in range(len(W)):
    if i+1<len(W) and W[i+1]['line']==W[i]['line']: W[i]['e']=W[i+1]['s']
    W[i]['e']=max(W[i]['e'],W[i]['s']+.3)
json.dump(W,open('data/words.json','w'))
