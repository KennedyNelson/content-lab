# Audio + timing for FunWithKen Short "Only 6 Mammals on Earth Go Through Menopause" (2027-01-02). AI Awaaz v3 Expressive; raw/l1..l10.mp3 (Kabir narrator, Aditi = Granny the orca). usage: python3 asm.py
# Voice + light synthesised underwater sfx (bubbles, whooshes, low swells, ticks, dings, shimmer, chimes, whale call) + one library sfx. NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; L=json.load(open('lines.json'))
N_=len(L)
CAP=[.14,.12,.1,.12,.12,.16,.12,.14,.18,.16]
START=[0]*N_
SPD=[1.12,1.2,1.1,1.2,1.2,1.08,1.2,1.1,1.1,1.1]
GAIN=[.1]*N_
BEFORE=[.05,.72,.12,.12,.12,.1,.12,.12,.16,.2]
TAILDB=[28]*N_
BOOST=[]
PRE=[(1,4.2,4.95,22)]  # lift the whispered "Like... her." in l2 (~25 dB under the rest; it was trimmed as silence)
HEAD=[0]*N_
TAIL=.9; CUT0=0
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
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; x=x[int(START[i]*SR):];
    for (bl,pa,pb,gdb) in PRE:
        if bl==i: ia,ib=int(pa*SR),int(pb*SR); r=int(.03*SR); g=np.ones(len(x)); g[ia:ib]=10**(gdb/20); g=np.convolve(g,np.ones(r)/r,'same'); x=x*g
    y=tight(x,CAP[i],TAILDB[i]); hd=int(HEAD[i]*SR)
    if hd: y=y[hd:].copy(); y[:int(.03*SR)]*=np.linspace(0,1,int(.03*SR))
    wavfile.write(f'data/t{i}.wav',SR,(y*32767).astype(np.int16))
    if SPD[i]!=1.0:
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/t{i}.wav','-filter:a',f'atempo={SPD[i]}',f'data/p{i}.wav'],check=True); _,y=wavfile.read(f'data/p{i}.wav'); y=y.astype(float)/32768
    if i==0 and CUT0: y=y[int(CUT0*SR):]; y[:int(.02*SR)]*=np.linspace(0,1,int(.02*SR))
    for (bl,a,b,gdb) in BOOST:
        if bl==i: ia,ib=int(a*SR),int(b*SR); r=int(.04*SR); g=np.ones(len(y)); g[ia:ib]=10**(gdb/20); g=np.convolve(g,np.ones(r)/r,'same'); y=y*g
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
np.random.seed(7)
P=lambda i,k:T[i]['ph'][min(k,len(T[i]['ph'])-1)]
def wt(w,i,k=0):
    try: return [x['s'] for x in json.load(open('data/words.json')) if x['line']==i and re.sub(r'[^a-z0-9]','',x['w'].lower())==w][k]
    except (IndexError,FileNotFoundError): raise IndexError(w)
def whoosh(at,d=.35,g=.05): n=int(d*SR); tt=np.arange(n)/n; put(band(np.random.randn(n),350,2600)*np.sin(np.pi*tt)**2,at,g)
def shimmer(at,g=.03,n=6,f=1568):
    for k in range(n): put(tone(f*2**([0,4,7,12,16,19,24][k%7]/12),.7,.22,(1,.15,.04)),at+k*.07,g*(1-.07*k))
def pluck(at,f=660,g=.05): put(tone(f,.6,.2,(1,.3,.08)),at,g)
def wind(at,d,g=.02):   # soft arctic wind: slow-swelling low band noise
    n=int(d*SR); tt=np.arange(n)/SR; x=band(np.random.randn(n),180,900)*(.6+.4*np.sin(2*np.pi*.23*tt+1))*np.minimum(1,tt/.8)*np.minimum(1,(d-tt)/.8); put(x,at,g)
def crunch(at,g=.05):   # hoof in snow
    n=int(.12*SR); put(band(np.random.randn(n),900,5000)*env_ad(n,.003,.04),at,g)
def bell(at,g=.03):     # tiny sleigh-bell jingle
    for k in range(5): put(tone(2637*(1+.03*np.random.rand()),.35,.09,(1,.5,.2)),at+k*.045+np.random.rand()*.02,g*(1-.12*k))
def tick(at,g=.04): tt=np.arange(int(.03*SR))/SR; put(np.sin(2*np.pi*1900*tt)*env_ad(len(tt),.0005,.006),at,g)
def rise(at,d=.8,g=.04): n=int(d*SR); tt=np.arange(n)/SR; ph=2*np.pi*np.cumsum(300+900*(tt/d)**2)/SR; put(np.sin(ph)*np.sin(np.pi*tt/d)**2,at,g)
def heart(at,g=.12,n=2,bpm=72):   # lub-dub heartbeat
    for k in range(n):
        t0=at+k*60/bpm
        for d,gg in ((0,1),(.16,.7)):
            tt=np.arange(int(.18*SR))/SR; put(np.sin(2*np.pi*(62-40*tt)*tt)*env_ad(len(tt),.004,.05)*gg,t0+d,g)
def chime(at,g=.05,n=1):
    for k in range(n): put(tone(523,.7,.16,(1,.5,.25,.1)),at+k*.9,g)
np.random.seed(7)
def drip(at,g=.04):   # water-drop plink: fast downward chirp
    n=int(.09*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*np.cumsum(1800-9000*tt)/SR)*env_ad(n,.002,.03),at,g)
def pop(at,g=.06): n=int(.06*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*np.cumsum(500+3000*tt)/SR)*env_ad(n,.001,.02),at,g)
def fall(at,d=.9,g=.04): n=int(d*SR); tt=np.arange(n)/SR; ph=2*np.pi*np.cumsum(700-450*(tt/d))/SR; put(np.sin(ph)*np.sin(np.pi*tt/d)**2,at,g)
def drone(at,d,g=.03): n=int(d*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*55*tt)+.5*np.sin(2*np.pi*82.5*tt))*np.minimum(1,tt/.6)*np.minimum(1,(d-tt)/.6),at,g)
def thump(at,g=.07): n=int(.1*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(120-300*tt)*tt)*env_ad(n,.002,.03)+band(np.random.randn(n),200,900)*env_ad(n,.002,.02)*.5,at,g)   # tail on the floor
def wag(a,b,f,g=.05):
    k=a
    while k<b: thump(k,g*(.8+.4*np.random.rand())); k+=f
def latch(at,g=.09): click(at,g,1500); click(at+.07,g*.8,900); n=int(.5*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*np.cumsum(260+90*np.sin(2*np.pi*3*tt)+120*tt)/SR)*np.sin(np.pi*tt/.5)**2,at+.12,g*.12)   # door latch + small creak
def clatter(at,g=.06): [put(band(np.random.randn(int(.05*SR)),1200,6000)*env_ad(int(.05*SR),.001,.012),at+d,g*q) for d,q in ((0,1),(.09,.7),(.16,.5),(.21,.35))]
def ticktock(a,b,g=.05):
    k=a
    while k<b: click(k,g,2100 if int((k-a)/.25)%2 else 1700); k+=.25
def crackle(at,d=.8,g=.03):
    for k in range(int(d*40)): pop(at+np.random.rand()*d,g*(.4+.6*np.random.rand()))
def boom(at,g=.12): n=int(.5*SR); tt=np.arange(n)/SR; put(band(np.random.randn(n),60,400)*env_ad(n,.004,.12)+np.sin(2*np.pi*(70-60*tt)*tt)*env_ad(n,.003,.1)*.6,at,g)
def bubbles(at,n=8,g=.03,d=.6):
    for k in range(n): q=at+np.random.rand()*d; nn=int(.05*SR); tt=np.arange(nn)/SR; put(np.sin(2*np.pi*np.cumsum(600+2600*tt/.05+np.random.rand()*300)/SR)*env_ad(nn,.002,.018),q,g*(.5+.5*np.random.rand()))
def swell(at,d=1.5,g=.03): n=int(d*SR); tt=np.arange(n)/SR; put(band(np.random.randn(n),80,420)*np.sin(np.pi*tt/d)**2,at,g)
def call(at,g=.025,d=1.1):   # soft orca whistle: gliding sine with vibrato
    n=int(d*SR); tt=np.arange(n)/SR; f=900+500*np.sin(np.pi*tt/d)+40*np.sin(2*np.pi*7*tt); put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/d)**2,at,g)
def SFX():
    swell(0,2.2,.03); [tick(wt('five',0)-.2+k*.04,.016) for k in range(30)]; bubbles(wt('thousand',0),10,.025,.8); fall(wt('six',0)-.7,.7,.025); ding(wt('six',0)+.05,.06)
    whoosh(B(1)-.2,.35,.04); [pop(wt('humans',1)+.05,.05)]; [pop(wt('whales',1)-.2+k*.12,.04) for k in range(5)]; swell(wt('her',1)-.6,1.2,.03)
    call(B(2)+.05,.03); bubbles(B(2),12,.03,1.0); pop(wt('sixtytwo',2),.05); shimmer(wt('twenty',2),.03,6,1318)
    whoosh(B(3)-.2,.35,.04); lib('huh.mp3',wt('sense',3)+.35,.7,.05); [pop(wt('babies',3)+k*.1,.045) for k in range(6)]; [pop(wt('more',3)+k*.07,.04) for k in range(10)]
    whoosh(B(4)-.2,.35,.04); rise(wt('forties',4)-.6,.7,.02); [tick(wt('then',4)+.3+k*.06,.016) for k in range(18)]; ding(wt('eighties',4),.06)
    whoosh(B(5)-.2,.35,.04); swell(B(5),1.2,.03); thud(wt('boss',5),.12); shimmer(wt('boss',5)+.1,.025,5,1046); call(wt('boss',5)+.5,.02,.8)
    whoosh(B(6)-.2,.4,.04); bubbles(B(6),14,.025,2.0); pluck(wt('family',6),660,.035); [pop(wt('scarce',6)+k*.15,.035) for k in range(3)]; ding(wt('scarce',6)+.2,.04)
    whoosh(B(7)-.2,.35,.035); chime(wt('grandbabies',7),.03); chime(wt('always',7),.035)
    drone(B(8)-.1,E(8)-B(8)+.4,.03); swell(wt('dies',8)-.3,1.6,.035); call(wt('next',8),.012,1.4)
    whoosh(B(9)-.25,.45,.04); swell(B(9),2.5,.025); rise(wt('invented',9),.9,.025); shimmer(wt('grandmas',9),.035,7,1568); chime(wt('grandmas',9)+.5,.03); call(wt('grandmas',9)+.9,.02,1.2)
def toll(at,g=.05):   # distant church bell toll
    for f,a in ((220,1),(440,.5),(554,.3),(660,.25),(880,.15)): put(tone(f,3.,1.4,(1,)),at,g*a)
try:
    SFX()
except (FileNotFoundError,IndexError,NameError) as e: print('no sfx yet:',e)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
mix=np.clip(v+sfx,-1,1); mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words_est.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
wavfile.write('data/vo.wav',SR,(v*32767).astype(np.int16)); print('DUR',DUR); [print(d['line']+1,d['sp'],d['start'],d['end'],d['ph']) for d in T]
