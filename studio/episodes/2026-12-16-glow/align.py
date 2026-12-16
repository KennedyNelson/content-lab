# Script words -> times from sherpa zipformer word timing (data/vo.words.json), lag-corrected; unmatched words interpolated inside their line.
import json, re, difflib
L=json.load(open('lines.json')); M=json.load(open('data/meta.json'))['lines']; R=json.load(open('data/vo.words.json')); LAG=.27
norm=lambda s: re.sub(r"[^a-z]","",s.lower().replace("recognise","recognize"))
S=[]; 
for i,l in enumerate(L):
    for w in l[1].split(): S.append(dict(w=w,line=i,spk=l[0]))
a=[norm(x['w']) for x in S]; b=[norm(x['w']) for x in R]
for blk in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        r=R[blk.b+k]; S[blk.a+k]['s']=round(r['s']-LAG,3); S[blk.a+k]['e']=round(r['e']-LAG,3)
for i in range(len(L)):
    idx=[k for k,x in enumerate(S) if x['line']==i]; st,en=M[i]['start'],M[i]['end']
    for k in idx:  # clamp matched into line
        if 's' in S[k]: S[k]['s']=max(st,min(S[k]['s'],en)); S[k]['e']=max(S[k]['s']+.05,min(S[k]['e'],en))
    known=[(k,S[k]['s']) for k in idx if 's' in S[k]]
    pts=[(idx[0]-1,st)]+known+[(idx[-1]+1,en)]
    for (k0,t0),(k1,t1) in zip(pts,pts[1:]):
        for k in range(k0+1,k1):
            u=(k-k0)/(k1-k0); S[k]['s']=round(t0+(t1-t0)*u,3); S[k]['e']=round(S[k]['s']+.2,3)
    for j,k in enumerate(idx[:-1]): S[k]['e']=min(S[k]['e'],S[idx[j+1]]['s'])
# snap the word nearest each phrase start (silence gap) onto it
for i in range(len(L)):
    idx=[k for k,x in enumerate(S) if x['line']==i]
    for p in M[i]['ph']:
        k=min(idx,key=lambda k:abs(S[k]['s']-p))
        if abs(S[k]['s']-p)<.22: S[k]['s']=p
for k in range(len(S)-1):
    if S[k+1]['line']==S[k]['line']: S[k]['e']=min(max(S[k]['e'],S[k]['s']+.08),S[k+1]['s'])
json.dump(S,open('data/words.json','w'))
for x in S: print(f"{x['line']+1} {x['s']:6.2f} {x['w']}",end=' | ')

# line 10: the ASR merged the two "I knew it"s: placed by hand on the measured phrase start
P=M[9]['start']; k2=[k for k,x in enumerate(S) if x['line']==9][:6]
for j,(k,d) in enumerate(zip(k2,[0,.16,.36,.66,.76,.92])): S[k]['s']=round(P+d,3); S[k]['e']=round(P+[.16,.36,.62,.76,.92,1.05][j],3)
json.dump(S,open('data/words.json','w'))
