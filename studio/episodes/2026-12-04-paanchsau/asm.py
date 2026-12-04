# Audio + timing for Kalu reel 2026-12-04 "Paanch sau". AI Awaaz V3 raw/l1..l5.mp3. SFX only from studio/sfx_library. No music.
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json')); LIB='../../sfx_library/'
CAP=[.4,.24,.18,.3,.22]
GAIN=[.1,.09,.105,.085,.095]
BEFORE=[.12,.2,.75,.3,1.05]   # .75 = eyes snap + sit up; 1.05 = flop lands + beat before the punchline
TAIL=2.5
def load(p):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',p,'-ac','1','-ar',str(SR),'data/tmp.wav'],check=True)
    return wavfile.read('data/tmp.wav')[1].astype(float)/32768
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.012,e.max()*.05)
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
for i,(sp,txt,cap,*_) in enumerate(L):
    y=tight(load(f'raw/l{i+1}.mp3'),CAP[i]); y=y/np.sqrt((y**2).mean())*GAIN[i]
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=cap.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),text=cap))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+1.2+.95+.22,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); used=[]
def add(name,at,peak,a=0,d=None,fin=.01,fout=.08):
    y=load(LIB+name); y=y[int(a*SR):]
    if d: y=y[:int(d*SR)]
    y=y/np.abs(y).max()*peak
    n1=int(fin*SR); n2=int(fout*SR); y[:n1]*=np.linspace(0,1,n1); y[-n2:]*=np.linspace(1,0,n2)
    i0=max(0,int(at*SR)); y=y[:N-i0]; sfx[i0:i0+len(y)]+=y; used.append((name.split('/')[-1],round(at,2),round(len(y)/SR,2)))
E=[d['end'] for d in T]; S=[d['start'] for d in T]
SIT=E[1]+.12; FLOP=S[3]+1.15; THUMB=E[4]+.08; PRESS=E[4]+.85; PAID=PRESS+.2; ARRE=PAID+.15
add('downloaded_by_user/meme-violin-sad-violin.mp3',0,.15,d=S[1]+1.0,fout=.6)          # fake mourning sting
add('downloaded_by_user/cid.mp3',SIT,.36,d=.95,fout=.25)                              # dead man sits up
add('downloaded_by_user/spongebob-fail.mp3',E[3]-.05,.22,d=1.05,fout=.3)              # bad death
add('hindi_meme_sounds/D02_ye_leee.mp3',THUMB+.12,.36)                                 # thumb grab
add('top10_indian_meme_sound_effects/B25_arre_nhi.mp3',ARRE,.62,fout=.05)               # ends on it
DUR=round(ARRE+.95+.18,2); N=int(DUR*SR); v=v[:N] if len(v)>=N else np.pad(v,(0,N-len(v))); sfx=sfx[:N] if len(sfx)>=N else np.pad(sfx,(0,N-len(sfx)))
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b')}
for s,y,sp in segs:
    f=SR//30; e=np.abs(y); h=int(.012*SR); e=np.convolve(e,np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
mix=v+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/mix.wav',SR,(mix*32767).astype(np.int16))
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=[[d['sp'],d['start'],d['end']] for d in T],sit=SIT,flop=FLOP,thumb=THUMB,press=PRESS,paid=PAID,arre=ARRE),open('data/meta.json','w')); json.dump(env,open('data/env.json','w'))
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:40]) for d in T]; print(used)
import os; os.remove('data/tmp.wav')
