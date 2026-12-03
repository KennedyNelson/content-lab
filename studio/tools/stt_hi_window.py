# Hindi STT check with Whisper turbo (sherpa-onnx, model in /tmp/pp/sherpa-onnx-whisper-turbo from the k2-fsa asr-models release).
# Usage: python3 stt_hi_window.py clip.mp3:start:end ...  Long Hindi clips get cut off, so check ~1.5 s windows.
import sherpa_onnx, sys, subprocess, numpy as np
d='/tmp/pp/sherpa-onnx-whisper-turbo/turbo-'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='hi',task='transcribe',num_threads=4,tail_paddings=2000)
for spec in sys.argv[1:]:
    f,a,b=spec.split(':')
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',a,'-to',b,'-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
    s=r.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4800,np.float32),x,np.zeros(24000,np.float32)])); r.decode_stream(s); print(spec,'|',s.result.text)
