#!/bin/sh
# usage (from studio/): sh episodes/2026-12-25-netflix/render.sh -> ../2026-12-25-jaan-de-dunga.mp4
set -e; E=$PWD/episodes/2026-12-25-netflix
node src/stickman-gary/render.mjs $E ep-netflix video $E/data/render.mp4 30 | tail -1
ffmpeg -nostdin -v error -y -i $E/data/render.mp4 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart ../2026-12-25-jaan-de-dunga.mp4
