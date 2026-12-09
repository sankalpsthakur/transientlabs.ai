/**
 * Draws the interim vector layers for the homepage parallax cover
 * (public/hero-parallax/{scene,mid,near}.svg): a fine-line engraving of a
 * process plant in Transient Labs ink on paper. Every layer shares one
 * 1920x1080 (16:9) frame so they stay aligned in the shared stack.
 *
 * The Nano Banana plates from generate.sh replace these when present.
 * Run: node scripts/hero-parallax/draw-layers.mjs
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../../public/hero-parallax");
const W = 1920;
const H = 1080;
const INK = "#15263d";
const SIGNAL = "#1f3f93";
const PAPER = "#f7f2e8";

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const f = (n) => Math.round(n * 10) / 10;

const svg = (body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
  `<defs>${defs}</defs>${body}</svg>\n`;

const hatch = (id, color, op, gap, angle, w = 1) =>
  `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${gap}" height="${gap}" patternTransform="rotate(${angle})">` +
  `<line x1="0" y1="0" x2="0" y2="${gap}" stroke="${color}" stroke-opacity="${op}" stroke-width="${w}"/></pattern>`;

/* ---------- z-scene: sky, haze, distant plant ---------- */
function scene() {
  const HZ = 742; // horizon
  const far = "rgba(21,38,61,0.16)";
  const farLine = "rgba(21,38,61,0.42)";
  let b = "";
  const defs =
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#efe7d8"/><stop offset="0.55" stop-color="#f6f0e4"/><stop offset="0.86" stop-color="#ece2d0"/><stop offset="1" stop-color="#e2d6c1"/></linearGradient>` +
    `<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fbf6ec" stop-opacity="1"/><stop offset="1" stop-color="#fbf6ec" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9ccb5"/><stop offset="1" stop-color="#cbbca2"/></linearGradient>` +
    `<radialGradient id="steam" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fbf8f2" stop-opacity="0.95"/><stop offset="0.7" stop-color="#f7f2e8" stop-opacity="0.55"/><stop offset="1" stop-color="#f7f2e8" stop-opacity="0"/></radialGradient>` +
    hatch("hs", INK, 0.22, 5, 35) +
    hatch("hd", INK, 0.34, 3.4, 35) +
    hatch("hg", INK, 0.16, 7, 0, 0.8) +
    hatch("hsky", INK, 0.05, 9, 0, 0.8);

  b += `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  b += `<rect width="${W}" height="380" fill="url(#hsky)"/>`;
  b += `<ellipse cx="960" cy="560" rx="760" ry="320" fill="url(#sun)"/>`;

  // far ridge
  let ridge = `M0 ${HZ - 40}`;
  for (let x = 0; x <= W; x += 40) ridge += ` L${x} ${f(HZ - 38 - Math.sin(x / 260) * 14 - Math.sin(x / 90) * 5 - rnd() * 4)}`;
  ridge += ` L${W} ${HZ} L0 ${HZ}Z`;
  b += `<path d="${ridge}" fill="rgba(21,38,61,0.07)"/>`;

  // cooling towers (hyperboloid) with steam
  const tower = (cx, base, hw, h) => {
    const top = base - h;
    const waist = hw * 0.62, lip = hw * 0.7;
    const d = `M${cx - hw} ${base} C${cx - waist} ${base - h * 0.55} ${cx - waist} ${top + h * 0.2} ${cx - lip} ${top} L${cx + lip} ${top} C${cx + waist} ${top + h * 0.2} ${cx + waist} ${base - h * 0.55} ${cx + hw} ${base} Z`;
    let s = `<path d="${d}" fill="${far}"/><path d="${d}" fill="url(#hs)"/><path d="${d}" fill="none" stroke="${farLine}" stroke-width="1.2"/>`;
    // vertical shading on the shadow side
    s += `<path d="M${cx + hw * 0.15} ${base} C${cx + waist * 0.3} ${base - h * 0.5} ${cx + waist * 0.4} ${top + h * 0.25} ${cx + lip * 0.4} ${top} L${cx + lip} ${top} C${cx + waist} ${top + h * 0.2} ${cx + waist} ${base - h * 0.55} ${cx + hw} ${base} Z" fill="url(#hd)"/>`;
    for (let i = 1; i < 6; i++) {
      const y = base - (h * i) / 6;
      s += `<line x1="${f(cx - hw * 0.68)}" x2="${f(cx + hw * 0.68)}" y1="${f(y)}" y2="${f(y)}" stroke="${farLine}" stroke-opacity="0.25" stroke-width="0.6"/>`;
    }
    // steam plume drifting right
    for (let i = 0; i < 6; i++) {
      const r = lip * (0.7 + i * 0.2);
      s += `<ellipse cx="${f(cx + i * lip * 0.55 + 10)}" cy="${f(top - 14 - i * lip * 0.42)}" rx="${f(r * 0.9)}" ry="${f(r * 0.5)}" fill="rgba(21,38,61,0.025)"/>`;
      s += `<ellipse cx="${f(cx + i * lip * 0.55 + rnd() * 8)}" cy="${f(top - 26 - i * lip * 0.42)}" rx="${f(r)}" ry="${f(r * 0.62)}" fill="url(#steam)" opacity="${f(0.8 - i * 0.1)}"/>`;
    }
    return s;
  };
  b += tower(250, HZ + 6, 120, 300);
  b += tower(470, HZ + 6, 96, 248);

  // long turbine hall
  b += `<rect x="560" y="${HZ - 92}" width="300" height="98" fill="${far}"/><rect x="560" y="${HZ - 92}" width="300" height="98" fill="url(#hg)"/>`;
  b += `<path d="M560 ${HZ - 92} L710 ${HZ - 118} L860 ${HZ - 92}" fill="rgba(21,38,61,0.12)" stroke="${farLine}" stroke-width="1"/>`;
  for (let x = 580; x < 850; x += 24) b += `<rect x="${x}" y="${HZ - 70}" width="10" height="28" fill="rgba(21,38,61,0.18)"/>`;

  // tall stack with aircraft-warning bands
  const stack = (x, w, h) => {
    let s = `<path d="M${x - w} ${HZ} L${x - w * 0.62} ${HZ - h} L${x + w * 0.62} ${HZ - h} L${x + w} ${HZ}Z" fill="${far}" stroke="${farLine}" stroke-width="1"/>`;
    for (let i = 0; i < 3; i++) {
      const y = HZ - h + i * 22;
      s += `<rect x="${f(x - w * 0.64)}" y="${y}" width="${f(w * 1.28)}" height="9" fill="rgba(21,38,61,0.3)"/>`;
    }
    s += `<circle cx="${x}" cy="${HZ - h - 6}" r="3.2" fill="${SIGNAL}"/>`;
    return s;
  };
  b += stack(905, 16, 380);

  // transmission pylons and catenary wires (left to centre, low)
  const pylon = (x, h) => {
    const base = HZ;
    const t = base - h;
    let s = `<path d="M${x - 16} ${base} L${x - 3} ${t} L${x + 3} ${t} L${x + 16} ${base}" fill="none" stroke="${farLine}" stroke-width="1"/>`;
    for (let y = t + 12; y < base; y += 16) {
      const k = (y - t) / h;
      s += `<line x1="${f(x - 3 - 13 * k)}" y1="${y}" x2="${f(x + 3 + 13 * (k + 0.1))}" y2="${y + 16}" stroke="${farLine}" stroke-opacity="0.6" stroke-width="0.6"/>`;
    }
    s += `<line x1="${x - 26}" x2="${x + 26}" y1="${t + 14}" y2="${t + 14}" stroke="${farLine}" stroke-width="1"/>`;
    s += `<line x1="${x - 18}" x2="${x + 18}" y1="${t + 30}" y2="${t + 30}" stroke="${farLine}" stroke-width="1"/>`;
    return s;
  };
  const pyl = [[40, 150], [1010, 120], [1190, 104]];
  for (const [x, h] of pyl) b += pylon(x, h);
  for (const dy of [14, 30]) {
    for (const off of [-26, 26]) {
      const [x1, h1] = pyl[1], [x2, h2] = pyl[2];
      const ya = HZ - h1 + dy, yb = HZ - h2 + dy;
      b += `<path d="M${x1 + off} ${ya} Q${(x1 + x2) / 2} ${Math.max(ya, yb) + 26} ${x2 + off} ${yb}" fill="none" stroke="${farLine}" stroke-opacity="0.5" stroke-width="0.6"/>`;
    }
  }

  // distillation columns and refinery on the right
  const column = (x, w, h, platforms) => {
    let s = `<rect x="${x - w / 2}" y="${HZ - h}" width="${w}" height="${h}" rx="${w / 2}" fill="${far}"/>`;
    s += `<rect x="${x}" y="${HZ - h}" width="${w / 2}" height="${h}" fill="url(#hd)"/>`;
    s += `<rect x="${x - w / 2}" y="${HZ - h}" width="${w}" height="${h}" rx="${w / 2}" fill="none" stroke="${farLine}" stroke-width="1"/>`;
    for (let i = 1; i <= platforms; i++) {
      const y = HZ - (h * i) / (platforms + 1);
      s += `<line x1="${x - w / 2 - 10}" x2="${x + w / 2 + 10}" y1="${f(y)}" y2="${f(y)}" stroke="${farLine}" stroke-width="1.2"/>`;
      s += `<line x1="${x - w / 2 - 10}" x2="${x - w / 2 - 10}" y1="${f(y)}" y2="${f(y - 9)}" stroke="${farLine}" stroke-width="0.7"/>`;
      s += `<line x1="${x + w / 2 + 10}" x2="${x + w / 2 + 10}" y1="${f(y)}" y2="${f(y - 9)}" stroke="${farLine}" stroke-width="0.7"/>`;
    }
    // ladder cage
    s += `<line x1="${x + w / 2 + 4}" x2="${x + w / 2 + 4}" y1="${HZ - h + 10}" y2="${HZ}" stroke="${farLine}" stroke-opacity="0.6" stroke-width="0.7"/>`;
    return s;
  };
  b += column(1390, 36, 330, 6);
  b += column(1452, 26, 262, 5);
  b += column(1505, 44, 380, 7);
  b += column(1586, 22, 210, 4);
  b += column(1760, 30, 290, 5);

  // flare stack with a small cobalt flame and heat shimmer
  const fx = 1660;
  b += `<line x1="${fx}" x2="${fx}" y1="${HZ}" y2="${HZ - 430}" stroke="${farLine}" stroke-width="3"/>`;
  for (let y = HZ - 420; y < HZ; y += 46) {
    b += `<line x1="${fx}" y1="${y}" x2="${fx - 34}" y2="${y + 46}" stroke="${farLine}" stroke-opacity="0.45" stroke-width="0.7"/><line x1="${fx}" y1="${y}" x2="${fx + 34}" y2="${y + 46}" stroke="${farLine}" stroke-opacity="0.45" stroke-width="0.7"/>`;
  }
  b += `<path d="M${fx} ${HZ - 432} C${fx - 9} ${HZ - 452} ${fx - 2} ${HZ - 470} ${fx + 4} ${HZ - 486} C${fx + 7} ${HZ - 466} ${fx + 11} ${HZ - 450} ${fx} ${HZ - 432}Z" fill="${SIGNAL}" fill-opacity="0.85"/>`;
  b += `<ellipse cx="${fx + 2}" cy="${HZ - 456}" rx="26" ry="34" fill="${SIGNAL}" fill-opacity="0.08"/>`;

  // small tanks and process blocks on the far horizon
  for (const [x, r] of [[1110, 34], [1180, 28], [1840, 40]]) {
    b += `<path d="M${x - r} ${HZ} L${x - r} ${HZ - r * 0.9} Q${x} ${HZ - r * 1.25} ${x + r} ${HZ - r * 0.9} L${x + r} ${HZ}Z" fill="${far}" stroke="${farLine}" stroke-width="1"/>`;
    b += `<rect x="${x}" y="${HZ - r * 0.95}" width="${r}" height="${r * 0.95}" fill="url(#hs)"/>`;
  }
  b += `<rect x="1240" y="${HZ - 60}" width="120" height="60" fill="${far}" stroke="${farLine}" stroke-width="1"/>`;
  b += `<rect x="1240" y="${HZ - 60}" width="120" height="60" fill="url(#hg)"/>`;

  // ground plane with perspective rows
  b += `<rect x="0" y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#ground)"/>`;
  for (let i = 0; i < 14; i++) {
    const y = HZ + Math.pow(i / 13, 1.8) * (H - HZ);
    b += `<line x1="0" x2="${W}" y1="${f(y)}" y2="${f(y)}" stroke="${INK}" stroke-opacity="${f(0.05 + i * 0.006)}" stroke-width="0.8"/>`;
  }
  for (let i = -16; i <= 16; i++) {
    const x2 = 960 + i * 210;
    b += `<line x1="${960 + i * 22}" y1="${HZ}" x2="${x2}" y2="${H}" stroke="${INK}" stroke-opacity="0.05" stroke-width="0.8"/>`;
  }
  b += `<line x1="0" x2="${W}" y1="${HZ}" y2="${HZ}" stroke="${farLine}" stroke-width="1"/>`;
  // low haze over the horizon
  b += `<rect x="0" y="${HZ - 60}" width="${W}" height="90" fill="#f7f2e8" opacity="0.28"/>`;
  return svg(b, defs);
}

/* ---------- z-mid: pipe rack and spheres, bled off the bottom ---------- */
function mid() {
  const C = "#33465e";
  const L = "#15263d";
  let b = "";
  const defs =
    hatch("m1", L, 0.4, 4, 35) +
    hatch("m2", L, 0.55, 2.6, 35) +
    `<linearGradient id="sph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cdb9"/><stop offset="0.55" stop-color="#b9ad98"/><stop offset="1" stop-color="#8f8676"/></linearGradient>` +
    `<linearGradient id="pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc4b0"/><stop offset="0.5" stop-color="#a99e8a"/><stop offset="1" stop-color="#6f6a60"/></linearGradient>`;

  // Horton spheres on the right, rising into the lower edge of the title
  const sphere = (cx, cy, r) => {
    let s = "";
    // legs
    for (let i = -3; i <= 3; i++) {
      const x = cx + i * r * 0.3;
      s += `<rect x="${f(x - 5)}" y="${f(cy)}" width="10" height="${f(H - cy)}" fill="${C}"/>`;
    }
    for (let i = -3; i < 3; i++) {
      const x = cx + i * r * 0.3;
      s += `<path d="M${f(x)} ${f(cy + 20)} L${f(x + r * 0.3)} ${f(cy + r * 0.9)} M${f(x + r * 0.3)} ${f(cy + 20)} L${f(x)} ${f(cy + r * 0.9)}" stroke="${C}" stroke-width="2.4"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sph)"/>`;
    s += `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${r * 0.35} ${r} 0 0 0 ${cx} ${cy - r}Z" fill="url(#m1)"/>`;
    s += `<path d="M${cx + r * 0.55} ${cy - r * 0.83} A${r} ${r} 0 0 1 ${cx + r * 0.55} ${cy + r * 0.83} A${r * 0.2} ${r * 0.83} 0 0 0 ${cx + r * 0.55} ${cy - r * 0.83}Z" fill="url(#m2)"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.14}" fill="none" stroke="${L}" stroke-opacity="0.45" stroke-width="1.4"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${L}" stroke-width="1.6"/>`;
    // top platform and stair
    s += `<path d="M${cx - r * 0.22} ${cy - r * 0.97} L${cx + r * 0.22} ${cy - r * 0.97}" stroke="${L}" stroke-width="2"/>`;
    s += `<path d="M${cx - r * 0.22} ${cy - r * 0.97} l0 -14 M${cx + r * 0.22} ${cy - r * 0.97} l0 -14 M${cx - r * 0.22} ${cy - r * 0.97 - 14} L${cx + r * 0.22} ${cy - r * 0.97 - 14}" stroke="${L}" stroke-width="1.2"/>`;
    let st = `M${cx - r * 0.2} ${cy - r * 0.97}`;
    for (let a = -100; a <= 60; a += 8) {
      const rad = (a * Math.PI) / 180;
      st += ` L${f(cx + (r + 9) * Math.cos(rad))} ${f(cy + (r + 9) * Math.sin(rad))}`;
    }
    s += `<path d="${st}" fill="none" stroke="${L}" stroke-width="1.4"/>`;
    return s;
  };
  b += sphere(1585, 760, 175);
  b += sphere(1850, 820, 150);

  // pipe rack across the bottom, left to right
  const top = 868;
  const bents = [];
  for (let x = -40; x < 1460; x += 150) bents.push(x);
  for (const x of bents) {
    b += `<rect x="${x}" y="${top}" width="14" height="${H - top}" fill="${C}"/>`;
    b += `<rect x="${x + 110}" y="${top}" width="14" height="${H - top}" fill="${C}"/>`;
    b += `<rect x="${x}" y="${top}" width="124" height="10" fill="${L}"/>`;
    b += `<rect x="${x}" y="${top + 86}" width="124" height="9" fill="${L}"/>`;
    b += `<path d="M${x + 14} ${top + 10} L${x + 110} ${top + 86} M${x + 110} ${top + 10} L${x + 14} ${top + 86}" stroke="${C}" stroke-width="2"/>`;
  }
  // longitudinal pipes, two tiers
  const pipes = [[top - 15, 15], [top - 40, 22], [top - 62, 11], [top + 70, 16], [top + 50, 12]];
  for (const [y, d] of pipes) {
    b += `<rect x="-10" y="${y}" width="1480" height="${d}" fill="url(#pipe)"/>`;
    b += `<rect x="-10" y="${y}" width="1480" height="${d}" fill="none" stroke="${L}" stroke-width="1"/>`;
    for (let x = 60; x < 1460; x += 300) b += `<rect x="${x}" y="${y - 3}" width="7" height="${d + 6}" fill="${L}" fill-opacity="0.75"/>`;
  }
  // expansion loop rising up mid-left
  b += `<path d="M640 ${top - 40} L640 ${top - 150} L760 ${top - 150} L760 ${top - 40}" fill="none" stroke="${C}" stroke-width="20" stroke-linejoin="round"/>`;
  b += `<path d="M640 ${top - 40} L640 ${top - 150} L760 ${top - 150} L760 ${top - 40}" fill="none" stroke="#b9ad98" stroke-width="12" stroke-linejoin="round"/>`;
  // rack descends into the sphere field
  b += `<path d="M1460 ${top - 29} Q1500 ${top - 29} 1500 ${top + 10} L1500 ${H}" fill="none" stroke="${C}" stroke-width="22"/>`;
  b += `<path d="M1460 ${top - 29} Q1500 ${top - 29} 1500 ${top + 10} L1500 ${H}" fill="none" stroke="#b9ad98" stroke-width="13"/>`;
  // ground shadow under the rack
  b += `<rect x="0" y="${H - 26}" width="${W}" height="26" fill="${L}" fill-opacity="0.35"/>`;
  return svg(b, defs);
}

/* ---------- z-near: steel frame along the top-left and a valve wheel bottom-right ---------- */
function near() {
  const D = "#15263d";
  const D2 = "#22344d";
  const HL = "#f7f2e8";
  let b = "";
  const defs = hatch("n1", HL, 0.08, 4, 35);

  // vertical column on the left edge (wide flange)
  b += `<rect x="-30" y="-20" width="250" height="${H + 40}" fill="${D}"/>`;
  b += `<rect x="-30" y="-20" width="250" height="${H + 40}" fill="url(#n1)"/>`;
  b += `<rect x="214" y="-20" width="34" height="${H + 40}" fill="${D2}"/>`;
  b += `<line x1="222" x2="222" y1="-20" y2="${H + 20}" stroke="${HL}" stroke-opacity="0.22" stroke-width="1.2"/>`;
  for (let y = 40; y < H; y += 120) {
    b += `<circle cx="234" cy="${y}" r="5" fill="${D}" stroke="${HL}" stroke-opacity="0.2"/>`;
    b += `<circle cx="234" cy="${y + 24}" r="5" fill="${D}" stroke="${HL}" stroke-opacity="0.2"/>`;
  }
  // handwheel valve, bottom-right corner, bleeding off the edge
  const cx = 1640, cy = 990, R = 250;
  b += `<rect x="${cx - 26}" y="${cy}" width="52" height="${H - cy + 40}" fill="${D2}"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${D}" stroke-width="44"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${R + 18}" fill="none" stroke="${HL}" stroke-opacity="0.16" stroke-width="1.2"/>`;
  for (let a = 0; a < 360; a += 72) {
    const rad = ((a - 18) * Math.PI) / 180;
    b += `<line x1="${cx}" y1="${cy}" x2="${f(cx + R * Math.cos(rad))}" y2="${f(cy + R * Math.sin(rad))}" stroke="${D}" stroke-width="30" stroke-linecap="round"/>`;
  }
  b += `<circle cx="${cx}" cy="${cy}" r="58" fill="${D}"/><circle cx="${cx}" cy="${cy}" r="22" fill="${D2}" stroke="${HL}" stroke-opacity="0.22"/>`;
  // lockout tag hanging from the wheel: the permit, in signal blue
  const tx = cx - R * Math.cos(0.9) - 4, ty = cy - R * Math.sin(0.9);
  b += `<path d="M${f(tx)} ${f(ty)} L${f(tx - 30)} ${f(ty + 70)}" stroke="${D}" stroke-width="3"/>`;
  b += `<g transform="translate(${f(tx - 30)} ${f(ty + 70)}) rotate(14)"><rect x="-34" y="0" width="68" height="104" rx="4" fill="${SIGNAL}"/><circle cx="0" cy="13" r="6" fill="${PAPER}"/>` +
    `<rect x="-22" y="34" width="44" height="4" fill="${PAPER}" fill-opacity="0.85"/><rect x="-22" y="48" width="32" height="3" fill="${PAPER}" fill-opacity="0.6"/><rect x="-22" y="60" width="38" height="3" fill="${PAPER}" fill-opacity="0.6"/><rect x="-22" y="80" width="44" height="12" fill="none" stroke="${PAPER}" stroke-opacity="0.7"/></g>`;

  // handrail along the bottom-left
  b += `<path d="M0 930 L760 990" stroke="${D}" stroke-width="14" stroke-linecap="round"/>`;
  b += `<path d="M0 990 L760 1036" stroke="${D}" stroke-width="8"/>`;
  for (const x of [300, 520, 760]) b += `<rect x="${x - 7}" y="${f(930 + (x / 760) * 60)}" width="14" height="140" fill="${D}"/>`;
  b += `<rect x="-20" y="${H - 22}" width="820" height="40" fill="${D}"/>`;
  return svg(b, defs);
}

writeFileSync(join(OUT, "scene.svg"), scene());
writeFileSync(join(OUT, "mid.svg"), mid());
writeFileSync(join(OUT, "near.svg"), near());
console.log("wrote scene.svg, mid.svg, near.svg to", OUT);
