#!/bin/sh
# usage: sh get.sh name url [name url ...]  -> takes/name.mp3, emotion + STT check
cd "$(dirname "$0")/takes"; F=""
while [ $# -gt 1 ]; do curl -sS -f -o "$1.mp3" "$2" || echo FAIL $1; F="$F $1.mp3"; shift 2; done
python3 ../../../tools/emotion_check.py $F 2>&1 | grep -v -i warn | grep -v "^ *$"; python3 ../../../tools/stt.py $F 2>&1 | grep "|"
