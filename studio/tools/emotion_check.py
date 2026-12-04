#!/usr/bin/env python3
"""Emotion QA for AI Awaaz clips (owner 2026-12-05: dialogues must never sound flat).
usage: python3 emotion_check.py raw/l1.mp3 raw/l2.mp3 ...   (or a directory)
Per clip: pitch spread (semitone std of voiced f0), pitch range (p95-p5 semitones), loudness range (dB, p95-p10 of 50 ms RMS),
syllable-ish onset rate. FLAT = pitch std < 4.0 st OR loudness range < 9 dB. Reaction/shout lines should show range >= 14 dB.
The whole reel is also checked for VARIETY: the spread of the clips' mean pitch and loudness must be wide (>= 2 st, >= 4 dB),
otherwise every line sounds the same. Exit code 1 if any line is FLAT (regenerate it with stronger tags/direction)."""
import sys, os, glob, numpy as np, subprocess, tempfile, librosa
files=[]
for a in sys.argv[1:]: files+=sorted(glob.glob(os.path.join(a,'*.mp3')))if os.path.isdir(a) else [a]
rows=[]
for f in files:
    w=tempfile.mktemp(suffix='.wav'); subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f,'-ac','1','-ar','22050',w],check=True)
    y,sr=librosa.load(w,sr=22050); os.remove(w)
    f0,vf,_=librosa.pyin(y,fmin=70,fmax=500,sr=sr); v=f0[vf&~np.isnan(f0)]
    st=12*np.log2(v/np.median(v)) if len(v)>10 else np.array([0.])
    rms=librosa.feature.rms(y=y,frame_length=1102,hop_length=551)[0]; db=20*np.log10(rms+1e-6); act=db[db>db.max()-45]
    lr=float(np.percentile(act,95)-np.percentile(act,10)); on=len(librosa.onset.onset_detect(y=y,sr=sr))/(len(y)/sr)
    rows.append((os.path.basename(f),len(y)/sr,float(st.std()),float(np.percentile(st,95)-np.percentile(st,5)),lr,on,float(np.mean(12*np.log2(v/100)) if len(v) else 0),float(np.mean(act))))
bad=0
print('clip         sec  pitchSD  pitchRange  loudRange  onsets/s  verdict')
for n,d,sd,pr,lr,on,mp,ml in rows:
    flat=sd<4.0 or lr<9; bad+=flat; print(f'{n:12s} {d:5.1f} {sd:6.1f}st {pr:8.1f}st {lr:8.1f}dB {on:7.1f}   {"FLAT" if flat else "ok"}')
if len(rows)>1:
    mp=[r[6] for r in rows]; ml=[r[7] for r in rows]; print(f'variety: mean-pitch spread {max(mp)-min(mp):.1f} st (want >=2), mean-loudness spread {max(ml)-min(ml):.1f} dB (want >=4)')
sys.exit(1 if bad else 0)
