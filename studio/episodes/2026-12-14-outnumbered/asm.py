# Audio + timing for FunWithKen Short "For every person alive, 14 are dead" (2026-12-14). AI Awaaz V3 (speeds set at generation); raw/l1..l10.mp3. usage: python3 asm.py
# Voice + light synthesised sfx (brick snaps, ghost air, ding, thud, phone buzz) + one short library sting. NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; L=json.load(open('lines.json'))
CAP =[.16,.12,.14,.16,.18,.12,.14,.12,.14,.28]
SPD =[1.14,1.12,1.22,1.18,1.16,1.12,1.22,1.1,1.2,1.12]
GAIN=[.1,.1,.1,.095,.095,.1,.1,.1,.1,.095]
BEFORE=[.05,.72,.14,.14,.18,.12,.14,.12,.16,.2]
TAILDB=[26,28,26,26,30,28,26,28,26,30]
TAIL=1.3
def tight(x,cap,taildb):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.003,e.max()*.012)
    act=np.where(e>th)[0]; hi=np.where(e>e.max()*10**(-taildb/20))[0]
    end=min(act[-1]+1500,hi[-1]+int(.16*SR)); st=max(0,act[0]-300)
    x=x[st:end].copy(); e=e[st:end]; f=int(.03*SR); x[-f:]*=np.linspace(1,0,f)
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
for i,(sp,txt,*_d) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i],TAILDB[i])
    wavfile.write(f'data/t{i}.wav',SR,(y*32767).astype(np.int16))
    if SPD[i]!=1.0:
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/t{i}.wav','-filter:a',f'atempo={SPD[i]}',f'data/p{i}.wav'],check=True); _,y=wavfile.read(f'data/p{i}.wav'); y=y.astype(float)/32768
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    # phrase starts (after a pause >0.12 s) for visual cues
    q=~voiced; ph=[0.0];k=0;n=len(y)
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        if q[k] and j-k>.12*SR and j<n and k>0: ph.append(round(j/SR,2))
        k=j
    words=txt.split(); w8=[(len(re.sub(r'\D','',w))*5 if re.search(r'\d',w) else len(re.sub(r'\W','',w)))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),ph=[round(t+p,2) for p in ph],text=txt))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N)
def put(x,at,g=1.):
    i0=int(at*SR)
    if i0>=N or i0<0: return
    x=x[:N-i0]; sfx[i0:i0+len(x)]+=x*g
def env_ad(n,a=.005,r=.2): tt=np.arange(n)/SR; return np.minimum(1,tt/a)*np.exp(-tt/r)
def tone(f,d,r=.18,harm=(1,.35,.12)):
    tt=np.arange(int(d*SR))/SR; x=sum(a*np.sin(2*np.pi*f*(k+1)*tt) for k,a in enumerate(harm)); return x*env_ad(len(tt),.004,r)
def band(x,lo,hi): bb,aa=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(bb,aa,x)
def chalk(at,d=.6,g=.035):     # chalk scratch: band-passed noise with stroke-by-stroke tremolo
    n=int(d*SR); x=band(np.random.randn(n),1800,6500); tt=np.arange(n)/SR
    am=(.55+.45*np.abs(np.sin(2*np.pi*7*tt+np.random.rand()*3)))*np.minimum(1,tt/.02)*np.minimum(1,(d-tt)/.05); put(x*am,at,g)
def swish(at,d=.45,g=.05):     # eraser wipe
    n=int(d*SR); x=band(np.random.randn(n),300,2500); tt=np.arange(n)/n; put(x*np.sin(np.pi*tt)**2,at,g)
def click(at,g=.08,f=2400):     # blinker relay tick
    tt=np.arange(int(.03*SR))/SR; put(np.sin(2*np.pi*f*tt)*env_ad(len(tt),.0005,.006)+band(np.random.randn(len(tt)),1500,5000)*env_ad(len(tt),.0005,.004)*.6,at,g)
def ding(at,g=.06): put(tone(1318,.9,.35,(1,.2,.05)),at,g)
def thud(at,g=.22): tt=np.arange(int(.25*SR))/SR; put(np.sin(2*np.pi*(90-120*tt)*tt)*env_ad(len(tt),.003,.08),at,g)
def lib(f,at,dur,g):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','../../sfx_library/downloaded_by_user/'+f,'-t',str(dur),'-ac','1','-ar',str(SR),'data/s.wav'],check=True); _,x=wavfile.read('data/s.wav'); x=x.astype(float)/32768; x=x/(np.abs(x).max() or 1)*g
    n=int(.12*SR); x[-n:]*=np.linspace(1,0,n); put(x,at)
B=lambda i:T[i]['start']; E=lambda i:T[i]['end']
def snap(at,g=.07):            # plastic brick click: two short bright transients
    for k,(f,d) in enumerate(((3200,.0),(2100,.018))):
        tt=np.arange(int(.035*SR))/SR; put((np.sin(2*np.pi*f*tt)*.6+band(np.random.randn(len(tt)),2000,7000))*env_ad(len(tt),.0004,.007),at+d,g*(1-.4*k))
def air(at,d=.9,g=.035):       # ghost air: soft rising band noise
    n=int(d*SR); tt=np.arange(n)/n; x=band(np.random.randn(n),400,1800); put(x*np.sin(np.pi*tt)**2,at,g)
def buzz(at,g=.05):
    for k in range(2): tt=np.arange(int(.32*SR))/SR; put(np.sign(np.sin(2*np.pi*150*tt))*.5*band(np.random.randn(len(tt)),80,400)*0+np.sin(2*np.pi*150*tt)*(np.sin(2*np.pi*30*tt)>0)*env_ad(len(tt),.01,.3),at+k*.45,g)
np.random.seed(4)
for k in range(5): snap(0.02+k*.11,.05)                  # frame 1: the brick figure snaps onto the plate
for k in range(14): snap(E(0)-.95+k*.06,.035)   # 14 ghost bricks clicking in on FOURTEEN... dead
thud(E(0)-.15,.18)
air(B(1)-.1,.6,.03)
for k in range(10): snap(B(2)+3.2+k*.18,.04)              # brick tower stacks up during 117 BILLION
ding(E(2)-.25,.05)
air(B(3)+.1,.5,.03); lib('undertakers-bell.mp3',E(3)+.03,1.4,.1)
air(B(4)-.4,1.2,.05)
thud(B(5)+.1,.12)
air(B(6)-.2,.6,.03)
for k in range(8): snap(B(6)+.6+k*.22,.03)                # timeline bricks laid
thud(E(6)-.35,.14)
snap(B(7)+.02,.06)
air(B(8)-.2,.6,.03); buzz(E(8)-.7,.05)
air(B(9)-.5,1.4,.05); ding(E(9)+.25,.05)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
mix=np.clip(v+sfx,-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
