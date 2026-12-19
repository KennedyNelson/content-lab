# English caption groups for 'Belly-button lint': per line, chunks (english, hindi-text-weight) timed proportionally over the voiced span and snapped to the nearest phrase boundary of asm.py
import json
meta=json.load(open('data/meta.json'))['lines']
G={1:[("Ever noticed...?",25),("Navel FLUFF!",13),("Every day... from WHERE?!",22),("WHERE?!",7)],
2:[("NOT dirt!",17),("Maybe your body's own CLEANING trick...",40),("CLEVER!",7)],
3:[("Part ONE!",10),("What is it made of?",19),("Clothing FIBRES!",15),("old skin...",12),("and DUST!",8)],
4:[("WHOA!",14),("A SLIDE?!",14),("WOW WOW WOW!",16),("Going down...",18),("HELP!",5)],
5:[("Part TWO!",10),("Tiny belly HAIRS...",18),("rub FIBRES off your clothes...",34),("and PUSH them to the navel!",32)],
6:[("2009!",12),("A scientist noticed...",28),("Hairs form a FUNNEL!",36),("Fibres go straight in.",20)],
7:[("Part THREE!",12),("More belly hair...",24),("= MORE fluff!",23),("Less hair, less fluff.",20)],
8:[("Hair removed?",14),("Who'll build my SLIDE?!",34),("I'll be JOBLESS...",24)],
9:[("And the colour?",10),("Usually your clothes'...",24),("Blue?",5),("Leading theory: JEANS dye!",30)],
10:[("So navel fluff...",18),("NOT dirt!!",11),("A TRAP laid by HAIRS!",23),("Harmless. Just DON'T dig with a nail.",35)]}
caps=[]
for l,chunks in G.items():
    m=meta[l-1]; s0=m['start']; e0=m['end']; ph=m['ph']
    bounds=[(ph[k][1]+ph[k+1][0])/2 for k in range(len(ph)-1)]
    tot=sum(w for _,w in chunks); acc=0; cuts=[]
    for _,w in chunks[:-1]:
        acc+=w; f=s0+(e0-s0)*acc/tot
        near=min(bounds,key=lambda b:abs(b-f)) if bounds else f
        cuts.append(near if abs(near-f)<.4 else f)
    cuts=sorted(cuts); pts=[s0]+cuts+[e0]
    for (txt,_),a,b in zip(chunks,pts,pts[1:]): caps.append([round(a,2),round(b,2),txt])
for i in range(len(caps)-1):
    if 0<caps[i+1][0]-caps[i][1]<.35: caps[i][1]=caps[i+1][0]-.02
json.dump(caps,open('data/caps.json','w')); print(len(caps),'groups'); [print(c) for c in caps]
