# Audio + timing for FunWithKen "Sharks are older than trees" 2026-11-30. AI Awaaz V3 raw/l1..l7.mp3 (Kalu=Rudra 1.05 hook / 1.15, Battery=Veer 1.15). NO background music. usage: python3 asm.py
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.38,.22,.2,.4,.28,.3,.22]
GAIN=[.09,.09,.09,.09,.088,.08,.092]
BEFORE=[.05,.6,.2,.25,.25,.35,.45]
TAIL=1.4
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
for i,(sp,txt,cap,*_) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=cap.split(); SPK={'450':'fourhundredandfifty','385':'threehundredandeightyfive','65':'sixtyfive'}; w8=[len(SPK.get(re.sub(r'\W','',w),re.sub(r'\W','',w)))+1.5 for w in words]; c=0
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
whoosh(T[2]['start']-.3)                  # cut to the board
pop(T[2]['start']+.35,600,900,.04)        # shark marker pops
ding(T[2]['start']+ (T[2]['end']-T[2]['start'])*.55)  # 450 count-up lands
pop(T[3]['start']+.3,600,900,.04)         # tree marker pops
whoosh(T[4]['start']+ (T[4]['end']-T[4]['start'])*.62,.5,.03)  # into the moss world
pop(T[6]['start']+.1,500,760,.035)        # the first tree sprouts
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('b','k')}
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
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:36]) for d in T]
