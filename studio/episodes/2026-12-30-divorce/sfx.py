# SFX cues for the divorce-season Short (voice + light synthesised sfx + 3 library sfx; NO music). Called from asm.py with its globals.
import numpy as np
def cues(g):
    SR,put,tone,band,wt,B,E=g['SR'],g['put'],g['tone'],g['band'],g['wt'],g['B'],g['E']
    whoosh,thud,ding,pop,pluck,rise,fall,tick,click,shimmer,lib,chime,drone,bell=[g[k] for k in ('whoosh','thud','ding','pop','pluck','rise','fall','tick','click','shimmer','lib','chime','drone','bell')]
    def clink(at,gg=.04): put(tone(2093,.6,.25,(1,.4,.2)),at,gg); put(tone(2637,.5,.2,(1,.3)),at+.01,gg*.7)
    def paper(at,d=.35,gg=.05): n=int(d*SR); tt=np.arange(n)/n; put(band(np.random.randn(n),1500,7000)*np.sin(np.pi*tt)**1.5*(.6+.4*np.sin(2*np.pi*14*tt)),at,gg)
    def flip(at,gg=.05): paper(at,.22,gg); click(at+.18,gg*.8,1300)
    # 1 hook: quiet room tone, clink, low bell on SEASON
    drone(0,E(0)-.1,.014); clink(.15,.03); bell(.9,.012); thud(wt('season',0),.16); lib('undertakers-bell.mp3',wt('season',0)+.02,.32,.09)
    # 2 board: whoosh, count-up ticks, draw-on rise, pops on peaks
    whoosh(B(1)-.12,.3,.045); [tick(B(1)+.7+k*.07,.025) for k in range(12)]; rise(wt('and',1),2.4,.022); pop(wt('march',1),.06); ding(wt('march',1)+.05,.035); pop(wt('august',1),.07); ding(wt('august',1)+.05,.04)
    # 3 Kalu panic
    whoosh(B(2)-.1,.3,.035); thud(wt('wait',2,1),.12); lib('huh.mp3',wt('oh',2)-.05,.45,.06)
    # 4 months board
    whoosh(B(3)-.25,.35,.045); pop(wt('bingo',3),.06); shimmer(wt('winter',3),.018,5,1318); pluck(wt('summer',3),660,.04); [paper(wt('boom',3)-.3+k*.07,.12,.04) for k in range(4)]; thud(wt('boom',3),.16); thud(wt('paperwork',3),.12)
    # 5 smile: clink, portrait eyes slide
    clink(B(4)+.1,.035); [tick(wt('mother',4)+k*.05,.02) for k in range(4)]; fall(wt('watching',4),.5,.025)
    # 6 why then
    whoosh(B(5)-.25,.35,.045); shimmer(wt('sacred',5),.02,6,1046); thud(wt('taboo',5),.12); [tick(wt('wait',5)+k*.25,.03) for k in range(3)]; rise(wt('hope',5)-.4,.5,.03); chime(wt('hope',5)+.05,.03)
    # 7-8 gift then empty
    shimmer(B(6)+.1,.02,6,1568); bell(wt('fix',6),.012); pop(wt('doesnt',7),.08); lib('spongebob-fail.mp3',wt('doesnt',7)+.25,1.6,.07)
    # 9 time board + calendar flip
    whoosh(B(8)-.25,.35,.045); pop(wt('money',8),.05); pop(wt('lawyer',8),.05); pop(wt('courage',8),.06); flip(wt('so',8)+.1); flip(wt('so',8)+.35); thud(wt('march',8),.14)
    # 10 payoff
    whoosh(B(9)-.1,.3,.03); drone(B(9),E(9)-B(9)+.5,.012); pluck(wt('not',9),392,.035); chime(wt('hope',9),.03); ding(wt('fix',9)+.05,.035)
