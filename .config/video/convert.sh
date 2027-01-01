#!/bin/sh
# Makes a homepage video from one original: `make video NAME=journey SRC=$HOME/Downloads/original.mp4`.
# Runs in Docker (Makefile): the original is /src, the results go to /out (backend/src/assets/video/NAME).
#
#   desktop  1920x1080    tablet  1280x720    phone  720x896, cropped upright
#
# each as .av1.mp4 (the smallest), .hevc.mp4 (iPhones, iPads and Macs without AV1) and .h264.mp4
# (everything else), plus a cover: the first frame, shown until the video plays.
# No sound: it plays by itself, which browsers allow only for silent videos.
#
# What differs between videos is in NAME.sh, next to this file:
#
#   FADE         seconds in which the end dissolves into the beginning; 0 for a plain cut
#   grade NAME   prints the ffmpeg filters of a color correction
#   shots        prints the shots, one per line: frames, color correction, and where the middle of
#                the phone's upright crop is, as a part of the width. Frames are FIRST-LAST or a
#                list with commas, counted at 29.97 per second.
set -eu

# A crop that goes from one place to another: move FROM TO START END (seconds within the shot)
move() {
  u="clip((t-$3)/($4-$3)\,0\,1)"
  echo "($1+($2-($1))*($u*$u*(3-2*$u)))"
}
. "/config/$NAME.sh"

LOSSLESS="-an -c:v libx264 -preset ultrafast -qp 0"
mkdir -p /tmp/v

echo "[1/5 Scaling]"
ffmpeg -v error -y -i /src -vf "fps=30000/1001,scale=1920:1080:flags=lanczos,format=yuv444p10le" $LOSSLESS /tmp/v/all.mkv

echo "[2/5 Color and crop, shot by shot]"
shots > /tmp/v/shots
i=100
while read -r frames grade center <&3; do
  i=$((i + 1))
  case $frames in
    *-*) pick="between(n\,${frames%-*}\,${frames#*-})" ;;
    *) pick="eq(n\,$(echo "$frames" | sed 's/,/)+eq(n\\,/g'))" ;;
  esac
  ffmpeg -v error -y -i /tmp/v/all.mkv -filter_complex "
    [0:v]select='$pick',setpts=N/FRAME_RATE/TB,scale=in_color_matrix=bt709,format=gbrp16le,$(grade "$grade"),split=2[d][p];
    [d]scale=out_color_matrix=bt709:out_range=tv,format=yuv444p10le[desktop];
    [p]crop=w=ih*720/896:h=ih:x='clip(iw*$center-ow/2\,0\,iw-ow)':y=0,scale=720:896:flags=lanczos:out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv444p10le[phone]" \
    -map "[desktop]" $LOSSLESS "/tmp/v/desktop.$i.mkv" -map "[phone]" $LOSSLESS "/tmp/v/phone.$i.mkv"
  for name in desktop phone; do echo "file $name.$i.mkv" >> /tmp/v/$name.txt; done
done 3< /tmp/v/shots

LOOP=null
if [ "$FADE" != 0 ]; then
  CUT=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/v/all.mkv | awk "{print \$1 - 2 * $FADE}")
  LOOP="split[a][b];[b]trim=0:$FADE,setpts=PTS-STARTPTS[head];[a]trim=start=$FADE,setpts=PTS-STARTPTS[body];[body][head]xfade=transition=fade:duration=$FADE:offset=$CUT"
fi
for name in desktop phone; do
  ffmpeg -v error -y -f concat -i /tmp/v/$name.txt -vf "fps=30000/1001,settb=AVTB,$LOOP" $LOSSLESS /tmp/v/$name.mkv
done
ffmpeg -v error -y -i /tmp/v/desktop.mkv -vf scale=1280:720:flags=lanczos $LOSSLESS /tmp/v/tablet.mkv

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
echo "[3/5 Desktop]" && convert desktop ${DESKTOP:-58 33 31}
echo "[4/5 Tablet]" && convert tablet ${TABLET:-57 32 30}
echo "[5/5 Phone]" && convert phone ${PHONE:-57 32 30}

for name in desktop phone; do
  ffmpeg -v error -y -i "/tmp/v/$name.mkv" -frames:v 1 -q:v 2 -pix_fmt yuvj420p "/out/$name.jpg"
done

# `wait` hides a failed conversion: check that all files are there
for name in desktop tablet phone; do
  for codec in av1 hevc h264; do ffprobe -v error "/out/$name.$codec.mp4"; done
done
ls -l /out
