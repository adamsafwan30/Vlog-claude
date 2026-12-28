#!/bin/bash
# ./build.sh <id> [render]
set -e; cd "$(dirname "$0")"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}; V=$1
[ "$2" = "render" ] || { python3 src/timing.py $V; python3 src/audio.py $V; }
node src/render.mjs $V video
ffmpeg -v error -y -f concat -i out/$V/list.txt -i videos/$V/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart videos/$V/$V.mp4
