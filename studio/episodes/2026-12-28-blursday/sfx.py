# sfx for Blursday (exec'd inside asm.py). Voice + light synthesised sfx + library sfx; NO music.
[whoosh(B(i)-.12,.3,.035) for i in range(1,12)]
tick(.15,.03); [tick(.15+k*.5,.025) for k in range(1,9)]
[pop(wt('nobody',0)+k*.12,.045) for k in range(3)]; thud(wt('nobody',0),.12)
pluck(wt('saturday',1),520,.035); pluck(wt('sunday',1),620,.035); thud(wt('december',1),.18); [clatter(wt('december',1)+.05+k*.18,.035) for k in range(3)]
lib('huh.mp3',E(1)+.02,.5,.06)
[pop(wt('thousand',2)+k*.06,.02) for k in range(14)]; rise(wt('sneaky',2)-.2,.7,.025); pop(wt('feel',2),.05)
[pop(wt('sixtyfive',3)+k*.07,.02) for k in range(12)]; ding(wt('different',3),.05)
lib('meme-violin-sad-violin.mp3',wt('mondays',4)-.1,1.6,.03)
ticktock(B(5)+.3,wt('wednesday',5),.03); thud(wt('twice',5),.12)
fall(wt('monday',6),.7,.03); shimmer(wt('friday',6),.03,6,1046); drone(wt('middle',6)-.1,E(6)-wt('middle',6)+.2,.02)
lib('windows-xp-critical-error-full-version.mp3',wt('blank',7),.6,.06)
thud(wt('half',8),.14); rise(wt('bankholiday',8),.8,.025)
[click(wt(w,9),.05,1800) for w in ('alarm','office','school')]; [whoosh(wt('every',9)+k*.16,.25,.02) for k in range(5)]
thud(wt('what',10),.16)
chime(wt('switched',11),.045,1); shimmer(wt('switched',11)+.1,.022,7,784)
