# Audio + timing for FunWithKen "plants don't clean your air" Short 2026-12-03. AI Awaaz V3 raw/l1..l8.mp3 (Kalu=Rudra, Battery=Veer). NO background music.
# sfx: synthesised faint city-traffic hum through the window (room scenes), whoosh/pop/ding on the board, soft pot pops in the payoff jungle.
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.3,.22,.24,.3,.22,.28,.22,.2]
GAIN=[.086,.09,.088,.088,.07,.088,.09,.08]
BEFORE=[.15,.62,.3,.3,.35,.3,.3,.5]   # .62 = real silence after the hook; .5 = beat before the deadpan payoff
TAIL=2.3
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.012,e.max()*.05)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+1500]; e=e[max(0,act[0]-300):act[-1]+1500]
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        if s[k]:
            while j<n and s[j]: j+=1
            o.append(x[k:k+min(j-k,int(cap*SR))])
        else:
            while j<n and not s[j]: j+=1
            o.append(x[k:j])
        k=j
    return np.concatenate(o)
segs=[];T=[];W=[];t=0
SPK={'2019':'twentynineteen','100':'onehundred','1000':'onethousand'}
for i,(sp,txt,cap,*_) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=cap.split(); w8=[len(SPK.get(re.sub(r'\W','',w),re.sub(r'\W','',w)))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),text=txt))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def pop(at,f0=880,f1=1320,vol=.05):
    tt=np.arange(int(.12*SR))/SR; f=np.linspace(f0,f1,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*38),at,vol)
def tick(at,vol=.03):
    tt=np.arange(int(.03*SR))/SR; add(np.sin(2*np.pi*2400*tt)*np.exp(-tt*140),at,vol)
def whoosh(at,dur=.45,vol=.035):
    n=int(dur*SR); w=np.random.default_rng(7).standard_normal(n); k=np.exp(-((np.arange(n)/n-.45)**2)/.04)
    w=np.convolve(w,np.ones(40)/40,'same')*k; add(w/np.abs(w).max(),at,vol)
def ding(at,vol=.035):
    tt=np.arange(int(.9*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*1976*tt))*np.exp(-tt*5),at,vol)
def ring(at,vol=.03):  # Indian ringback: 400 Hz x 25 Hz, 0.4 on 0.2 off 0.4 on
    for o in (0,.6):
        tt=np.arange(int(.4*SR))/SR; s=np.sin(2*np.pi*400*tt)*(.6+.4*np.sin(2*np.pi*25*tt)); s*=np.minimum(1,np.minimum(tt,.4-tt)/.02); add(s,at+o,vol)
def rain(a,b,vol=.012):  # soft rain room tone, fades in/out
    n=int((b-a)*SR); w=np.random.default_rng(3).standard_normal(n); w=w-np.convolve(w,np.ones(9)/9,'same'); w=np.convolve(w,np.ones(3)/3,'same')
    f=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(.6*SR)); add(w/np.abs(w).max()*f,a,vol)
def rumble(a,b,vol=.016):  # soft metro carriage rumble, fades in/out
    n=int((b-a)*SR); w=np.random.default_rng(5).standard_normal(n); w=np.convolve(w,np.ones(220)/220,'same')
    tt=np.arange(n)/SR; w*= (1+.25*np.sin(2*np.pi*.9*tt)); f=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(.5*SR)); add(w/np.abs(w).max()*f,a,vol)
def clack(at,vol=.02):
    for o in (0,.13):
        tt=np.arange(int(.08*SR))/SR; s=np.random.default_rng(int(at*100)).standard_normal(len(tt)); s=np.convolve(s,np.ones(30)/30,'same'); add(s/np.abs(s).max()*np.exp(-tt*50),at+o,vol)
def hum(a,b,vol=.010):  # faint muffled city traffic through a closed window, fades in/out
    n=int((b-a)*SR); w=np.random.default_rng(11).standard_normal(n); w=np.convolve(w,np.ones(400)/400,'same')
    tt=np.arange(n)/SR; w*=(1+.3*np.sin(2*np.pi*.23*tt)); f=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(.5*SR)); add(w/np.abs(w).max()*f,a,vol)
def wt(w,line): return next(k['s'] for k in W if k['line']==line and re.sub(r'\W','',k['w']).lower().startswith(w))
B0=T[2]['start']-.25; B1=T[4]['start']-.2
hum(0,B0+.1); hum(B1-.1,DUR)
whoosh(B0-.1)                                 # into the board
pop(wt('tiny',2),600,900,.04)                 # sealed box card
pop(wt('not',2),500,700,.035)                 # NOT YOUR ROOM chip
pop(wt('review',3)-.1,700,1050,.035)          # 2019 review chip
ding(wt('1000',3)+.6,.03)                     # 1,000 lands
whoosh(B1-.15,.45,.025)                       # back to the room
P0=T[7]['end']+.15
for k in range(14): pop(P0+k*.11,420+k*25,600+k*30,.022)   # pots popping in
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b')}
for s,y,sp in segs:
    f=SR//30; e=np.abs(y); h=int(.012*SR); e=np.convolve(e,np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
mix=np.clip(v+sfx,-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=[[d['sp'],d['start'],d['end']] for d in T]),open('data/meta.json','w')); json.dump(env,open('data/env.json','w'))
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:40]) for d in T]
