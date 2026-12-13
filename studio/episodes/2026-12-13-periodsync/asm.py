# Audio + timing for FunWithKen Short "Period syncing is a myth" (2026-12-13). AI Awaaz V3 (speeds set at generation); raw/l1..l11.mp3. usage: python3 asm.py
# Voice + light synthesised sfx (chalk, blinker clicks, eraser swish, ding, thud) + two short library stings. NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; L=json.load(open('lines.json'))
CAP =[.2,.12,.15,.2,.12,.14,.14,.2,.15,.22,.2]             # max inner pause per line (s)
SPD =[1.1,1.14,1.18,1.15,1.1,1.18,1.22,1.12,1.16,1.12,1.16]  # extra atempo after generation speed
GAIN=[.1,.1,.1,.095,.105,.1,.1,.09,.105,.085,.1]
BEFORE=[.12,.66,.12,.12,.14,.12,.12,.14,.12,.14,.18]       # gap before each line; .62 = real silence after the hook
TAILDB=[24,30,24,26,30,28,30,30,30,30,26]                   # cut each clip's tail where it stays below peak-TAILDB (breath/hum tails)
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
    words=txt.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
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
chalk(0.0,.9); thud(E(0)-.35,.2)                       # hook title scrawled; MYTH X lands
swish(B(1)-.02,.3,.04); chalk(B(2)+.1,.7); swish(B(2)-.25)
swish(B(3)-.25); swish(E(3)-.7,.6,.06)                 # effect erased off the board
lib('huh.mp3',E(3)+.02,.67,.13)
swish(B(5)-.25)
# blinkers: two relays at different rates (same as the picture: 0.84 s vs 0.70 s periods, B offset .6)
for r,off,f in ((.84,0,2400),(.70,.6,2000)):
    k=0
    while True:
        at=B(5)+.6+off+k*r
        if at>E(5)+.2: break
        click(at,.05,f); k+=1
swish(B(6)-.25); chalk(B(6)+.2,1.2,.03); ding(B(6)+(T[6]['ph'][-1]-B(6))+.2,.05)
swish(B(8)-.25); ding(T[8]['ph'][-1]+.5,.06); thud(T[8]['ph'][-1]+.1,.16)
lib('meme-violin-sad-violin.mp3',E(9)+.02,1.3,.13)
swish(B(10)-.25)
for k in range(3): click(T[10]['ph'][-1]+.2+k*.6,.06,2200); click(T[10]['ph'][-1]+.2+k*.6+.004,.03,2000)   # blinkers flash together at the payoff
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
mix=np.clip(v+sfx,-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
