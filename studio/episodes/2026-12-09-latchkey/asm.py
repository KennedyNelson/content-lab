# Audio + timing for Professor Kaalu "Door-key pee rush" 2026-12-09 (Hindi). AI Awaaz V3 Expressive raw/l1..l11.mp3. NO background music. usage: python3 asm.py
import numpy as np, json, subprocess
from scipy.io import wavfile
SR=44100
SPK=['k','b','k','k','r','k','k','k','k','k','b']
CAP=[.26,.2,.2,.2,.2,.2,.2,.2,.2,.24,.24]
GAIN=[.092,.088,.092,.09,.092,.09,.092,.09,.09,.088,.092]
BEFORE=[.04,.7,.12,.1,.1,.1,.1,.18,.14,.14,.2]
TAIL=.7
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.010,e.max()*.045)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+2200]; e=e[max(0,act[0]-300):act[-1]+2200]
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        while j<n and s[j]==s[k]: j+=1
        o.append(x[k:min(j,k+int(cap*SR))] if s[k] else x[k:j]); k=j
    return np.concatenate(o)
segs=[];T=[];t=0
for i,sp in enumerate(SPK):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    y=y/np.sqrt((y**2).mean())*GAIN[i]; y=np.tanh(y*1.1)/1.1
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); q=e<e.max()*.06
    ph=[[0.0,None]];k=0;n=len(y)
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        if q[k] and j-k>.1*SR and j<n and k>0: ph[-1][1]=round(k/SR,2); ph.append([round(j/SR,2),None])
        k=j
    ph[-1][1]=round(len(y)/SR,2)
    for a,(p0,p1) in enumerate(ph): wavfile.write(f'data/ph{i+1:02d}_{a:02d}.wav',SR,(y[int(p0*SR):int(p1*SR)]/max(.01,np.abs(y).max())*.8*32767).astype(np.int16))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),ph=[[round(t+a,2),round(t+b,2)] for a,b in ph]))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); rng=np.random.default_rng(7)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def whoosh(at,dur=.3,vol=.04):
    n=int(dur*SR); tt=np.arange(n)/SR; r=np.convolve(rng.standard_normal(n),np.ones(40)/40,'same'); add(r*np.sin(np.pi*tt/dur)**2,at,vol*3)
def plink(at,vol=.05):
    tt=np.arange(int(.18*SR))/SR; f=np.linspace(600,1500,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,vol)
def ding(at,vol=.05):
    tt=np.arange(int(.8*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6),at,vol)
def thud(at,vol=.11):
    tt=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(120-60*tt/.22)*tt)*np.exp(-tt*17),at,vol)
def jingle(at,vol=.045):
    for j,f in enumerate((3520,4186,3136,4699)):
        tt=np.arange(int(.25*SR))/SR; add(np.sin(2*np.pi*f*tt)*np.exp(-tt*16),at+j*.07,vol)
plink(0.0,.06)
for i in (2,3,5,7,8,9): whoosh(T[i]['start']-.14)
thud(T[1]['start']-.06); thud(T[4]['start']-.05); jingle(T[5]['start']+2.2); thud(T[6]['start']-.05); ding(T[8]['start']+2.4,.045); plink(T[7]['start']+.1); thud(T[10]['start']-.1,.08)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
mix=v/np.abs(v).max()*.89+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b','r')}
for s,y,sp in segs:
    f=SR//30; h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(env,open('data/env.json','w')); json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
json.dump([],open('data/words.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
