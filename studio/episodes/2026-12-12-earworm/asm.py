# Audio + timing for FunWithKen Short "Earworm off switch" (2026-12-12). AI Awaaz V3 (speeds set at generation); raw/l1..l11.mp3. usage: python3 asm.py
# Voice + light synthesised sfx + one library sting. NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP =[.2,.14,.16,.16,.24,.14,.18,.3,.18,.24,.42]          # max inner pause per line (s)
SPD =[1.1,1.08,1.12,1.1,1.1,1.08,1.14,1.1,1.14,1.1,1.08]  # extra atempo after generation speed
GAIN=[.1,.105,.1,.1,.09,.11,.1,.085,.1,.105,.095]
BEFORE=[.35,.62,.12,.14,.14,.12,.14,.12,.14,.18,.3]          # gap before each line; .62 = real silence after the hook
TAIL=1.6
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.003,e.max()*.012)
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
for i,(sp,txt,*_d) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    wavfile.write(f'data/t{i}.wav',SR,(y*32767).astype(np.int16))
    if SPD[i]!=1.0:
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/t{i}.wav','-filter:a',f'atempo={SPD[i]}',f'data/p{i}.wav'],check=True); _,y=wavfile.read(f'data/p{i}.wav'); y=y.astype(float)/32768
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=txt.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),text=txt))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N)
def put(x,at,g=1.):
    i0=int(at*SR)
    if i0>=N: return
    x=x[:N-i0]; sfx[i0:i0+len(x)]+=x*g
def env_ad(n,a=.005,r=.2): tt=np.arange(n)/SR; return np.minimum(1,tt/a)*np.exp(-tt/r)
def tone(f,d,r=.18,harm=(1,.35,.12)):
    tt=np.arange(int(d*SR))/SR; x=sum(a*np.sin(2*np.pi*f*(k+1)*tt) for k,a in enumerate(harm)); return x*env_ad(len(tt),.004,r)
def jingle(at,g=.05,notes=(784,659,784,880,1047),step=.16):   # the invented "Fresh-o" earworm motif (marimba-ish)
    for k,f in enumerate(notes): put(tone(f,.35,.12),at+k*step,g)
def whoosh(at,d=.35,g=.05):
    n=int(d*SR); x=np.random.randn(n); from scipy.signal import butter,lfilter
    bb,aa=butter(2,[500/(SR/2),3500/(SR/2)],'band'); x=lfilter(bb,aa,x); tt=np.arange(n)/n; put(x*np.sin(np.pi*tt)**2,at,g)
def pop(at,g=.12): tt=np.arange(int(.06*SR))/SR; put(np.sin(2*np.pi*(900-6000*tt)*tt)*env_ad(len(tt),.002,.02),at,g)
def ding(at,g=.07): put(tone(1318,.9,.35,(1,.2,.05)),at,g)
def thud(at,g=.25): tt=np.arange(int(.25*SR))/SR; put(np.sin(2*np.pi*(90-120*tt)*tt)*env_ad(len(tt),.003,.08),at,g)
def lib(f,at,dur,g):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','../../sfx_library/downloaded_by_user/'+f,'-t',str(dur),'-ac','1','-ar',str(SR),'data/s.wav'],check=True); _,x=wavfile.read('data/s.wav'); x=x.astype(float)/32768; x=x/(np.abs(x).max() or 1)*g
    n=int(.12*SR); x[-n:]*=np.linspace(1,0,n); put(x,at)
# laundromat room tone: very low washer hum (not music), ducked under speech later
tt=np.arange(N)/SR; hum=(np.sin(2*np.pi*55*tt)*.5+np.sin(2*np.pi*110*tt)*.25)*(1+.25*np.sin(2*np.pi*.8*tt))*.006
jingle(.02,.05)                                 # frame 1: the stuck tune
B=lambda i:T[i]['start']; E=lambda i:T[i]['end']
whoosh(B(2)-.2); ding(B(2)+1.6,.05)             # board 1 in, count-up lands
whoosh(B(4)-.2); whoosh(B(6)-.2); pop(B(6)+.15); pop(B(6)+.55)   # board 2, board 3 + gum pops
thud(E(5)-.3,.18)
whoosh(B(8)-.2); [pop(B(8)+.9+k*.07,.06) for k in range(7)]       # anagram tiles click into place
ding(B(9)+1.4,.06)                              # silence = relief
jingle(B(10)+.0,.022)                           # the tune returns faintly under Kalu's hum
lib('meme-violin-sad-violin.mp3',E(10)+.05,1.5,.16)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
duck=np.convolve((np.abs(v)>.02).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same')
mix=np.clip(v+sfx+hum*(1-.6*np.clip(duck*3,0,1)),-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b')}
for s,y,sp in segs:
    f=SR//30; e=np.abs(y); h=int(.012*SR); e=np.convolve(e,np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=[[d['sp'],d['start'],d['end']] for d in T]),open('data/meta.json','w')); json.dump(env,open('data/env.json','w'))
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:40]) for d in T]
