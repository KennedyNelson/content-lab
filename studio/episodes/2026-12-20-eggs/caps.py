# English caption groups timed syllable-proportionally inside each line's measured [start,end] (asm.py meta.json). UPPERCASE words = the only highlighted key words.
import json,re
M=json.load(open('data/meta.json'))['lines']
TXT=["Let me save you some time. Two eggs... a hundred floors... and binary search is the WRONG answer.",
"HIGHEST safe floor? That's the goal. But break BOTH eggs? Game over.",
"Start at fifty... CRACK! Now you crawl. FIFTY floors! One... by... one.",
"Here's the trick. FOURTEEN! Then thirteen more... then twelve... eleven... ten... the steps keep SHRINKING!",
"Why? Because every drop leaves you one fewer floor to crawl. So every path... costs the SAME.",
"Fourteen plus thirteen, down to one... 105! Fourteen drops. Worst case. Always."]
def syl(w): return max(1,len(re.findall(r'[aeiouy]+',re.sub(r'[^a-z]','',w.lower()))))+(0.6 if re.search(r'[.?!…]$',w) else 0)

import difflib
WD=json.load(open('data/mix.words.json')); OFF=-0.1
norm=lambda w:re.sub(r"[^a-z']","",w.lower())
sw=[(norm(w['w']),w['s']+OFF,w['e']+OFF) for w in WD]
# line-wise alignment of my words onto the STT words
def times_for(L,txt):
    mine=[norm(w) for w in txt.split()]; cand=[x for x in sw if L['start']-.25<=x[1]<=L['end']+.5]
    sm=difflib.SequenceMatcher(None,mine,[x[0] for x in cand],autojunk=False); st=[None]*len(mine); en=[None]*len(mine)
    for a,b,n in sm.get_matching_blocks():
        for k in range(n): st[a+k]=cand[b+k][1]; en[a+k]=cand[b+k][2]
    # interpolate unmatched by syllable weights between matched neighbours
    i=0
    while i<len(mine):
        if st[i] is None:
            j=i
            while j<len(mine) and st[j] is None: j+=1
            t0=en[i-1] if i>0 else L['start']; t1=st[j] if j<len(mine) else L['end']; ws=[syl(w) for w in mine[i:j]]; tot=sum(ws); a=t0
            for k,w in enumerate(ws): st[i+k]=a; a+=(t1-t0)*w/tot; en[i+k]=a
            i=j
        else: i+=1
    return st,en
G=[]
for L,txt in zip(M,TXT):
    ws=txt.split(); st,en=times_for(L,txt); grp=[];cur=[]
    for k,w in enumerate(ws):
        cur.append(k)
        if len(cur)>=3 or re.search(r'[.?!]$',w) or (len(cur)>=2 and re.search(r'(\.\.\.|,)$',w)): grp.append(cur);cur=[]
    if cur: grp.append(cur)
    for gi,g in enumerate(grp):
        a=st[g[0]]; nxt=st[grp[gi+1][0]] if gi+1<len(grp) else None
        b=min(en[g[-1]]+.22,(nxt-.02) if nxt else en[g[-1]]+.3)
        G.append((' '.join(ws[k] for k in g).replace('...','…'),round(a,2),round(max(b,a+.25),2)))
G=[(t,a,min(b,G[i+1][1]-.02) if i+1<len(G) else b) for i,(t,a,b) in enumerate(G)]
json.dump([[a,b,t] for t,a,b in G],open('data/caps.json','w'),ensure_ascii=False); print(len(G)); [print(g) for g in G]
