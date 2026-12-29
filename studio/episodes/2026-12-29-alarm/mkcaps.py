# caption timing: weight phrases by Hindi text length inside each line, snap boundaries to nearby pauses
import json
M=json.load(open('data/meta.json'))['lines']
L=[
 (["क्या तूने कभी ध्यान दिया","अलार्म बजने से ठीक पहले","आँख अपने आप खुल जाती है"],["Ever NOTICED…","Just BEFORE the alarm rings…","your eyes open BY THEMSELVES?!"]),
 (["अरे अरे अरे","मैं बजने ही वाला था सच्ची","तूने मुझे बजने ही नहीं दिया","मेरी बेइज़्ज़ती हो गई"],["HEY! HEY! HEY!","I was about to RING!","You never let me ring!","I'm so embarrassed…"]),
 (["सुनो","ये इत्तेफ़ाक नहीं है","ये विज्ञान है","तेरा शरीर अलार्म से भी तेज़ निकला"],["Listen…","It's NOT luck!","It's SCIENCE!","Your body beat the alarm!"]),
 (["सुराग नंबर एक","सन् उन्नीस सौ निन्यानबे","वैज्ञानिकों ने पंद्रह लोगों को सुलाया","और रात भर उनका ख़ून जाँचते रहे"],["Clue #1","The year 1999","Scientists put 15 people to sleep","and tested their BLOOD all night"]),
 (["एक रात उनसे कहा गया","सुबह छह बजे उठा दिया जाएगा","और फिर","छह बजने से करीब एक घंटा पहले","उनके ख़ून में एक हार्मोन चढ़ने लगा"],["One night they were told…","You'll be woken at 6 AM","And then?","About 1 HOUR before 6…","a HORMONE started rising!"]),
 (["अब देखो","सुराग नंबर दो","जिन्हें बोला गया था नौ बजे उठाएँगे","और फिर","अचानक छह बजे जगा दिया","तैयारी ज़ीरो"],["Now WATCH!","Clue #2","Told: wake at 9 AM…","And then?","SUDDENLY woken at 6!","Preparation: ZERO"]),
 (["समझे","शरीर को पहले से पता था","उम्मीद ही असली अलार्म है","कोर्टिसोल धीरे-धीरे तुझे जगा दिया","कमाल है ना"],["Got it?!","Your body already KNEW…","EXPECTATION is the real alarm!","CORTISOL slowly wakes you up!","Pretty clever, no?"]),
 (["क्या","मेरी नौकरी चली गई","मैं रात भर जागा था यार","इंतज़ार में"],["WHAT?!","My JOB?! Gone…","I stayed up ALL NIGHT, man!","waiting for you…"]),
 (["पर ईमानदारी से","अध्ययन छोटा था","पंद्रह लोग बस इतने","वैज्ञानिक कहते हैं","रहस्य अब भी बाक़ी है"],["But honestly…","the study was SMALL!","Just 15 people.","Scientists say…","it's still a MYSTERY."]),
 (["तो सुनो","अलार्म से पहले आँख खुले","ग़ुस्सा मत करना","तेरा शरीर तुझसे भी तेज़ निकला","बस तेरी बात सुन ली थी"],["So LISTEN…","eyes open before the alarm?","Don't be angry…","Your body was FASTER than you!","It just heard you."]),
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
