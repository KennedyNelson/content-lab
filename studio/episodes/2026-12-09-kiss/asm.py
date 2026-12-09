# Audio + timing for FunWithKen "Kiss bacteria" 2026-12-09. AI Awaaz V3 Expressive (Manav 5342 narrator, Naksh 5334 boyfriend blob, Simran 5339 girlfriend blob) raw/l1..l8.mp3. NO background music; light synthesised sfx only. usage: python3 asm.py
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.32,.22,.22,.24,.3,.26,.36,.28]
GAIN=[.09,.096,.09,.09,.088,.096,.088,.092]
BEFORE=[.05,.62,.14,.14,.16,.18,.22,.3]
TAIL=1.1
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.010,e.max()*.045)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+2200]; e=e[max(0,act[0]-300):act[-1]+2200]
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        while j<n and s[j]==s[k]: j+=1
        o.append(x[k:min(j,k+int(cap*SR))] if s[k] else x[k:j]); k=j
    return np.concatenate(o)
segs=[];T=[];W=[];t=0
for i,(sp,hi,cap,*_) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.06; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=cap.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a+.01))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    # phrase starts (after gaps >= .12 s), for syncing picture and captions
    q=~voiced; ph=[0.0];k=0;n=len(y)
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        if q[k] and j-k>.12*SR and j<n and k>0: ph.append(round(j/SR,2))
        k=j
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),ph=[round(t+p,2) for p in ph]))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); rng=np.random.default_rng(7)
def add(y,at,vol):
    i0=max(0,int(at*SR))
    if i0<N: y=y[:N-i0]; sfx[i0:i0+len(y)]+=y*vol
def whoosh(at,dur=.32,vol=.045):
    n=int(dur*SR); tt=np.arange(n)/SR; r=np.convolve(rng.standard_normal(n),np.ones(40)/40,'same'); add(r*np.sin(np.pi*tt/dur)**2,at,vol*3)
def plink(at,vol=.06):
    tt=np.arange(int(.18*SR))/SR; f=np.linspace(600,1500,len(tt)); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,vol)
def ding(at,vol=.06):
    tt=np.arange(int(.8*SR))/SR; add((np.sin(2*np.pi*1318*tt)+.4*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6),at,vol)
def thud(at,vol=.12):
    tt=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(120-60*tt/.22)*tt)*np.exp(-tt*17),at,vol)
def beep(at,f=1180,dur=.09,vol=.035):
    tt=np.arange(int(dur*SR))/SR; add(np.sin(2*np.pi*f*tt)*np.minimum(1,np.minimum(tt,dur-tt)/.01),at,vol)
def tone(at,dur,f=520,vol=.018):  # the 'faint carrier tone' under line 7
    tt=np.arange(int(dur*SR))/SR; env=np.minimum(1,np.minimum(tt,dur-tt)/.4)*(0.7+0.3*np.sin(2*np.pi*.7*tt)); add(np.sin(2*np.pi*f*tt)*env,at,vol)
def lib(name,at,vol):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','../../sfx_library/downloaded_by_user/'+name,'-ac','1','-ar',str(SR),'data/_sfx.wav'],check=True)
    _,y=wavfile.read('data/_sfx.wav'); add(y.astype(float)/32768,at,vol)
def roar(at,dur=1.6,vol=.06):  # synthesised flush: low filtered noise swelling then draining
    n=int(dur*SR); tt=np.arange(n)/SR; r=np.convolve(rng.standard_normal(n),np.ones(90)/90,'same'); r2=np.convolve(rng.standard_normal(n),np.ones(12)/12,'same')
    env=np.minimum(1,tt/.12)*np.exp(-np.maximum(0,tt-.5)*2.2); add((r*3+r2*.5*np.sin(2*np.pi*3*tt)**2)*env,at,vol)
def zap(at,vol=.03):
    tt=np.arange(int(.25*SR))/SR; f=np.linspace(2400,900,len(tt)); add(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-tt*14),at,vol)
for i in range(1,8): whoosh(T[i]['start']-.14,vol=.028)
for k in range(6): plink(0.35+k*.11,.03)          # bacteria hopping across on frame 1
for k in range(5): plink(T[1]['ph'][-1]+k*.12 if T[1]['ph'] else T[1]['end']-1,.028)  # moving day
thud(T[2]['ph'][-1] if len(T[2]['ph'])>1 else T[2]['end']-1.6,.08)                     # TRIPLED
ding(T[3]['ph'][-1] if len(T[3]['ph'])>1 else T[3]['end']-1.5,.04)                    # MATCHING
lib('huh.mp3',T[6]['end']+.05,.22)                  # after 'Maybe.'
ding(T[7]['end']+.05,.045)
json.dump(T,open('data/timing.json','w'),indent=0)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
mix=v/np.abs(v).max()*.89+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('n','m','f')}
for s,y,sp in segs:
    f=SR//30; h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
json.dump(W,open('data/words.json','w')); json.dump(env,open('data/env.json','w'))
json.dump(dict(dur=DUR,lines=T),open('data/meta.json','w'))
print('DUR',DUR); [print(d['line']+1,d['start'],d['end'],d['ph']) for d in T]
