#!/bin/sh
# usage (from studio/): sh episodes/2026-12-23-static/render.sh  -> ../2026-12-23-static-shock-winter.mp4
set -e; E=$PWD/episodes/2026-12-23-static; OUT=$(cd .. && pwd)/2026-12-23-static-shock-winter.mp4
(cd src/stickman-gary && PW_FROM=$(npm root -g)/ node render.mjs $E ep-static video $E/data/render.mp4 30 | tail -1)
M=$(ffmpeg -nostdin -hide_banner -i $E/data/render.mp4 -af loudnorm=I=-16.5:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -nostdin -v error -y -i $E/data/render.mp4 -af loudnorm=I=-16.5:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true -ar 48000 -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $OUT
