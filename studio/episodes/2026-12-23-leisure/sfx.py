# SFX cues for the leisure-sickness Short (voice + light synthesised sfx + 3 library sfx; NO music). Called from asm.py with its globals.
import numpy as np
def cues(g):
    SR,put,tone,band,wt,B,E=g['SR'],g['put'],g['tone'],g['band'],g['wt'],g['B'],g['E']
    whoosh,thud,ding,pop,pluck,rise,fall,tick,click,shimmer,lib,chime,drone=[g[k] for k in ('whoosh','thud','ding','pop','pluck','rise','fall','tick','click','shimmer','lib','chime','drone')]
    def whistle(at,d=.45,gg=.05):   # coach whistle: 2.6 kHz trill
        n=int(d*SR); tt=np.arange(n)/SR; f=2600+120*np.sign(np.sin(2*np.pi*28*tt)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,tt/.02)*np.minimum(1,(d-tt)/.05); put(x+band(np.random.randn(n),2000,4000)*.15,at,gg)
    def typing(a,b,gg=.03):
        k=a
        while k<b: click(k,gg*(.7+.6*np.random.rand()),1800+600*np.random.rand()); k+=.07+.05*np.random.rand()
    def slide(at,up=True,gg=.05): fall(at,.22,gg) if not up else rise(at,.22,gg)
    def paper(at,d=.5,gg=.05): n=int(d*SR); tt=np.arange(n)/n; put(band(np.random.randn(n),1500,7000)*np.sin(np.pi*tt)**1.5*(.6+.4*np.sin(2*np.pi*14*tt)),at,gg)
    # 1 hook
    typing(.1,wt('sick',0)-.1); drone(.0,4.4,.018); pluck(wt('waits',0),330,.04); pluck(wt('holiday',0),392,.035); thud(wt('sick',0),.16)
    # 2 yesss
    whoosh(B(1)-.1,.3,.04); pop(wt('yesss',1),.06); shimmer(wt('yesss',1)+.05,.025,6,988); rise(wt('ten',1)-.1,.7,.03); tick(wt('wait',1),.06); lib('huh.mp3',E(1)+.02,.35,.07)
    # 3 name / survey
    whoosh(B(2)-.12,.32,.04); thud(wt('leisure',2),.12); shimmer(wt('sickness',2),.02,5,784); pop(wt('one',2),.05); [tick(wt('one',2)+.1+k*.09,.025) for k in range(14)]; ding(wt('thousand',2)+.2,.04); [pop(wt('three',2)+k*.12,.045) for k in range(3)]
    # 4 why me
    whoosh(B(3)-.1,.3,.04); thud(wt('me',3),.15)
    # 5 cortisol pops up
    rise(B(4)-.3,.4,.03); pop(B(4)+.05,.06); paper(wt('clocked',4)-.1,.3,.04); click(wt('out',4),.08,1200); [paper(wt('three',4)+k*.25,.18,.03) for k in range(3)]; whistle(wt('running',4)+.1,.35,.04)
    # 6 meet board
    whoosh(B(5)-.1,.3,.04); pop(wt('meet',5),.05); pop(wt('adrenaline',5),.05); pluck(wt('stress',5),523,.04); rise(wt('boost',5)-.1,.7,.03); fall(wt('dull',5),.6,.03)
    # 7 muted x2
    whoosh(B(6)-.1,.3,.04); slide(wt('muted',6)-.05,False,.06); thud(wt('muted',6),.12); slide(wt('muted',6,1)-.05,False,.06); lib('punch-gaming-sound-effect-hd.mp3',wt('muted',6,1),.45,.08); slide(wt('holding',6),False,.05)
    # 8 drop, loud
    whoosh(B(7)-.1,.35,.035); fall(wt('drop',7)-.2,.8,.035); [slide(wt('everything',7)+k*.3,True,.025) for k in range(4)]; lib('windows-xp-critical-error-full-version.mp3',wt('loud',7),.9,.08)
    # 9 bill
    whoosh(B(8)-.1,.3,.035); thud(wt('relax',8)-.2,.08); paper(wt('bill',8)-.5,.55,.06); thud(wt('bill',8),.14)
    # 10 honest
    whoosh(B(9)-.1,.3,.04); pluck(wt('proof',9),440,.04); pluck(wt('busy',9),494,.04); pluck(wt('holiday',9),554,.04); [pop(wt('holiday',9)+.2+k*.1,.035) for k in range(5)]
    # 11 coach
    whoosh(B(10)-.1,.3,.04); whistle(B(10)+.02,.4,.045); whoosh(wt('dont',10)+.25,1.2,.03); thud(wt('crashland',10)+.6,.06); pop(wt('sleep',10),.05); pop(wt('walk',10),.05); pop(wt('wash',10),.06); shimmer(wt('wash',10)+.1,.02,5,1046)
    # 12 payoff
    whoosh(B(11)-.1,.3,.04); pluck(wt('fine',11),392,.04); rise(wt('starting',11),.8,.03); whistle(wt('training',11),.3,.04); ding(wt('training',11)+.05,.045); fall(wt('to',11),.7,.03); chime(wt('nothing',11)+.15,.035)
