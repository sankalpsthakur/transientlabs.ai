#!/usr/bin/env bash
# Generates the homepage parallax cover plates with Gemini Nano Banana, using
# the layer pipeline from google-gemini/demolab (skills/nano-banana-parallax,
# Apache-2.0), then points hero-plates.json at them.
#
#   GEMINI_API_KEY=... bash scripts/hero-parallax/generate.sh
#
# The key is read from the environment only. Nothing here ships it.
# To go back to the vector layers: node scripts/hero-parallax/draw-layers.mjs
# and restore src/components/governance/hero-plates.json from git.
set -euo pipefail

: "${GEMINI_API_KEY:?Set GEMINI_API_KEY (or export it from a .env outside the repo) before generating.}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SKILL_DIR="${NB_SKILL_DIR:-${TMPDIR:-/tmp}/nano-banana-parallax}"
WORK="${TMPDIR:-/tmp}/hero-parallax-work"
OUT="$ROOT/public/hero-parallax"
mkdir -p "$WORK" "$OUT"

if [ ! -f "$SKILL_DIR/scripts/layer_pipeline.mjs" ]; then
  tmp="$(mktemp -d)"
  git clone --depth 1 --filter=blob:none --sparse https://github.com/google-gemini/demolab.git "$tmp/demolab"
  git -C "$tmp/demolab" sparse-checkout set skills/nano-banana-parallax
  rm -rf "$SKILL_DIR" && mv "$tmp/demolab/skills/nano-banana-parallax" "$SKILL_DIR"
fi
(cd "$SKILL_DIR/scripts" && npm install --no-audit --no-fund >/dev/null)
PIPE="$SKILL_DIR/scripts/layer_pipeline.mjs"

STYLE="fine-line copperplate engraving and architectural etching in navy-black ink (#15263D) on warm cream paper (#F7F2E8), restrained cobalt (#1F3F93) accents, soft hazy late-afternoon light from the left, delicate cross-hatching, no text or logos"

# z-scene: distant process plant, tall calm copy pocket in the upper-middle.
node "$PIPE" generate --background opaque --out "$WORK/scene_raw.png" --prompt \
"Full-frame edge-to-edge 16:9 $STYLE. A wide view across a process plant at the horizon in the lower 32% of the frame: two hyperbolic cooling towers with drifting steam on the far left, a turbine hall and a single tall banded chimney left of centre, low transmission pylons in the middle, and distillation columns with ladders and a slim flare stack with a small cobalt flame on the right. Keep the upper-middle 55% of the frame as calm open paper sky with only faint horizontal hatching so a giant title reads cleanly, keep the bottom 28% as an open flat yard, and keep the bottom-right quarter understated for a separate foreground layer."
node "$PIPE" export-base --src "$WORK/scene_raw.png" --out "$OUT/nb-scene-3840.webp"

# z-mid: pipe rack across the bottom, spheres rising into the title's lower edge.
node "$PIPE" generate --background transparent --ref "$WORK/scene_raw.png" --out "$WORK/mid_raw.png" --prompt \
"Matching the exact camera elevation angle, scale, light direction and engraving style of the reference image: a close-up midground steel pipe rack with bundled pipes and X-braced bents running along the bottom 22% of the 16:9 frame and bleeding off the left and bottom edges, and two large spherical storage tanks on braced legs anchored in the bottom-right corner whose tops rise to about 45% of frame height and bleed off the right edge. Leave the upper 55% and the open centre completely empty and transparent. Contact shadows on the ground, no white rim light, isolated on a completely transparent background, RGBA PNG."
node "$PIPE" clean-rgba --src "$WORK/mid_raw.png" --bleed 12,16,14 --out "$OUT/nb-mid-3840.webp"
node "$PIPE" inspect-alpha --src "$OUT/nb-mid-3840.webp"

# z-near: steel column on the left edge, handrail bottom-left, valve handwheel with a cobalt permit tag bottom-right.
node "$PIPE" generate --background transparent --ref "$WORK/scene_raw.png" --out "$WORK/near_raw.png" --prompt \
"Matching the exact light direction and engraving style of the reference image, rendered as dark navy-black ink silhouettes: a close-up wide-flange steel column with rivets running the full height of the left 12% of the 16:9 frame, a steel handrail crossing the bottom-left corner, and a large valve handwheel 1 metre from the lens in the bottom-right corner, bleeding off the bottom and right edges, with a small cobalt-blue lockout permit tag hanging from its rim. Leave the remaining 75% of the frame completely empty and transparent. Crisp silhouettes, dark ambient shadows, no white rim light, isolated on a completely transparent background, RGBA PNG."
node "$PIPE" clean-rgba --src "$WORK/near_raw.png" --bleed 12,16,14 --out "$OUT/nb-near-3840.webp"
node "$PIPE" inspect-alpha --src "$OUT/nb-near-3840.webp"

cat > "$ROOT/src/components/governance/hero-plates.json" <<JSON
{
  "source": "nano-banana",
  "scene": "/hero-parallax/nb-scene-3840.webp",
  "mid": "/hero-parallax/nb-mid-3840.webp",
  "near": "/hero-parallax/nb-near-3840.webp"
}
JSON
echo "Plates written to public/hero-parallax/nb-*.webp and hero-plates.json updated. Review the composite before committing."
