# Audio + timing, Professor Kaalu "1000 bottles, 10 strips" 2026-12-04. AI Awaaz V3 raw/l1..l9.mp3. NO background music. usage: python3 asm.py
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.14,.16,.18,.16,.18,.24,.14,.3,.3]
GAIN=[.09]*9
BEFORE=[.04,.82,.08,.08,.08,.08,.08,.16,.3]
TAIL=.7
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.012,e.max()*.05)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+1500]; e=e[max(0,act[0]-300):act[-1]+1500]
    s=e<th; o=[];k=0;n=len(x);ns=0
    while k<n:
        j=k
        if s[k]:
            while j<n and s[j]: j+=1
            c_=cap[min(ns,len(cap)-1)] if isinstance(cap,list) else cap
            if j-k>int(.12*SR) and k>0: ns+=1
            o.append(x[k:k+min(j-k,int(c_*SR))])
        else:
            while j<n and not s[j]: j+=1
            o.append(x[k:j])
        k=j
    return np.concatenate(o)
segs=[];T=[];W=[];t=0
for i,(sp,hi,txt,_dir) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=txt.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),text=txt))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N)
sfx=np.zeros(N); rng=np.random.default_rng(7)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def whoosh(at,dur=.35,vol=.07):
    n=int(dur*SR); tt=np.arange(n)/SR; r=rng.standard_normal(n); k=np.ones(40)/40; r=np.convolve(r,k,'same'); env=np.sin(np.pi*tt/dur)**2; add(r*env,at,vol*3)
def pop(at,f0=880,f1=1320,vol=.1):
    tt=np.arange(int(.12*SR))/SR; f=np.linspace(f0,f1,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*38),at,vol)
def ding(at,vol=.1):
    tt=np.arange(int(.9*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*5),at,vol)
def tick(at,vol=.05):
    tt=np.arange(int(.03*SR))/SR; add(np.sin(2*np.pi*1900*tt)*np.exp(-tt*140),at,vol)
S=[d['start'] for d in T]; E=[d['end'] for d in T]
SFXLIST=[('whoosh',S[1]-.3),('whoosh',S[2]-.08),('whoosh',S[3]-.1),('pop',S[3]+.9),('pop',S[4]+1.2),('whoosh',S[5]-.1),('pop',S[5]+1.1),('whoosh',S[7]-.12),('ding',S[7]+.5),('whoosh',S[8]-.2),('ding',E[8]-.8)]
for k,a in SFXLIST:
    if k=='whoosh': whoosh(a,.35,.045)
    elif k=='pop': pop(a,vol=.08)
    else: ding(a,.07)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b','n')}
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
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:30]) for d in T]
