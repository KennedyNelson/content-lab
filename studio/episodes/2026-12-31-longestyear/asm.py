# Audio + timing for FunWithKen Short "The Longest Year in History Lasted 445 Days" (2026-12-31, 46 BC year of confusion). AI Awaaz V3 Expressive (speeds set at generation); raw/l1..l13.mp3 (Meera narrator, Shaurya = Marcus). usage: python3 asm.py
# Voice + light synthesised sfx (pops, drips, suction squeak, whooshes, plucks, thuds, dings) + one library sfx. NO background music (owner rule).
import numpy as np, json, subprocess, re
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; L=json.load(open('lines.json'))
N_=len(L)
CAP=[.1,.08,.09,.09,.09,.08,.12,.09,.08,.09,.12,.14]
START=[0]*N_
SPD=[1.16,1.12,1.27,1.24,1.2,1.1,1.17,1.26,1.12,1.28,1.17,1.12]
GAIN=[.1]*N_
BEFORE=[.05,.62,.12,.1,.1,.1,.1,.1,.1,.12,.14,.25]
TAILDB=[28]*N_
BOOST=[]
HEAD=[0]*N_
TAIL=.7; CUT0=0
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
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; x=x[int(START[i]*SR):]; y=tight(x,CAP[i],TAILDB[i]); hd=int(HEAD[i]*SR)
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
def SFX():
    chalk(.05,.8,.03); whoosh(.0,.3,.03); [tick(.4+k*.18,.025) for k in range(28)]; rise(wt('four',0)-.3,1.0,.03); pluck(wt('days',0)-.3,1046,.045)
    swish(B(1)-.12,.3,.035); pluck(wt('wait',1),740,.03); thud(wt('end',1),.1)
    swish(B(2)-.25,.4,.04); chalk(B(2)+.05,.6,.03); chalk(wt('fortysix',2),.5,.025); chalk(wt('just',2),1.0,.022); chalk(wt('fiftyfive',2),.9,.022); thud(wt('ten',2),.09); [pluck(wt(w,2,1 if w=='year' else 0),[523,587,784][k],.04) for k,w in enumerate(('every','single','year'))]
    swish(B(3)-.25,.4,.04); chalk(B(3)+.1,.5,.025); [tick(B(3)+.2+k*.05,.02) for k in range(12)]; whoosh(wt('extra',3)-.15,.4,.04); pop(wt('extra',3)+.3,.06); pluck(wt('whenever',3)+.2,880,.03)
    swish(B(4)-.25,.4,.04); shimmer(wt('friends',4),.025,6,1046); rise(wt('longer',4)-.1,1.4,.03); ding(wt('job',4),.05)
    swish(B(5)-.25,.4,.04); thud(wt('way',5,1),.11); whoosh(wt('enemies',5)-.2,.35,.04)
    swish(B(6)-.25,.4,.04); fall(B(6)+.1,.8,.03); swish(wt('job',6)-.25,.8,.06); lib('spongebob-fail.mp3',wt('job',6)+.2,1.3,.06)
    swish(B(7)-.25,.4,.04); chalk(B(7)+.1,1.1,.025); thud(wt('hard',7),.08); [tick(wt('sixtyseven',7)+k*.06,.025) for k in range(15)]; ding(wt('sixtyseven',7)+.9,.05); pop(wt('one',7),.05)
    swish(B(8)-.25,.4,.04); [pop(B(8)+k*.3,.045) for k in range(9)]; thud(wt('same',8),.1)
    swish(B(9)-.25,.4,.04); [tick(wt('three',9)+k*.05,.02) for k in range(16)]; [pop(wt('leap',9)-.4+k*.18,.04) for k in range(4)]; chalk(wt('january',9)-.2,.6,.03); shimmer(wt('first',9),.03,7,1318)
    swish(B(10)-.25,.4,.04); chalk(B(10)+.1,1.2,.022); whoosh(wt('back',10)-.3,.35,.035); whoosh(wt('forward',10)-.3,.35,.035)
    swish(B(11)-.25,.4,.04); [tick(B(11)+.2+k*.5,.03) for k in range(4)]; whoosh(wt('back',11)-.2,.35,.03); whoosh(wt('forward',11)-.2,.35,.03)
    for i in range(5):
        st=wt('forward',11)-.1+i*.3; boom(st,.08); crackle(st+.15,.7,.018)
    shimmer(wt('happy',11),.03,7,1568)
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
