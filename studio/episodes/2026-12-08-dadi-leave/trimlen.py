import numpy as np,subprocess,sys
from scipy.io import wavfile
SR=44100
src=open('../2026-12-07-medical/asm.py').read(); exec(src[src.index('def tight'):src.index('segs=[]')])
for f in sys.argv[1:]:
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f,'-af','acompressor=threshold=-30dB:ratio=3:attack=4:release=160:makeup=3','-ac','1','-ar',str(SR),'data/x.wav'],check=True)
    _,x=wavfile.read('data/x.wav'); print(f,round(len(tight(x/32768,.16))/SR,2))
