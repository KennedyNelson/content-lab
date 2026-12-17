# Audio + timing for FunWithKen "Why You Can't Poop on Vacation" 2026-12-17. AI Awaaz V3 raw/l1..l14.mp3. NO background music. usage: python3 asm.py
import numpy as np, json, subprocess
from scipy.io import wavfile
SR=44100
SPK=['k','g','k','g','g','k','g','g','k','g','k','g','k','g']
TEMPO=[1.06,1.14,1.08,1.18,1.2,1.06,1.18,1.2,1.12,1.2,1.1,1.18,1.14,1.08]
CUT={2:[(0,.28)],7:[(.95,1.6)],8:[(1.06,1.52)],11:[(1.8,2.16)],4:[(2.86,3.06)],12:[(0,.69),(1.85,2.36)]} # breaths/lead-ins removed, seconds in the first-pass (old tempo) line audio
OLD=[1.06,1.14,1.08,1.18,1.16,1.06,1.18,1.2,1.12,1.2,1.1,1.18,1.12,1.08]
CAP=[.22,.2,.16,.26,.2,.2,.18,.18,.16,.2,.16,.2,.2,.16]
GAIN=[.088,.094,.096,.094,.092,.094,.094,.094,.096,.088,.096,.094,.088,.098]
BEFORE=[.04,.62,.14,.16,.16,.1,.14,.14,.12,.26,.18,.14,.55,.12]
TAIL=2.15
def tight(x,cap,taildb=34):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.003,e.max()*.013)
    act=np.where(e>th)[0]; hi=np.where(e>e.max()*10**(-taildb/20))[0]
    end=min(act[-1]+1500,hi[-1]+int(.14*SR)); st=max(0,act[0]-300)
    x=x[st:end].copy(); e=e[st:end]; f=int(.03*SR); x[-f:]*=np.linspace(1,0,f)
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        while j<n and s[j]==s[k]: j+=1
        o.append(x[k:min(j,k+int(cap*SR))] if s[k] else x[k:j]); k=j
    return np.concatenate(o)
segs=[];T=[];t=0
for i,sp in enumerate(SPK):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-af','acompressor=threshold=0.05:ratio=3:attack=5:release=150:makeup=2','-ac','1','-ar',str(SR),f'data/in{i}.wav'],check=True)
    _,x=wavfile.read(f'data/in{i}.wav'); y=tight(x.astype(float)/32768,CAP[i])
    for a,b in sorted(CUT.get(i,[]),reverse=True):
        a=int(a*OLD[i]*SR); b=int(b*OLD[i]*SR); F=int(.012*SR); y[b:b+F]*=np.linspace(0,1,F)
        if a>F: y[a-F:a]*=np.linspace(1,0,F)
        y=np.concatenate([y[:a],y[b:]])
    wavfile.write(f'data/tr{i}.wav',SR,(np.clip(y,-1,1)*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/tr{i}.wav','-af',f'atempo={TEMPO[i]}',f'data/l{i}.wav'],check=True)
    _,y=wavfile.read(f'data/l{i}.wav'); y=y.astype(float)/32768
    y=y/np.sqrt((y**2).mean())*GAIN[i]; y=np.tanh(y*1.1)/1.1
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); q=e<e.max()*.05
    ph=[[0.0,None]];k=0;n=len(y)
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        if q[k] and j-k>.07*SR and j<n and k>0: ph[-1][1]=round(k/SR,2); ph.append([round(j/SR,2),None])
        k=j
    ph[-1][1]=round(len(y)/SR,2)
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),ph=[[round(t+a,2),round(t+b,2)] for a,b in ph]))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); rng=np.random.default_rng(17)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def noise(d,k): n=int(d*SR); return np.convolve(rng.standard_normal(n),np.ones(k)/k,'same')*np.sqrt(k)
def whoosh(at,dur=.3,vol=.02):
    r=noise(dur,40); tt=np.arange(len(r))/SR; add(r*np.sin(np.pi*tt/dur)**2,at,vol)
def plink(at,vol=.05):
    tt=np.arange(int(.18*SR))/SR; f=np.linspace(600,1500,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,vol)
def ding(at,vol=.05):
    tt=np.arange(int(.8*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6),at,vol)
def thud(at,vol=.11,f=120):
    tt=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(f-f*.5*tt/.22)*tt)*np.exp(-tt*17),at,vol)
def drip(at,vol=.05):
    tt=np.arange(int(.12*SR))/SR; f=np.linspace(900,1700,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*38),at,vol)
def ring(at,d=.45,vol=.045):
    tt=np.arange(int(d*SR))/SR; add((np.sin(2*np.pi*2050*tt)+.6*np.sin(2*np.pi*2730*tt))*(np.sin(2*np.pi*22*tt)>0)*np.exp(-tt*2),at,vol)
def slam(at,vol=.4):
    r=noise(.22,12); tt=np.arange(len(r))/SR; add(r*np.exp(-tt*26)*.5+np.sin(2*np.pi*70*tt)*np.exp(-tt*14),at,vol)
def flush(at,d=1.2,vol=.028):
    r=noise(d,14); tt=np.arange(len(r))/SR; add(r*np.minimum(tt/.15,1)*(1+.5*np.sin(2*np.pi*(7+4*tt)*tt))*np.minimum((d-tt)/.35,1),at,vol)
S=lambda i:T[i]['start']; E=lambda i:T[i]['end']
thud(S(1)+.02,.06); thud(S(2)-.02,.1)
for i in (4,6,11): whoosh(S(i)-.14)
whoosh(S(12)-.4,.4,.03)
json.dump(T,open('data/T.json','w'))
# cue sounds tied to words (data/cues_sfx.json written by hand after align)
try:
    for name,at,*a in json.load(open('sfx_cues.json')): globals()[name](at,*a)
except FileNotFoundError: pass
END=E(13)
for k in range(5): thud(END+.06+k*.13,.12,150)
slam(END+.78); flush(END+1.0,1.1)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
wavfile.write('data/voice.wav',SR,(v/np.abs(v).max()*.89*32767).astype(np.int16))
mix=v/np.abs(v).max()*.89+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','g')}
for s,y,sp in segs:
    f=SR//30; h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(env,open('data/env.json','w')); json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
