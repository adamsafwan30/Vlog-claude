#!/bin/bash
# ./semak.sh <id>: bina video, kemudian semak hitam/beku, tempoh, kelantangan dan transkrip
cd "$(dirname "$0")"; f=videos/$1/$1.mp4; ./build.sh $1 2>&1 | grep -v 404 | tail -1
echo "hitam/beku: [$(ffmpeg -i $f -an -vf blackdetect=d=0.1,freezedetect=n=0.0003:d=0.7 -f null - 2>&1 | grep -E 'black_start|freeze_')]"
ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $f; ffmpeg -i $f -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I|Peak):"; python3 src/check_voice.py $f
