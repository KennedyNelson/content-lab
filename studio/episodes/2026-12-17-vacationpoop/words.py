# Caption timing: every spoken phrase (measured voice segments in data/meta.json) -> its words, spread by length. Phrase list must match asm.py output.
import json
M=json.load(open('data/meta.json'))['lines']
P=[ # (line, first segment, last segment, text)
(0,0,1,"Nobody talks about this..."),(0,2,2,"but it's day FOUR of my vacation..."),(0,3,3,"and I STILL can't..."),(0,4,4,"POOP!"),
(1,0,0,"Because I..."),(1,1,1,"am NOT WORKING"),(1,2,2,"in this place!"),
(2,1,1,"Who's there?"),(2,2,2,"WHO..."),(2,3,3,"is"),(2,4,4,"TALKING?!"),
(3,0,1,"Your GUT!"),(3,2,3,"And that thing..."),(3,4,4,"is not"),(3,5,5,"MY"),(3,6,6,"toilet."),
(4,0,0,"Relax..."),(4,1,1,"about 40% of travellers..."),(4,2,3,"all blocked up."),(4,4,4,"Just like YOU!"),
(5,0,0,"Forty percent?!"),(5,1,1,"But... but WHY?!"),
(6,0,0,"Because I run on a CLOCK!"),(6,2,2,"All night..."),(6,3,3,"shhh..."),(6,4,4,"I sleep."),(6,5,5,"You wake up..."),(6,7,7,"BOOM!"),(6,8,8,"I squeeze"),(6,9,9,"THREE times harder!"),
(7,0,0,"But YOU?!"),(7,1,1,"New time zone..."),(7,2,2,"up at NOON..."),(7,3,3,"and NO breakfast!"),
(8,0,0,"Excuse ME?!"),(8,1,1,"It's called..."),(8,2,2,"a VACATION!"),
(9,0,0,"Okay,"),(9,1,1,"FINE!"),(9,2,2,"I'm..."),(9,3,3,"SCARED!"),(9,4,4,"Strange bathroom!"),(9,5,5,"Travel STRESS!"),(9,6,6,"I just..."),(9,7,7,"freeze."),
(10,0,0,"Okay, okay!"),(10,1,1,"What... do you..."),(10,2,2,"WANT from me?!"),
(11,0,0,"Water!"),(11,1,1,"A real..."),(11,2,2,"vegetable."),(11,3,3,"Morning coffee..."),(11,4,4,"and when I knock?"),(11,5,5,"OPEN the door!"),
(12,0,0,"FINALLY!"),(12,2,2,"Home... sweet..."),(12,3,3,"ho—"),
(13,0,0,"Hold on..."),(13,1,1,"is that"),(13,2,2,"OUR toilet?!"),(13,3,3,"Oh, YES! RUN! RUN!")]
out=[]
for l,a,b,txt in P:
    s=M[l]['ph'][a][0]; e=M[l]['ph'][b][1]; w=txt.split(); n=[len(x)+1.5 for x in w]; t=s
    for x,k in zip(w,n):
        d=(e-s)*k/sum(n); out.append(dict(w=x,line=l,s=round(t,3),e=round(t+d,3),p=s)); t+=d
json.dump(out,open('data/words.json','w'))
