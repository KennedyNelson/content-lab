# Audio + timing for Kalu reel "Ek percent" (2026-12-05). AI Awaaz V3; raw/l1..l7.mp3. usage: python3 asm.py
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.17,.2,.18,.2,.2,.18,.28]
SPD=[1.1,1.12,1.08,1.12,1.06,1.04,1.0]
GAIN=[.11,.09,.1,.09,.075,.115,.095]
BEFORE=[.4,.12,.08,.1,.12,.95,2.45]
TAIL=2.6
def tight(x,cap):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.008,e.max()*.035)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-600):act[-1]+2500]; e=e[max(0,act[0]-600):act[-1]+2500]
    s=e<th; o=[];k=0;n=len(x)
    while k<n:
        j=k
        if s[k]:
            while j<n and s[j]: j+=1
            m=int(cap*SR)
            if j-k>m: o.append(x[k:k+m//2]); o.append(x[j-m//2:j])
            else: o.append(x[k:j])
        else:
            while j<n and not s[j]: j+=1
            o.append(x[k:j])
        k=j
    return np.concatenate(o)
segs=[];T=[];W=[];t=0
for i,(sp,txt,*_d) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i])
    if SPD[i]!=1.0:
        wavfile.write(f'data/t{i}.wav',SR,(y*32767).astype(np.int16))
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'data/t{i}.wav','-filter:a',f'atempo={SPD[i]}',f'data/p{i}.wav'],check=True); _,y=wavfile.read(f'data/p{i}.wav'); y=y.astype(float)/32768
    y=y/np.sqrt((y**2).mean())*GAIN[i]
    y=np.tanh(y/.85)*.85
    t+=BEFORE[i]
    h=int(.012*SR); e=np.convolve(np.abs(y),np.ones(h)/h,'same'); voiced=e>e.max()*.07; cum=np.cumsum(voiced)/SR; tot=cum[-1]
    words=txt.split(); w8=[len(re.sub(r'\W','',w))+1.5 for w in words]; c=0
    for w,g in zip(words,w8):
        a=c/sum(w8)*tot; c+=g; b=c/sum(w8)*tot
        W.append(dict(w=w,line=i,spk=sp,s=round(t+int(np.searchsorted(cum,a+.01))/SR,3),e=round(t+int(np.searchsorted(cum,b))/SR,3)))
    T.append(dict(line=i,sp=sp,start=round(t,3),end=round(t+len(y)/SR,3),text=txt))
    segs.append((t,y,sp)); t+=len(y)/SR
DUR=round(t+TAIL,2); N=int(DUR*SR); v=np.zeros(N); sfx=np.zeros(N); used=[]
def lib(f,at,dur,g,ss=0):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-i','../../sfx_library/downloaded_by_user/'+f,'-t',str(dur),'-ac','1','-ar',str(SR),'data/s.wav'],check=True); _,x=wavfile.read('data/s.wav'); x=x.astype(float)/32768; x=x/(np.abs(x).max() or 1)*g
    n=int(.1*SR); x[-n:]*=np.linspace(1,0,n); i0=int(at*SR); sfx[i0:i0+len(x)]+=x[:max(0,len(sfx)-i0)]; used.append((f,round(at,2)))
lib('windows-xp-critical-error-full-version.mp3',0.0,.8,.3)
lib('huh.mp3',T[3]['end']-.02,.5,.28)
lib('undertakers-bell.mp3',T[4]['end']+.2,1.0,.5)
G=T[5]['end']
lib('punch-gaming-sound-effect-hd.mp3',G+.12,.45,.32)
lib('huh.mp3',G+.62,.4,.22)
lib('faaah.mp3',G+1.08,.8,.34)
lib('top10',0,0,0) if False else None
lib('spongebob-fail.mp3',T[6]['end']+.08,.85,.3)
lib('nuagghhhh-scream.mp3',T[6]['end']+1.2,1.35,.38)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b','p')}
for s,y,sp in segs:
    f=SR//30; e=np.abs(y); h=int(.012*SR); e=np.convolve(e,np.ones(h)/h,'same')
    m=np.array([e[j*f:(j+1)*f].mean() if j*f<len(e) else 0 for j in range(int(len(y)/f)+1)]); top=np.percentile(m,95) or 1
    for j,val in enumerate(m):
        idx=int(s*30)+j
        if idx<n30: env[sp][idx]=round(float(np.clip(val/top,0,1)),3)
mix=v+sfx; mix=mix/max(1,np.abs(mix).max()*1.02)
wavfile.write('data/pre.wav',SR,(mix*32767).astype(np.int16))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','data/pre.wav','-af','loudnorm=I=-15.5:TP=-1.5:LRA=11','-ar',str(SR),'data/mix.wav'],check=True)
json.dump(W,open('data/words.json','w')); json.dump(T,open('data/timing.json','w'),indent=0)
json.dump(dict(dur=DUR,lines=[[d['sp'],d['start'],d['end']] for d in T]),open('data/meta.json','w')); json.dump(env,open('data/env.json','w'))
print('DUR',DUR); [print(d['start'],d['end'],d['sp'],d['text'][:40]) for d in T]; print(used)
