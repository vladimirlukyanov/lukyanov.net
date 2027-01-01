#!/bin/sh
# Makes the homepage video from one original; run it with `make video SRC=~/Downloads/original.mp4`.
# Runs in Docker (Makefile): the original is /src, the results go to /out (backend/src/assets/video).
#
#   desktop  1920x1080    tablet  1280x720    phone  720x896, cropped upright
#
# each as .av1.mp4 (the smallest), .hevc.mp4 (iPhones, iPads and Macs without AV1) and .h264.mp4
# (everything else), plus a cover: the first frame, shown until the video plays.
# No sound: it plays by itself, which browsers allow only for silent videos.
set -eu

# The end dissolves into the beginning for this many seconds, so the loop has no visible jump
FADE=0.8
# Phone: where the middle of the upright crop is, as a part of the width. Follows the walker, who
# goes from the right side (0.775) to the middle (0.47) between 1.5 s and 12.5 s. For another
# video set FROM and TO to the same number for a crop that stands still, e.g. 0.5.
FROM=0.775 TO=0.47 START=1.5 END=12.5

mkdir -p /tmp/v
LENGTH=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 /src)
CUT=$(awk "BEGIN {print $LENGTH - 2 * $FADE}")
U="clip((t-$START)/($END-$START)\,0\,1)"
CENTER="($FROM+($TO-$FROM)*($U*$U*(3-2*$U)))"

echo "[1/4 Scaling, cropping, closing the loop]"
LOOP="split[a][b];[b]trim=0:$FADE,setpts=PTS-STARTPTS[head];[a]trim=start=$FADE,setpts=PTS-STARTPTS[body];[body][head]xfade=transition=fade:duration=$FADE:offset=$CUT,format=yuv420p"
ffmpeg -v error -y -i /src -filter_complex "
  [0:v]fps=30000/1001,settb=AVTB,split=2[d][p];
  [d]scale=1920:1080:flags=lanczos,$LOOP[desktop];
  [p]format=yuv444p,crop=w=ih*720/896:h=ih:x='clip(iw*$CENTER-ow/2\,0\,iw-ow)':y=0,scale=720:896:flags=lanczos,setsar=1,$(echo "$LOOP" | sed 's/\[a\]/[pa]/g; s/\[b\]/[pb]/g; s/\[head\]/[phead]/g; s/\[body\]/[pbody]/g')[phone]" \
  -map "[desktop]" -c:v libx264 -preset ultrafast -qp 0 /tmp/v/desktop.mkv \
  -map "[phone]" -c:v libx264 -preset ultrafast -qp 0 /tmp/v/phone.mkv
ffmpeg -v error -y -i /tmp/v/desktop.mkv -vf scale=1280:720:flags=lanczos -c:v libx264 -preset ultrafast -qp 0 /tmp/v/tablet.mkv

COMMON="-an -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -map_metadata -1 -movflags +faststart -g 150"

# name, then the quality for AV1, HEVC and H.264: a higher number is a smaller file.
# H.264 with level 4.0 and 4 references: older phones cannot play more.
# AV1 in 10 bits with variance boost: without them the dark clothes turn into visible blocks.
convert() {
  in="/tmp/v/$1.mkv" out="/out/$1"
  SVT_LOG=1 ffmpeg -v error -y -i "$in" -c:v libsvtav1 -preset 3 -crf "$2" -pix_fmt yuv420p10le \
    -svtav1-params tune=0:enable-variance-boost=1:variance-boost-strength=3 $COMMON "$out.av1.mp4" &
  ffmpeg -v error -y -i "$in" -c:v libx265 -preset slow -crf "$3" -pix_fmt yuv420p -tag:v hvc1 -x265-params log-level=error $COMMON "$out.hevc.mp4" &
  ffmpeg -v error -y -i "$in" -c:v libx264 -preset veryslow -profile:v high -level 4.0 -refs 4 -crf "$4" -pix_fmt yuv420p $COMMON "$out.h264.mp4" &
  wait
}
echo "[2/4 Desktop]" && convert desktop 58 33 31
echo "[3/4 Tablet]" && convert tablet 57 32 30
echo "[4/4 Phone]" && convert phone 57 32 30

for name in desktop phone; do
  ffmpeg -v error -y -i "/tmp/v/$name.mkv" -frames:v 1 -q:v 2 "/out/$name.jpg"
done

# `wait` hides a failed conversion: check that all files are there
for name in desktop tablet phone; do
  for codec in av1 hevc h264; do ffprobe -v error "/out/$name.$codec.mp4"; done
done
ls -l /out
