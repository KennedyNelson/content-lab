#!/bin/sh
# usage (from studio/): PW_FROM=/opt/npm-tools/x.js sh episodes/2026-12-22-santa/render.sh -> ../2026-12-22-secret-santa-swap.mp4
set -e; E=$PWD/episodes/2026-12-22-santa
node src/stickman-gary/render.mjs $E ep-santa video $E/data/render.mp4 30 | tail -1
ffmpeg -nostdin -v error -y -i $E/data/render.mp4 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart ../2026-12-22-secret-santa-swap.mp4
