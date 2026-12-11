# Audio + timing for Professor Kaalu "Stomach growl" 2026-12-11 (Hindi, everyday mystery). AI Awaaz V3 raw/l1..l11.mp3. NO background music. usage: python3 asm.py
import numpy as np, json, subprocess
from scipy.io import wavfile
SR=44100
SPK=['k','b','s','k','k','k','s','k','k','k','s']
TEMPO=[1.1,1.04,1.08,1.1,1.1,1.1,1.05,1.05,1.12,1.14,1.06]
CAP=[.18,.12,.15,.14,.14,.15,.2,.14,.15,.15,.18]
GAIN=[.092,.09,.094,.09,.09,.09,.09,.096,.088,.09,.094]
BEFORE=[.03,.7,.1,.12,.08,.1,.1,.08,.12,.12,.14]
TAIL=.7
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.004,e.max()*.018)   # gentle: whispered words must survive the trim
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+2200]; e=e[max(0,act[0]-300):act[-1]+2200]
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        while j<n and s[j]==s[k]: j+=1
        o.append(x[k:min(j,k+int(cap*SR))] if s[k] else x[k:j]); k=j
    return np.concatenate(o)
segs=[];T=[];t=0
for i,sp in enumerate(SPK):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-af','acompressor=threshold=0.05:ratio=3:attack=5:release=150:makeup=2','-ac','1','-ar',str(SR),f'data/in{i}.wav'],check=True)
    _,x=wavfile.read(f'data/in{i}.wav'); x=x.astype(float)/32768
    wavfile.write(f'data/tr{i}.wav',SR,(tight(x,CAP[i])*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/tr{i}.wav','-af',f'atempo={TEMPO[i]}',f'data/l{i}.wav'],check=True)
    _,y=wavfile.read(f'data/l{i}.wav'); y=y.astype(float)/32768
    if i==0: y=y[int(1.29*SR):]; y[:300]*=np.linspace(0,1,300)   # drop the opening breath noises so the hook starts in frame 1
    y=y/np.sqrt((y**2).mean())*GAIN[i]; y=np.tanh(y*1.1)/1.1
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); q=e<e.max()*.05
    ph=[[0.0,None]];k=0;n=len(y)
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        if q[k] and j-k>.09*SR and j<n and k>0: ph[-1][1]=round(k/SR,2); ph.append([round(j/SR,2),None])
        k=j
    ph[-1][1]=round(len(y)/SR,2)
    for a,(p0,p1) in enumerate(ph): wavfile.write(f'data/ph{i+1:02d}_{a:02d}.wav',SR,(y[int(p0*SR):int(p1*SR)]/max(.01,np.abs(y).max())*.8*32767).astype(np.int16))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),ph=[[round(t+a,2),round(t+b,2)] for a,b in ph]))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); rng=np.random.default_rng(11)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def whoosh(at,dur=.3,vol=.035):
    n=int(dur*SR); tt=np.arange(n)/SR; r=np.convolve(rng.standard_normal(n),np.ones(40)/40,'same'); add(r*np.sin(np.pi*tt/dur)**2,at,vol*3)
def plink(at,vol=.045):
    tt=np.arange(int(.18*SR))/SR; f=np.linspace(600,1500,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,vol)
def ding(at,vol=.045):
    tt=np.arange(int(.8*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6),at,vol)
def thud(at,vol=.1):
    tt=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(120-60*tt/.22)*tt)*np.exp(-tt*17),at,vol)
def growl(at,dur=.7,vol=.09):  # synthesised tummy gurgle: wobbling low tone with bubbles
    n=int(dur*SR); tt=np.arange(n)/SR
    f=95+45*np.sin(2*np.pi*3.1*tt)+25*np.sin(2*np.pi*7.7*tt); w=np.sin(2*np.pi*np.cumsum(f)/SR)
    am=.55+.45*np.sin(2*np.pi*13*tt); add((w+.35*np.sin(4*np.pi*np.cumsum(f)/SR))*am*np.sin(np.pi*tt/dur)**.7,at,vol)
growl(T[0]['end']-.75,.7,.07)          # ends before the hook pause
for i in (3,4,5,8,9): whoosh(T[i]['start']-.14)
plink(T[1]['start']-.05); thud(T[2]['start']-.08); thud(T[6]['start']-.06,.07); ding(T[7]['start']+.1); plink(T[10]['start']-.1)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
mix=v/np.abs(v).max()*.89+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b','s')}
for s,y,sp in segs:
    f=SR//30; h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(env,open('data/env.json','w')); json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
json.dump([],open('data/words.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
