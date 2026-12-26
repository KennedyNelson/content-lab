#!/bin/sh
# usage (from studio/): sh episodes/2026-12-26-jhooth/render.sh -> ../2026-12-26-jhooth-battery.mp4
set -e; E=$PWD/episodes/2026-12-26-jhooth
node src/stickman-gary/render.mjs $E ep-jhooth video $E/data/render.mp4 30 | tail -1
ffmpeg -nostdin -v error -y -i $E/data/render.mp4 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart ../2026-12-26-jhooth-battery.mp4
