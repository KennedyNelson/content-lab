#!/usr/bin/env bash
# One-shot install of the video editing stack in a FRESH workspace (idempotent). Run from anywhere:
#   bash studio/tools/install-editing-stack.sh
# Installs: yt-dlp, sherpa-onnx + Whisper base.en model (/tmp/pp), npm libs in studio/motion (Remotion, HyperFrames,
# GSAP, Lottie, Anime, Motion, tsParticles, Matter, Rapier), the effects pack venv. ffmpeg, Playwright, Chromium are preinstalled.
set -u
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; S="$ROOT/studio"
echo "== yt-dlp + sherpa-onnx"; python3 -m pip install -q --break-system-packages yt-dlp sherpa-onnx 2>&1 | grep -v WARNING | tail -2
echo "== Whisper model"; if [ ! -d /tmp/pp/sherpa-onnx-whisper-base.en ]; then mkdir -p /tmp/pp && cd /tmp/pp && curl -sL -o m.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 && tar xjf m.tar.bz2; fi; ls /tmp/pp/sherpa-onnx-whisper-base.en | head -2
echo "== word-timing model"; if [ ! -d /tmp/pp/sherpa-onnx-streaming-zipformer-en-20M-2023-02-17 ]; then cd /tmp/pp && curl -sL -o z20.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-zipformer-en-20M-2023-02-17.tar.bz2 && tar xjf z20.tar.bz2; fi
echo "== npm libs (Remotion, HyperFrames, motion libraries)"; cd "$S/motion" && npm install --no-audit --no-fund gsap lottie-web animejs motion tsparticles matter-js @dimforge/rapier2d-compat remotion @remotion/cli @remotion/captions @remotion/transitions @remotion/motion-blur @remotion/lottie @remotion/media-utils react react-dom hyperframes 2>&1 | tail -2
echo "== effects pack"; bash "$S/effects/scripts/setup.sh" 2>&1 | tail -1
echo "== versions"; ffmpeg -version | head -1; python3 -m yt_dlp --version; "$S/motion/node_modules/.bin/remotion" versions 2>&1 | grep -i "on version"; ls "$S/motion/node_modules/.bin" | grep -E "^hyperframes$"
cat <<'NOTE'
Render commands:
  Remotion:    studio/motion/node_modules/.bin/remotion render <entry> <comp> out.mp4 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --concurrency=2
  HyperFrames: HYPERFRAMES_SKIP_SKILLS=1 PUPPETEER_EXECUTABLE_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell studio/motion/node_modules/.bin/hyperframes render . -q draft -o out.mp4
  Whisper text: python3 studio/tools/stt.py <audio>   (model in /tmp/pp)
  Word timing:  python3 studio/tools/words_sherpa.py <video>   (English; writes <video>.words.json)
NOTE
