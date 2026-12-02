# Refine caption word starts in data/words.json with sherpa zipformer word times on data/mix.wav (tools/words_sherpa.py). Lag-corrected by LAG.
import json, re, difflib, subprocess, shutil
LAG=.15
shutil.copy('data/mix.wav','/tmp/pp/mix.wav'); subprocess.run(['python3','../../tools/words_sherpa.py','/tmp/pp/mix.wav'],capture_output=True)
R=json.load(open('/tmp/pp/mix.words.json')); W=json.load(open('data/words.json')); T=json.load(open('data/timing.json'))
EXP={'412':'four hundred and twelve','413':'four hundred and thirteen','772':'seven hundred seventy two','2:47':'two forty seven','a.m.':'a m','bro':'bro','gyms':'gyms'}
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
# hand fixes where the recogniser misheard (checked against its raw word list)
FIX={(0,'Have'):.18,(0,'you'):.36,(0,'ever'):.5,(0,'noticed...'):.62,(4,'gyms'):14.0,(5,'Sad'):17.45,(5,'songs'):17.69,(5,'make'):17.97,(5,'me'):18.21,(5,'sad...'):18.37,(1,'gym'):7.2,(0,'every'):1.33,(0,'December,'):1.57,(0,'your'):2.21,(0,'music'):2.41}
for w in W:
    if (w['line'],w['w']) in FIX: w['s']=FIX[(w['line'],w['w'])]
for i in range(len(W)):
    if i+1<len(W) and W[i+1]['line']==W[i]['line']: W[i]['e']=W[i+1]['s']
    W[i]['e']=max(W[i]['e'],W[i]['s']+.3)
json.dump(W,open('data/words.json','w'))
