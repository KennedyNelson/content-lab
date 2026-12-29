# sound design for 2026-12-29 Samoa (exec'd by asm.py): synthesised whooshes/ticks/pops/thuds/chimes + 2 library sfx; NO music
for i in range(1,len(T)): whoosh(B(i)-(.0 if i==1 else .12),.4,.045)           # date-line sweep on every scene change
ticktock(.35, wt('saturday',0)-.05, .035)                      # midnight clock ticking in the hook
click(wt('saturday',0)-.02,.1,1300); thud(wt('saturday',0),.16)
pop(B(1)+.1,.06); thud(wt('friday',1)-.05,.14)
chalk(wt('jumped',2),.35,.03); rise(wt('jumped',2),.6,.03); pop(wt('thirtyfirst',2),.05)
thud(wt('deleted',3)-.05,.22); lib('undertakers-bell.mp3',wt('deleted',3)-.02,1.3,.11); pop(wt('plans',3),.05)
pluck(wt('business',4),330,.05); [pop(wt('new',4)-.9+k*.15,.03) for k in range(4)]
[pop(t0,.05) for t0 in (wt('friday',5),wt('weekend',5),wt('sunday',5),wt('monday',5))]; ding(wt('monday',5)+.2,.04)
rise(wt('hopped',6),.7,.03); swish(wt('crazy',6)+.15,.8,.05); fall(wt('crazy',6)+.2,.7,.03); thud(wt('opposite',6),.14)
bell(wt('american',7),.02); pop(wt('monday',7),.05); thud(wt('twice',7)-.03,.18); chime(wt('twice',7)+.05,.04)
pop(wt('two',8),.05); lib('spongebob-fail.mp3',wt('zero',8)+.25,2.2,.09)
pluck(wt('never',9),440,.04); chalk(wt('eighty',9),.5,.025); thud(wt('day',9),.12)
drone(B(10),E(10)-B(10)+.8,.02)
for k,t0 in enumerate([wt('first',10)+x for x in (0,.5,1.1,1.7,2.3,2.9)]): rise(t0-.5,.5,.012); pop(t0,.035)
chime(wt('last',10)+.1,.035)
