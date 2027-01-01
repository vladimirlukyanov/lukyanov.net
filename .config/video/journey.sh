# From the abandoned factory to the mountains (original: "fdsfsdf.mp4"): ten shots, hard cuts.
FADE=0

# The factory was dark and contrasty, with gray skin and an ultramarine tracksuit; the mountains
# were flat and a little dull. Now the shadows are open, the skin is warm and the tracksuit has
# about the same blue everywhere. White stays white.
grade() {
  # Tracksuit: some of the blue goes to green, which leaves everything neutral as it was
  blue="colorchannelmixer=gg=0.88:gb=0.12:bb=0.92:bg=0.08"
  warm="colorbalance=rs=0.01:rm=0.045:gm=0.03:bm=-0.03,curves=b='0/0 0.6/0.57 1/1',vibrance=0.1"
  case $1 in
    factory) echo "$blue,curves=all='0/0.01 0.1/0.14 0.3/0.38 0.6/0.67 0.85/0.88 1/1',$warm" ;;
    face) echo "$blue,curves=all='0/0.01 0.1/0.13 0.3/0.36 0.6/0.65 0.85/0.87 1/1',$warm" ;;
    shirt) echo "$blue,curves=all='0/0.01 0.1/0.14 0.3/0.38 0.6/0.66 0.85/0.87 1/0.98',$warm" ;;
    jacket) echo "$blue,curves=all='0/0.01 0.1/0.17 0.25/0.40 0.5/0.69 0.8/0.91 1/1',$warm" ;;
    dance) echo "$blue,curves=all='0/0.01 0.1/0.15 0.3/0.41 0.6/0.70 0.85/0.90 1/1',$warm" ;;
    meadow) echo "curves=all='0/0 0.15/0.13 0.4/0.41 0.7/0.71 0.9/0.895 1/0.985',colorbalance=rm=0.035:gm=0.015:bm=-0.035,vibrance=0.18" ;;
    valley) echo "curves=all='0/0.005 0.1/0.13 0.3/0.38 0.6/0.67 0.85/0.88 1/0.99',colorbalance=rm=0.04:gm=0.005:bm=-0.03,vibrance=0.18" ;;
  esac
}

# Shots 4 and 5: the original switches between T-shirt and jacket every 2 frames, seven times in
# half a second. That is a strobe, which can trigger seizures (WCAG 2.3.1: at most three flashes
# a second), so here it switches once, in the same time.
shots() {
  cat <<END
0-63 factory 0.51
64-112 factory 0.495
113-220 face $(move 0.49 0.54 1.9 2.8)
221,222,225,226,229,230,233,234 shirt 0.47
223,224,227,228,231,232,235,236 jacket 0.47
237-250 dance $(move 0.40 0.47 0 0.45)
251-275 shirt $(move 0.45 0.64 0 0.8)
276-315 meadow $(move 0.42 0.38 0 1.3)
316-368 meadow $(move 0.42 0.35 0 1.7)
369-434 meadow $(move 0.55 0.49 0 2.1)
435-572 valley 0.5
END
}
