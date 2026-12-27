#!/bin/bash
# suara -> audio -> render -> mp4 (guna: ./build.sh)
set -e; cd "$(dirname "$0")"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}
[ "$1" = "render" ] || { python3 src/tts.py; python3 src/audio.py; }
node src/render.mjs video
ffmpeg -v error -y -f concat -i out/list.txt -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart kipas-mini.mp4
