# Audio + timing for FunWithKen Short "You're Glowing Right Now. Literally." (2026-12-16). AI Awaaz V3 (speeds set at generation); raw/l1..l13.mp3. usage: python3 asm.py
# Voice + light synthesised sfx (shimmers, switches, shutter, ticks, thuds, dings). NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; L=json.load(open('lines.json'))
CAP=[.2,.12,.14,.12,.12,.18,.14,.12,.12,.12,.16,.21,.22]
START=[.1,.46,1.12,.1,.1,0,.78,0,0,0,2.4,0,1.34]
SPD=[1.12,1.14,1.2,1.15,1.28,1.24,1.14,1.24,1.2,1.14,1.16,1.17,1.12]
GAIN=[.1]*13
BEFORE=[.05,.74,.1,.1,.1,.14,.12,.08,.14,.1,.12,.3,.25]
TAILDB=[28]*13
TAIL=1.22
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
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; x=x[int(START[i]*SR):]; y=tight(x,CAP[i],TAILDB[i])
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
np.random.seed(5)
def rumble(at,d=1.1,g=.07,f=46):   # elephant rumble: low gliding harmonics, slow flutter, audible on phones through the upper harmonics
    n=int(d*SR); tt=np.arange(n)/SR; ff=f*(1+.18*np.sin(np.pi*tt/d)); ph=2*np.pi*np.cumsum(ff)/SR
    x=sum(a*np.sin(k*ph) for k,a in ((1,.6),(2,1.),(3,.8),(4,.5),(5,.35),(6,.2)))*(.75+.25*np.sin(2*np.pi*13*tt)); put(x*np.sin(np.pi*tt/d)**1.2*.4,at,g)
def air(at,d=.9,g=.03):
    n=int(d*SR); tt=np.arange(n)/n; put(band(np.random.randn(n),300,1500)*np.sin(np.pi*tt)**2,at,g)
def pluck(at,f=660,g=.05): put(tone(f,.6,.2,(1,.3,.08)),at,g)
def step(at,g=.16): tt=np.arange(int(.2*SR))/SR; put(np.sin(2*np.pi*(70-90*tt)*tt)*env_ad(len(tt),.004,.07)+band(np.random.randn(len(tt)),200,900)*env_ad(len(tt),.004,.04)*.15,at,g)
def tick(at,g=.04): tt=np.arange(int(.03*SR))/SR; put(np.sin(2*np.pi*1900*tt)*env_ad(len(tt),.0005,.006),at,g)
P=lambda i,k:T[i]['ph'][min(k,len(T[i]['ph'])-1)]
wt=lambda w,i,k=0:[x['s'] for x in json.load(open('data/words.json')) if x['line']==i and re.sub(r'[^a-z0-9]','',x['w'].lower())==w][k]   # needs a first pass + align.py
def whoosh(at,d=.35,g=.05): n=int(d*SR); tt=np.arange(n)/n; put(band(np.random.randn(n),350,2600)*np.sin(np.pi*tt)**2,at,g)
def shimmer(at,g=.03,n=6,f=1568):
    for k in range(n): put(tone(f*2**([0,4,7,12,16,19,24][k%7]/12),.7,.22,(1,.15,.04)),at+k*.07,g*(1-.07*k))
def switch(at,g=.16):
    for d,f in ((0,900),(.045,1700)): tt=np.arange(int(.04*SR))/SR; put((np.sin(2*np.pi*f*tt)*.5+band(np.random.randn(len(tt)),1200,6000))*env_ad(len(tt),.0004,.008),at+d,g)
def crackle(at,d,g=.03):
    n=int(d*SR); x=band(np.random.randn(n),700,5000)*(np.random.rand(n)>.997)*6; put(np.convolve(x,np.exp(-np.arange(200)/40),'same'),at,g)
try:
    shimmer(.02,.022,5,1318); shimmer(wt('literally',0)-.12,.035,3)
    whoosh(B(1)-.04,.25,.05); pluck(B(1)+.1,880,.035); thud(wt('face',1)-.3,.16)
    pluck(wt('thats',2),392,.04); shimmer(wt('light',2)-.08,.04,7); shimmer(wt('leaking',2),.025,5,1760)
    thud(wt('what',3),.14); switch(wt('then',3)-.06,.2); 
    [tick(B(4)+k*.06,.028) for k in range(14)]; ding(B(4)+.86,.05)
    whoosh(wt('so',4)-.1,.3,.05); [pluck(wt('so',4)+.16+[0,.3,.45,.6,.75][k],330*2**(k*2/12),.04) for k in range(5)]; switch(wt('total',4)-.05,.2); whoosh(wt('camera',4)-.3,.4,.04); shimmer(wt('minus',4),.03,5,2093); thud(wt('minus',4)-.05,.16)
    [tick(B(5)+k*.11,.04) for k in range(11)]; air(wt('there',5)-.2,1.5,.04); shimmer(wt('shining',5)-.05,.045,7); whoosh(wt('brightest',5)-.1,.45,.035); ding(wt('face',5)-.25,.045)
    whoosh(B(6)-.05,.25,.05); thud(wt('hot',6),.14); pluck(wt('hot',6)+.05,988,.045)
    lib('windows-xp-critical-error-full-version.mp3',B(7)-.02,.5,.11); ding(wt('heat',7)+.2,.04); crackle(wt('burn',7),1.2,.06); [click(wt('burn',7)+.1+k*.16,.03,700) for k in range(5)]; shimmer(wt('tiny',7)-.1,.04,6,1760)
    pluck(B(8),659,.04); [pluck(wt('dim',8)+.35+k*.14,392*2**(k*2/12),.026) for k in range(10)]; ding(wt('four',8),.06)
    whoosh(B(9)-.06,.25,.05); pluck(B(9)+.1,784,.045); pluck(B(9)+.22,988,.045); pluck(wt('do',9),1175,.04)
    thud(wt('no',10)-.08,.12)
    air(wt('scientists',11)-.1,1.2,.03); put(tone(330,1.6,.6,(1,.2,.05)),wt('glow',11),.05); put(tone(262,1.8,.7,(1,.2,.05)),wt('faded',11),.05); [pluck(wt('so',11)+.05+k*.22,523*2**([0,4,7,12,16][k]/12),.035) for k in range(5)]; shimmer(wt('alive',11)-.04,.04,7)
    thud(wt('know',12)-.1,.16); shimmer(wt('know',12)-.08,.04,7); whoosh(wt('peak',12)-.1,.2,.04); click(wt('peak',12)+.18,.1,1500); ding(E(12)-.1,.06)
except (FileNotFoundError,IndexError) as e: print('no sfx yet:',e)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
mix=np.clip(v+sfx,-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
wavfile.write('data/vo.wav',SR,(v*32767).astype(np.int16)); print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
