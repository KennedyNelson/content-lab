# English caption groups timed on asm.py's phrase spans: (text, line, first phrase, last phrase)
import json
meta=json.load(open('data/meta.json'))['lines']
G=[("I just realized...",1,0,0),("WHAT?!",1,1,1),("After 80%...",1,2,2),("your phone SLOWS DOWN",1,3,3,0,.55),("ON PURPOSE?!",1,3,3,.55,1),
("20 to 80?",2,0,0),("ZOOM!",2,1,1),("And 80 to 100?",2,2,2),("OH NO!",2,3,3),("A TORTOISE could win!",2,4,4),
("Part ONE!",3,0,0),("Who lives in a BATTERY?",3,1,1),("Tiny PARTICLES!",3,2,2),("And they RUN...",3,3,3),("to find a SEAT?!",3,4,4),
("WHAT?! Hall EMPTY?!",4,0,1),("Just for ME?",4,2,2),("WOW WOW WOW!",4,3,3),("Sit here...",4,4,4),("or THERE?!",4,5,5),
("Part TWO!",5,0,0),("Hall is ALMOST FULL...",5,1,1),("Where does a newcomer SIT?",5,2,2),("Poor thing...",5,3,3),("squeezes past KNEES",5,4,4),("to find the LAST seat!",5,5,5),
("Excuse me...",6,0,0),("move your LEGS!",6,1,1),("WHAT?!",6,2,2),("TAKEN too?!",6,3,3),("Oh man...",6,4,4),
("And if you FORCE them in?",7,0,0),("Then particles...",7,1,1),("can stick OUTSIDE",7,2,2),("as METAL!",7,3,4),("That means battery DAMAGE!",7,5,7),
("STOP!",8,0,0),("SLOWLY!",8,1,1),("One by one!",8,2,2),("I'm the charging GUARD",8,3,3),("I thin the CROWD",8,4,4),("I SAVE your battery!",8,5,5),
("And the FUN part?",9,0,0),("In one test, a phone said:",9,1,1),("100 PERCENT!",9,2,2),("LIAR!",9,3,3),("It drank power 36 MORE minutes!",9,4,4),
("So that slowness...",10,0,0),("is NOT laziness.",10,1,1),("Your phone is SAVING",10,2,2),("its own LONG LIFE!",10,3,3)]
caps=[]
for g in G:
    txt,l,a,b=g[:4]; ph=meta[l-1]['ph']; s=ph[a][0]; e=ph[b][1]
    if len(g)>4: s,e=s+(e-s)*g[4], s+(e-s)*g[5]
    caps.append([round(s,2),round(e,2),txt])
for i in range(len(caps)-1):
    if 0<caps[i+1][0]-caps[i][1]<.35: caps[i][1]=caps[i+1][0]-.02
json.dump(caps,open('data/caps.json','w'))
print(len(caps),'groups')
