import subprocess, json
SEG=[(3.18,11.05),(13.10,21.45),(26.28,34.80),(37.85,43.00),(60.38,65.85),(69.55,73.55)]
ZOOM=[1.00,1.09,1.00,1.12,1.00,1.09]   # alternate punch-ins hide jump cuts (hook starts wide)
# corrected words with SOURCE start times (sherpa timing, text fixed by Whisper cross-check)
W=[("three",3.32),("days",3.6),("a",3.96),("week,",4.12),("one",5.12),("hour",5.44),("session",5.85),("is",6.4),("all",6.72),("you",7.04),("need",7.24),("to",7.72),("build",8.08),("an",8.6),("elite",9.0),("level",9.6),("physique",10.12),
("I",13.2),("work",13.48),("9",13.88),("to",14.12),("5",14.4),("and",14.6),("I've",14.76),("been",14.88),("doing",15.04),("it",15.28),("for",15.44),("4",15.68),("years,",15.88),("but",16.64),("I've",16.96),("been",17.16),("able",17.36),("to",17.6),("balance",17.76),("it",18.16),("with",18.44),("my",18.68),("workout.",18.92),("It's",19.52),("not",19.84),("that",20.08),("complicated.",20.28),
("If",26.4),("you",26.6),("don't",26.8),("have",27.12),("time",27.24),("to",27.48),("go",27.64),("to",27.8),("the",27.92),("gym",28.08),("you",28.48),("can",28.56),("easily",28.72),("build",29.24),("a",30.12),("very",30.4),("good",30.6),("physique",30.8),("at",31.36),("your",31.56),("home.",31.84),("There",32.36),("are",32.55),("only",32.72),("three",33.12),("exercises",33.32),("that",34.0),("you",34.24),("need:",34.4),
("Push-ups,",38.0),("pull-ups",39.04),("and",39.92),("bodyweight",40.72),("squats.",41.5),
("Instead",60.48),("of",60.84),("going",61.04),("for",61.44),("a",61.68),("thousand",61.8),("variations,",62.16),("let's",63.72),("focus",64.04),("on",64.4),("the",64.52),("basics.",64.68),
("Stick",69.8),("with",70.12),("it",70.32),("and",70.72),("you",70.84),("will",71.12),("get",71.4),("the",71.68),("results",71.76),("that",72.12),("you",72.32),("are",72.4),("looking",72.52),("for.",72.88)]
off=[];t=0
for a,b in SEG: off.append(t); t+=b-a
total=t; print('total',round(total,2),'offsets',[round(o,2) for o in off])
def edit_time(s):
    for (a,b),o in zip(SEG,off):
        if a-0.15<=s<=b: return o+max(0,s-a)
    raise SystemExit(f'word at {s} outside segments')
words=[]
for i,(w,s) in enumerate(W):
    st=edit_time(s)
    words.append({'w':w,'s':round(st,2)})
for i,x in enumerate(words):
    nxt=words[i+1]['s'] if i+1<len(words) else total
    x['e']=round(min(nxt-0.02, x['s']+0.55) if nxt-x['s']<0.6 else x['s']+0.55,2)
    if nxt<=x['s']: x['e']=round(x['s']+0.2,2)
json.dump(words,open('edit.words.json','w'),indent=0)
fc=[];ins=[]
for i,((a,b),z) in enumerate(zip(SEG,ZOOM)):
    d=b-a
    fc.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,scale=iw*{z}:ih*{z}:flags=lanczos,crop=1080:1920:(iw-1080)/2:(ih-1920)*0.18[v{i}]")
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={d-0.03:.3f}:d=0.03[a{i}]")
    ins.append(f"[v{i}][a{i}]")
fc.append("".join(ins)+f"concat=n={len(SEG)}:v=1:a=1[v][a]")
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','raw/work.mp4','-filter_complex',';'.join(fc),'-map','[v]','-map','[a]','-r','30','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','edit.mp4'],check=True)
print('ok')
