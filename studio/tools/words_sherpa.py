#!/usr/bin/env python3
"""Word timestamps for English speech with sherpa-onnx (no huggingface needed).
   python3 studio/tools/words_sherpa.py clip.mp4      -> writes clip.words.json in the effects-pack format [{w,s,e}]
Model: sherpa-onnx-streaming-zipformer-en-20M (GitHub release asr-models), unpacked in /tmp/pp (install-editing-stack.sh does it).
Notes: English only. Rough text (names/numbers can be misheard): fix the json by hand or against the owner's script before captions.
For the accurate transcript use tools/stt.py (Whisper); this tool is for TIMING."""
import sys, os, json, subprocess, glob, numpy as np, sherpa_onnx
D = '/tmp/pp/sherpa-onnx-streaming-zipformer-en-20M-2023-02-17/'
if not os.path.isdir(D): sys.exit('model missing: run studio/tools/install-editing-stack.sh')
def audio(src):
    a = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(a, dtype=np.float32)
def words(src):
    r = sherpa_onnx.OnlineRecognizer.from_transducer(tokens=D + 'tokens.txt', encoder=D + 'encoder-epoch-99-avg-1.int8.onnx', decoder=D + 'decoder-epoch-99-avg-1.int8.onnx', joiner=D + 'joiner-epoch-99-avg-1.int8.onnx', num_threads=2, sample_rate=16000, feature_dim=80, decoding_method='greedy_search')
    x = audio(src); s = r.create_stream(); step = 3200
    for i in range(0, len(x), step):
        s.accept_waveform(16000, x[i:i + step])
        while r.is_ready(s): r.decode_stream(s)
    s.accept_waveform(16000, np.zeros(int(0.8 * 16000), dtype=np.float32)); s.input_finished()
    while r.is_ready(s): r.decode_stream(s)
    res = r.get_result_all(s); toks, ts = list(res.tokens), list(res.timestamps)
    out = []; cur = None
    for t, st in zip(toks, ts):
        if t.startswith('▁') or t.startswith(' ') or cur is None:
            if cur: out.append(cur)
            cur = {'w': t.lstrip('▁ '), 's': round(st, 2), 'e': round(st + 0.2, 2)}
        else:
            cur['w'] += t; cur['e'] = round(st + 0.2, 2)
    if cur: out.append(cur)
    for a, b in zip(out, out[1:]): a['e'] = round(min(a['e'] + 0.1, b['s']), 2) if b['s'] > a['s'] else a['e']
    return [w for w in out if w['w']]
if __name__ == '__main__':
    src = sys.argv[1]; w = words(src); p = os.path.splitext(src)[0] + '.words.json'
    json.dump(w, open(p, 'w'), indent=0)
    for x in w: print(f"{x['s']:7.2f} {x['e']:7.2f}  {x['w']}")
    print(f'saved {len(w)} words to {p}')
