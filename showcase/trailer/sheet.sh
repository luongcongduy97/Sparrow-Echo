#!/bin/bash
# All scenes on one picture: three moments each, two scenes per row. Usage: ./sheet.sh out.jpg [ids...]
cd "$(dirname "$0")"; out=$1; shift; ids=${@:-$(ls preview/*_0.jpg | xargs -n1 basename | sed 's/_0.jpg//' | sort | awk '/^T00/{print "0 "$0;next}/^A17/{print "8 "$0;next}/^T99/{print "9 "$0;next}/^A/{print "1 "$0;next}/^M/{print "2 "$0;next}{print "3 "$0}' | sort -k1,1n -k2 | cut -d' ' -f2)}
t=$(mktemp -d); n=0; for i in $ids; do for k in 0 1 2; do ffmpeg -y -loglevel error -i preview/${i}_$k.jpg -vf "scale=400:225,drawtext=text='$i':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@.6" $t/$(printf %03d $n).png; n=$((n+1)); done; done
ffmpeg -y -loglevel error -i $t/%03d.png -vf "tile=6x$(((n+5)/6)):padding=3" -frames:v 1 -q:v 4 "$out"; rm -r $t
