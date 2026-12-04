# Audio + timing for FunWithKen "Facebook is turning into a graveyard" Short 2026-12-04. AI Awaaz V3 raw/l1..l8.mp3 (Kalu=Rudra 5322, Battery=Veer 5333). NO background music.
# sfx (synthesised, light): faint wedding-party murmur + distant shehnai-free hum in terrace scenes, phone shutter clicks (selfie, payoff photo), whoosh/pop/ding on the boards.
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.34,.3,.26,.3,.3,.3,.24,.42]
GAIN=[.088,.09,.088,.066,.088,.088,.09,.075]
BEFORE=[.2,.64,.28,.3,.3,.22,.28,.4]   # .64 = real silence after the hook
TAIL=2.4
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
SPK={'2070':'twentyseventy'}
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
def whoosh(at,dur=.45,vol=.035):
    n=int(dur*SR); w=np.random.default_rng(7).standard_normal(n); k=np.exp(-((np.arange(n)/n-.45)**2)/.04)
    w=np.convolve(w,np.ones(40)/40,'same')*k; add(w/np.abs(w).max(),at,vol)
def ding(at,vol=.035):
    tt=np.arange(int(.9*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*1976*tt))*np.exp(-tt*5),at,vol)
def shutter(at,vol=.05):  # phone camera click: two short filtered noise ticks
    for o,g in ((0,1),(.07,.7)):
        n=int(.035*SR); s=np.random.default_rng(int(at*1000)+int(o*100)).standard_normal(n); s=s-np.convolve(s,np.ones(6)/6,'same'); add(s/np.abs(s).max()*np.exp(-np.arange(n)/SR*120)*g,at+o,vol)
def murmur(a,b,vol=.012):  # faint party crowd murmur, band-limited noise with slow swells, fades in/out
    n=int((b-a)*SR); w=np.random.default_rng(13).standard_normal(n); w=np.convolve(w,np.ones(18)/18,'same'); w=w-np.convolve(w,np.ones(300)/300,'same')
    tt=np.arange(n)/SR; w*=(1+.35*np.sin(2*np.pi*.31*tt)+.2*np.sin(2*np.pi*.83*tt)); f=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(.5*SR)); add(w/np.abs(w).max()*f,a,vol)
def wt(w,line): return next(k['s'] for k in W if k['line']==line and re.sub(r'\W','',k['w']).lower().startswith(w))
B1a=T[2]['start']-.2; B1b=T[3]['start']-.2      # board 1 (Oxford chart)
B2a=wt('legacy',4)-.25; B2b=T[6]['start']-.2     # board 2 (legacy contact)
P0=T[7]['end']+.1                               # payoff photo
murmur(0,B1a+.1); murmur(B1b-.1,B2a+.1); murmur(B2b-.1,DUR)
shutter(.05,.04)                                # selfie click at the open
whoosh(B1a-.1); pop(wt('oxford',2),600,900,.035); ding(wt('2070',2)+.55,.03); whoosh(B1b-.15,.45,.025)
whoosh(B2a-.1,.45,.03); pop(wt('cant',5)+.05,500,700,.03); pop(wt('change',5),700,1050,.035); whoosh(B2b-.15,.45,.025)
shutter(P0,.05); pop(P0+.35,600,950,.03)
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
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:50]) for d in T]
