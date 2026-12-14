# Audio + timing for Kalu reel "Ek rupaya" (2026-12-14). AI Awaaz V3; raw/l1..l8.mp3. usage: python3 asm.py
import numpy as np, json, subprocess, re
from scipy.io import wavfile
SR=44100; L=json.load(open('lines.json'))
CAP=[.08,.08,.08,.08,.1,.08,.11,.11]
SPD=[1.3,1.28,1.36,1.28,1.3,1.3,1.38,1.2]
GAIN=[.122,.11,.096,.125,.1,.122,.088,.084]
BEFORE=[.02,.02,.04,.38,.4,.02,.06,.32]
TAIL=1.7
def tight(x,cap,thr=.022):
    h=int(.02*SR); e=np.sqrt(np.convolve(x*x,np.ones(h)/h,'same')); mx=e.max()
    act=np.where(e>mx*.0056)[0]; i0=max(0,act[0]-600); i1=act[-1]+2000; x=x[i0:i1]; e=e[i0:i1]
    q=e<mx*thr; o=[];k=0;n=len(x)    # quiet = 33 dB under the peak; long quiet runs are shortened, edges crossfaded
    while k<n:
        j=k
        while j<n and q[j]==q[k]: j+=1
        seg=x[k:j]; m=int(cap*SR)
        if q[k] and j-k>m:
            a1=seg[:m//2].copy(); b1=seg[-(m//2):].copy(); r=min(len(a1),400); a1[-r:]*=np.linspace(1,0,r); b1[:r]*=np.linspace(0,1,r); o+= [a1,b1]
        else: o.append(seg)
        k=j
    return np.concatenate(o)
segs=[];T=[];W=[];t=0
for i,(sp,txt,*_d) in enumerate(L):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'raw/l{i+1}.mp3','-af','acompressor=threshold=-30dB:ratio=3:attack=4:release=160:makeup=3','-ac','1','-ar',str(SR),f'data/l{i}.wav'],check=True)
    _,x=wavfile.read(f'data/l{i}.wav'); x=x.astype(float)/32768; y=tight(x,CAP[i],.02)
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
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-i','../../sfx_library/'+f,'-t',str(dur),'-ac','1','-ar',str(SR),'data/s.wav'],check=True); _,x=wavfile.read('data/s.wav'); x=x.astype(float)/32768; x=x/(np.abs(x).max() or 1)*g
    n=int(.1*SR); x[-n:]*=np.linspace(1,0,n); i0=int(at*SR); sfx[i0:i0+len(x)]+=x[:max(0,len(sfx)-i0)]; used.append((f.split('/')[-1],round(at,2)))
D='downloaded_by_user/'
lib(D+'anime-ahh.mp3',0.0,.8,.09)
lib(D+'windows-xp-critical-error-full-version.mp3',T[0]['start']+(T[0]['end']-T[0]['start'])*.45,.55,.13)
lib('top10_indian_meme_sound_effects/B04_aayein.mp3',T[0]['end']-.08,.66,.2)
lib('hindi_meme_sounds/D02_ye_leee.mp3',T[2]['end']+.02,.45,.3)
lib(D+'undertakers-bell.mp3',T[3]['end']+.05,1.5,.3)
lib(D+'punch-gaming-sound-effect-hd.mp3',T[5]['end']-.1,.45,.17,.36)
lib(D+'meme-violin-sad-violin.mp3',T[6]['start'],T[6]['end']-T[6]['start']+.3,.1)
lib(D+'huh.mp3',T[6]['end']+.05,.4,.22)
E=T[7]['end']
lib(D+'punch-gaming-sound-effect-hd.mp3',E+.06,.4,.22,.36)
lib(D+'what-a-good-boy.mp3',E+.34,DUR-E-.34,.42)
for s,y,sp in segs: i0=int(s*SR); v[i0:i0+len(y)]+=y
v=v/np.abs(v).max()*.89
n30=int(DUR*30)+1; env={k:[0]*n30 for k in ('k','b','h')}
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
