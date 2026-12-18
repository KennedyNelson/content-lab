# Hand-mapped word timing (the zipformer aligner missed whispered phrases). Spans are the measured voiced segments of
# data/vo.wav from the first asm pass, stored relative to each line's start (line 1 already shifted by CUT0); words are
# spread inside a span by letter count. usage: python3 asm.py; python3 words.py; python3 asm.py
import json,re
L=json.load(open('lines.json')); M=json.load(open('data/meta.json'))['lines']
OLD=[.05,7.885,11.925,16.338,21.47,27.729,30.457,36.603,40.083,47.3,51.136,54.199]
SP=[[("I just realized something!",1.21,2.18),("Every winter...",2.34,3.05),("a reindeer's eyes",3.2,4.18),("CHANGE COLOUR!",4.33,5.06),("From gold...",5.26,5.84),("to deep...",6.06,6.47),("BLUE!",6.69,7.12)],
[("Excuse me?!",7.89,8.53),("You noticed my",8.7,9.28),("EYES...",9.39,9.68),("before my antlers?",9.75,10.85),("Rude.",11.49,11.69)],
[("Up in the Arctic...",11.94,12.73),("winter means MONTHS of darkness.",12.96,14.74),("The sun?",14.89,15.33),("It barely shows up.",15.48,16.22)],
[("So my",16.38,17.39),("pupils stay wide open...",17.51,18.46),("ALL. WINTER. LONG!",18.84,20.02),("Exhausting.",20.34,21.22)],
[("And that does",21.51,21.98),("something WILD!",22.1,23.22),("Pressure builds up inside the eye...",23.43,24.73),("squeezes the mirror at the back...",24.9,26.02),("and the mirror turns BLUE!",26.29,27.58)],
[("Now the light bounces around in there...",28.39,29.32),("and I catch MORE of it!",29.62,30.28)],
[("In lab tests...",31.1,31.96),("the blue winter eyes were about",32.19,33.75),("a THOUSAND",33.89,34.66),("times more sensitive to light!",34.79,36.43)],
[("The catch?",36.61,37.2),("Everything's a little...",37.43,38.17),("fuzzy...",38.47,38.7),("Pfft!",38.89,38.99),("SMALL",39.19,39.46),("PRICE!",39.55,39.82)],
[("And there's more.",40.12,40.9),("Reindeer see ULTRAVIOLET!",41.11,42.28),("Snow reflects it...",42.44,43.22),("but lichen,",43.44,44.1),("their dinner,",44.27,44.85),("swallows it...",45.02,45.54),("so it shows up",45.69,46.25),("DARK",46.44,46.64),("on the white!",46.75,47.15)],
[("Ooh, snack!",47.31,47.98),("Snack...",48.26,48.6),("snack...",48.84,49.12),("WAIT.",49.33,49.56),("WOLF?!",49.71,49.95),("Nope, nope, BYE!",50.2,50.8)],
[("Gold eyes for summer...",51.15,52.55),("blue eyes for winter...",52.8,53.92)],
[("Night mode?",54.23,54.76),("PLEASE!",55.05,55.45),("I had it...",55.5,56.7),("FIRST!",56.89,57.17)]]
CUT=1.13; W=[]
for i,groups in enumerate(SP):
    assert ' '.join(g[0] for g in groups)==L[i][1], (i,' '.join(g[0] for g in groups),L[i][1])
    for txt,a,b in groups:
        if i==0: a-=CUT; b-=CUT
        a=a-OLD[i]+M[i]['start']; b=b-OLD[i]+M[i]['start']
        ws=txt.split(); wl=[len(re.sub(r'\W','',w))+1.5 for w in ws]; c=0
        for w,g in zip(ws,wl):
            s=a+(b-a)*c/sum(wl); c+=g; e=a+(b-a)*c/sum(wl)
            W.append(dict(w=w,line=i,spk=L[i][0],s=round(s,3),e=round(e,3)))
json.dump(W,open('data/words.json','w')); print(len(W),'words')
