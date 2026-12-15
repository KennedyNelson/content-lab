#!/bin/sh
# usage (from studio/): sh episodes/2026-12-15-elephantname/render.sh  -> ../2026-12-15-elephants-have-names.mp4
set -e; E=$PWD/episodes/2026-12-15-elephantname
PW_FROM=${PW_FROM:-/opt/npm-tools/} node src/stickman-gary/render.mjs $E ep-elephantname video $E/data/render.mp4 30 | tail -1
M=$(ffmpeg -nostdin -hide_banner -i $E/data/render.mp4 -af loudnorm=I=-16.5:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -nostdin -v error -y -i $E/data/render.mp4 -af loudnorm=I=-16.5:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true -ar 48000 -c:v libx264 -crf 17 -preset slow -maxrate 12M -bufsize 24M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart ../2026-12-15-elephants-have-names.mp4
