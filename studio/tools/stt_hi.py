import sherpa_onnx,sys,subprocess,numpy as np
d='/tmp/pp/sherpa-onnx-whisper-turbo/turbo-'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='hi',task='transcribe',num_threads=4,tail_paddings=1500)
for f in sys.argv[1:]:
    a=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-af','apad=pad_dur=1','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    s=r.create_stream();s.set_option('max_tokens_per_second','20');s.accept_waveform(16000,np.frombuffer(a,dtype=np.float32));r.decode_stream(s);print(f,'|',s.result.text)
