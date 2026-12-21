# Hand-mapped word timing: each line = list of (text, start, end) voiced runs measured on data/vo.wav (tools: whisper per run), relative to the ORIGINAL line starts S0; shifts with data/meta.json.
import json,re
S0=[.05,5.993,9.531,16.972,23.174,26.668,33.085,35.64,42.425,45.756,52.528]
R=[
[("Have you ever looked...",.09,.72),("at your dog's eyes when you come home?",1.01,2.95),("Look closer...",3.45,4.03),("Those are TEARS!",4.23,5.31)],
[("I'm NOT crying!",6.01,6.73),("It's just...",6.91,7.2),("you were gone...",7.3,7.97),("for seven",8.15,8.75),("YEARS!",8.85,9.4)],
[("Seven...",10.27,10.83),("hours.",10.95,11.57),("And that's almost exactly what scientists in Japan tested!",11.65,14.01),("Five to seven hours apart...",14.11,15.27),("and then?",15.39,15.79),("The owner walks IN!",15.91,16.87)],
[("They measured the dogs' tears...",16.99,18.37),("When their",18.47,18.72),("OWN person came back?",18.79,19.99),("The tears went",20.11,20.75),("UP!",20.85,21.08),("But when it was someone else they knew?",21.51,22.65),("Nothing.",22.77,22.97)],
[("You're HOME!",23.19,24.09),("Oh...",24.77,25.05),("it's just...",25.31,25.8),("Steve.",26.03,26.55)],
[("They don't roll down like ours.",26.69,27.95),("Their eyes just...",28.51,29.23),("fill up.",29.35,29.65),("And the reason?",29.73,30.25),("Probably",30.37,30.83),("oxytocin!",30.91,31.77),("The LOVE",31.91,32.39),("hormone!",32.49,32.97)],
[("So... I'm",33.59,33.9),("not dramatic?",34.09,34.7),("I'm HORMONAL!",34.87,35.51)],
[("Another study",35.66,36.22),("filmed dogs left home alone.",36.36,37.7),("After half an hour?",38.14,38.88),("A small hello.",38.98,39.66),("After two hours?",39.78,40.52),("Three TIMES",40.64,41.44),("the tail wagging!",41.54,42.3)],
[("I hit the lamp?",42.45,43.08),("TWICE!",43.22,43.7),("No...",44.45,44.9),("regrets.",45.04,45.56)],
[("So this week...",46.38,47.02),("when you walk through that door?",47.28,48.5),("Don't rush past!",48.66,49.56),("For you, it's just...",50.12,50.98),("coming home.",51.12,51.68),("For them...",51.86,52.24)],
[("You",52.55,53.27),("came",53.59,54.25),("BACK!",54.57,55.25),("You always come back.",55.55,56.78)]]
L=json.load(open('lines.json')); M=json.load(open('data/meta.json'))['lines']; O=[]
for i,l in enumerate(R):
    assert ' '.join(r[0] for r in l).split()==L[i][1].split(),i
    d=M[i]['start']-S0[i]
    for txt,a,b in l:
        ws=txt.split(); k=[len(re.sub(r'\W','',w))+1.2 for w in ws]; c=0
        for w,g in zip(ws,k): O.append(dict(w=w,line=i,spk=L[i][0],s=round(a+d+(b-a)*c/sum(k),3),e=round(a+d+(b-a)*(c+g)/sum(k),3))); c+=g
json.dump(O,open('data/words.json','w')); print(len(O),'words')
