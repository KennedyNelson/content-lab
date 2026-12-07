import numpy as np,subprocess,sys
def tight(x,cap,SR=44100):
    h=int(.012*SR); e=np.convolve(np.abs(x),np.ones(h)/h,'same'); th=max(.010,e.max()*.045)
    act=np.where(e>th)[0]; x=x[max(0,act[0]-300):act[-1]+2200]; e=e[max(0,act[0]-300):act[-1]+2200]
    s=e<th; n=len(x); o=[]; k=0
    while k<n:
        j=k
        while j<n and s[j]==s[k]: j+=1
        o.append(x[k:min(j,k+int(cap*SR))] if s[k] else x[k:j]); k=j
    return np.concatenate(o)
for f in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
    print(f, round(len(x)/44100,2), '->', round(len(tight(x,.22))/44100,2))
