# usage: sh get.sh <name> <url>  -> takes/<name>.mp3
curl -sS -f -L -o takes/$1.mp3 "$2" && echo "$1 $(ffprobe -v error -show_entries format=duration -of csv=p=0 takes/$1.mp3)"
