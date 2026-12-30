#!/bin/bash
# ./build.sh <id> [render]
# Thumbnail (thumbnail/<id>.jpg) jadi 0.5 saat pertama video, tanpa ubah audio. "thumbnail":"asing" dalam info.json = jangan masukkan.
set -e; cd "$(dirname "$0")"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}; V=$1; T=thumbnail/$V.jpg
if grep -q '"thumbnail": *"asing"' videos/$V/info.json; then T=
else node thumbnail/jana.mjs $V; fi
[ "$2" = "render" ] || { python3 src/timing.py $V; python3 src/audio.py $V; }
node src/render.mjs $V video
K="-c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart videos/$V/$V.mp4"
if [ -n "$T" ]; then ffmpeg -v error -y -f concat -i out/$V/list.txt -i videos/$V/mix.wav -loop 1 -framerate 30 -t 0.5 -i $T -filter_complex "[2]scale=out_range=tv:out_color_matrix=bt601,format=yuv420p[t];[0:v][t]overlay=0:0:eof_action=pass[v]" -map "[v]" -map 1:a $K
else ffmpeg -v error -y -f concat -i out/$V/list.txt -i videos/$V/mix.wav -map 0:v -map 1:a $K; fi
