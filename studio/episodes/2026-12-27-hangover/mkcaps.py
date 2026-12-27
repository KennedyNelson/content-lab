# caption timing: weight phrases by Hindi text length inside each line, snap boundaries to nearby pauses
import json
M=json.load(open('data/meta.json'))['lines']
L=[ # (hindi chunks, english captions)
 (["काश किसी ने मुझे ये पहले बताया होता","नए साल की खुमारी","पानी की कमी नहीं है"],["I wish someone told me this…","The New Year HANGOVER…","is NOT just thirst!"]),
 (["क्या","हाँ","असली खेल तेरे शरीर के अंदर चल रहा है","एक रात की पूरी जंग"],["WHAT?!","Yes!","The real action is INSIDE you…","A whole night's WAR!"]),
 (["अरे मैं जिगर हूँ तेरा जिगर","रात भर शराब छानता रहा छानता रहा","अब थक गया हूँ"],["I'm your LIVER!","I filtered alcohol all night…","and now I'm tired…"]),
 (["मिथक एक","पानी पी लो खुमारी ग़ायब","नहीं यार पानी तो बस प्यास बुझाता है","खुमारी नहीं"],["Myth #1","Water cures it?!","Nope… water fixes THIRST","not the hangover!"]),
 (["असली वजह नंबर एक","सूजन","ओहो शराब शरीर में आग लगाती है","रोग-रक्षा तंत्र घबराकर अलार्म बजाता है","और सब कुछ दुखता है"],["Real cause #1","INFLAMMATION!","Alcohol lights a fire inside…","Your immune system hits the ALARM","and everything aches!"]),
 (["अलार्म अलार्म अलार्म","सिर","पेट","सब सूजा है","कोई बुझाओ अरे कोई तो बुझाओ"],["ALARM! ALARM!","Head…","Gut!","Everything's swollen…","Somebody put it OUT!"]),
 (["वजह नंबर दो","नींद","शराब से नींद जल्दी आती है","पर टुकड़े-टुकड़े टूटती है","और सुबह जल्दी खुल जाती है"],["Cause #2","SLEEP","Alcohol knocks you out fast…","but sleep breaks into PIECES","and you wake up early."]),
 (["अब सबसे बड़ा झटका","खुमारी तब सबसे ज़्यादा होती है","जब शराब तेरे ख़ून में लगभग ख़त्म हो चुकी होती है"],["The BIGGEST twist!","Hangover peaks…","when alcohol is almost GONE from your blood!"]),
 (["तो इलाज","साबित इलाज कोई नहीं","बस समय","पानी नींद हल्का खाना","और सबसे अच्छा बचाव कम पीना"],["So, the cure?","No PROVEN cure…","just TIME!","Water, sleep, light food","Best defence? DRINK LESS!"]),
 (["सुनो","सिरदर्द","वो बीमारी नहीं है","रात की दावत का बिल है"],["Listen…","That HEADACHE?!","It's not an illness…","It's the BILL for last night's party!"]),
]
out=[]
for i,(hi,en) in enumerate(L):
    m=M[i]; s,e=m['start'],m['end']; w=[len(h)+4 for h in hi]; tot=sum(w); t=s
    # cumulative boundaries
    b=[s]; 
    for x in w: b.append(b[-1]+(e-s)*x/tot)
    pauses=[ (p[0]+p[1])/2 for p in [[m['ph'][k][1],m['ph'][k+1][0]] for k in range(len(m['ph'])-1)]]
    for k in range(1,len(b)-1):
        near=min(pauses,key=lambda p:abs(p-b[k])) if pauses else b[k]
        if abs(near-b[k])<.45: b[k]=near
    for k,tx in enumerate(en): out.append([round(b[k]+(0 if k else -.02),2),round(b[k+1]-.04,2),tx])
json.dump(out,open('data/caps.json','w'),ensure_ascii=False); print(len(out)); 
for o in out: print(o)
