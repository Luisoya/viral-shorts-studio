#!/usr/bin/env bash
# Renderiza una composición y deja el audio a -14 LUFS (pico ≤ -1,5 dBTP).
# Uso: scripts/render.sh Video003B out/video_003_B.mp4
set -euo pipefail
COMP="$1"; OUT="$2"; RAW="${OUT%.mp4}_raw.mp4"
CHROME="${REMOTION_CHROME:-/usr/bin/google-chrome}"
CORES="$(nproc)"
npx remotion render src/index.ts "$COMP" "$RAW" --codec=h264 --crf=18 --browser-executable="$CHROME" --concurrency="$CORES" --log=error
STATS=$(ffmpeg -hide_banner -i "$RAW" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
FILTER=$(python3 -c "
import json,sys; j=json.loads(sys.argv[1])
print(f\"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true\")" "$STATS")
ffmpeg -hide_banner -loglevel error -y -i "$RAW" -c:v copy -af "$FILTER" -ar 48000 -c:a aac -b:a 320k -movflags +faststart "$OUT"
rm -f "$RAW"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
