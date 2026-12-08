# Audio + timing for Professor Kaalu "Fall through Earth" 2026-12-08 (English, what-if). AI Awaaz V3 raw/l1..l8.mp3. NO background music. usage: python3 asm.py
import numpy as np, json, subprocess
from scipy.io import wavfile
SR=44100
SPK=['k','b','k','k','b','k','b','k']
TEMPO=[1.18,1.14,1.2,1.15,1.14,1.2,1.2,1.18]
CAP=[.14,.1,.11,.11,.1,.11,.11,.13]
GAIN=[.094,.096,.09,.09,.096,.09,.082,.094]
BEFORE=[.03,.7,.03,.04,.03,.04,.06,.2]
TAIL=.55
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
    y=tight(x,CAP[i])
    wavfile.write(f'data/tr{i}.wav',SR,(y*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/tr{i}.wav','-af',f'atempo={TEMPO[i]}',f'data/l{i}.wav'],check=True)
    _,y=wavfile.read(f'data/l{i}.wav'); y=y.astype(float)/32768
    y=y/np.sqrt((y**2).mean())*GAIN[i]; y=np.tanh(y*1.1)/1.1
    t+=BEFORE[i]
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3)))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); rng=np.random.default_rng(8)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def whoosh(at,dur=.3,vol=.04):
    n=int(dur*SR); tt=np.arange(n)/SR; r=np.convolve(rng.standard_normal(n),np.ones(40)/40,'same'); add(r*np.sin(np.pi*tt/dur)**2,at,vol*3)
def plink(at,vol=.05):
    tt=np.arange(int(.18*SR))/SR; f=np.linspace(600,1500,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,vol)
def ding(at,vol=.05):
    tt=np.arange(int(1.75*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6),at,vol)
def thud(at,vol=.11):
    tt=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(120-60*tt/.22)*tt)*np.exp(-tt*17),at,vol)
def slide(at,dur,f0,f1,vol=.03):
    tt=np.arange(int(dur*SR))/SR; f=np.linspace(f0,f1,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/dur),at,vol)
whoosh(0.0,.5,.05)
for i in (2,3,4,6): whoosh(T[i]['start']-.12)
plink(T[1]['start']-.1); thud(T[5]['start']+.02); slide(T[5]['start']+.7,1.5,700,260); ding(T[7]['start']+.05,.045); ding(T[7]['end']-.9,.045)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
wavfile.write('data/voice.wav',SR,(v/np.abs(v).max()*.89*32767).astype(np.int16))
mix=v/np.abs(v).max()*.89+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b')}
for s,y,sp in segs:
    f=SR//30; h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(env,open('data/env.json','w')); json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
json.dump([],open('data/words.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end']) for d in T]
