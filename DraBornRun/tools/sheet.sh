#!/bin/bash
# Geliştirme: tools/sheet.sh out.png cols w h url... — 3 paralel tarayıcıyla kontakt baskı
out=$1; cols=$2; w=$3; h=$4; shift 4; n=$#; k=3; t=$(mktemp -d); urls=("$@"); per=$(( (n + k - 1) / k )); (( per < cols )) && per=$cols; per=$(( (per + cols - 1) / cols * cols )); parts=()
for ((i = 0; i * per < n; i++)); do node "$(dirname "$0")/shots.mjs" $t/$i.png $cols $w $h "${urls[@]:i*per:per}" 2>&1 | grep -v KHR_par | grep -v "\] seg" | cut -c1-${CUT:-300} & parts+=($t/$i.png); done; wait
if ((${#parts[@]} == 1)); then cp ${parts[0]} $out; else a=(); f=""; for ((i = 0; i < ${#parts[@]}; i++)); do a+=(-i ${parts[i]}); f+="[$i]pad=$((w * cols)):ih[p$i];"; done; for ((i = 0; i < ${#parts[@]}; i++)); do f+="[p$i]"; done; ffmpeg -y -loglevel error "${a[@]}" -filter_complex "${f}vstack=inputs=${#parts[@]}" $out; fi
