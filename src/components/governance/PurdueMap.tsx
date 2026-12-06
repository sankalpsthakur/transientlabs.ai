'use client';

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { m, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { purdueLevels, type AccessTone, type PurdueLevel } from "./content";

/*
 * The Purdue reference model as an isometric stack of seven planes on a dark
 * stage (viewBox 1200 x 1270). The harness is the one glowing plane at L3.5,
 * the industrial DMZ. Beams show the only agent paths: down to the broker,
 * through it by permit to L3, as proposals to L2, and nothing below.
 * Geometry follows the layered-platform-visual skill (H/W = 0.555).
 */

const VB_W = 1330;
const VB_H = 1270;
const CX = 820;
const W = 290;
const H = 161;
const T = 12;
const S = 142;
const TOP = 196;
const cyOf = (i: number) => TOP + i * S;

type Pt = [number, number];
const fmt = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const up = (p: Pt, h: number): Pt => [p[0], p[1] - h];
const poly = (pts: Pt[]) => `M${pts.map(fmt).join(" L")} Z`;

function rhombus(cx: number, cy: number, w = W, h = H, k = 0.07): string {
    const c: Pt[] = [[cx, cy - h], [cx + w, cy], [cx, cy + h], [cx - w, cy]];
    let d = "";
    c.forEach((corner, i) => {
        const a = lerp(corner, c[(i + 3) % 4], k);
        const b = lerp(corner, c[(i + 1) % 4], k);
        d += `${i === 0 ? "M" : "L"}${fmt(a)} Q${fmt(corner)} ${fmt(b)} `;
    });
    return `${d}Z`;
}

function frontRim(cy: number, k = 0.07): string {
    const L: Pt = [CX - W, cy];
    const B: Pt = [CX, cy + H];
    const R: Pt = [CX + W, cy];
    return `M${fmt(lerp(L, [CX, cy - H], k))} Q${fmt(L)} ${fmt(lerp(L, B, k))} L${fmt(lerp(B, L, k))} Q${fmt(B)} ${fmt(lerp(B, R, k))} L${fmt(lerp(R, B, k))} Q${fmt(R)} ${fmt(lerp(R, [CX, cy - H], k))}`;
}

/** Point on a plane. u: left corner -> back corner, v: left corner -> front corner. */
function P(cy: number, u: number, v: number): Pt {
    return [CX - W + W * (u + v), cy + H * (v - u)];
}

const C = {
    stage: "#0b1524",
    paper: "#f7f2e8",
    muted: "#93a19d",
    signal: "#1f3f93",
    signalHi: "#8fa8ec",
    signalBright: "#4d74ea",
    line: "rgba(247,242,232,0.16)",
    lineHi: "rgba(247,242,232,0.4)",
};

const planeTone: Record<string, { top: [string, string]; edge: [string, string]; rim: string }> = {
    l5: { top: ["#2a4269", "#152640"], edge: ["#0f1d33", "#081221"], rim: "rgba(247,242,232,0.5)" },
    l4: { top: ["#27406a", "#142540"], edge: ["#0f1d33", "#081221"], rim: "rgba(247,242,232,0.5)" },
    l35: { top: ["#4d74ea", "#1f3f93"], edge: ["#1a3684", "#0f2160"], rim: "rgba(225,234,255,0.95)" },
    l3: { top: ["#22395e", "#11213a"], edge: ["#0c182b", "#060d18"], rim: "rgba(247,242,232,0.42)" },
    l2: { top: ["#1e3354", "#0f1d33"], edge: ["#0b1728", "#060d18"], rim: "rgba(247,242,232,0.36)" },
    l1: { top: ["#192b47", "#0c1729"], edge: ["#0a1424", "#050b15"], rim: "rgba(247,242,232,0.26)" },
    l0: { top: ["#16273f", "#0b1525"], edge: ["#0a1424", "#050b15"], rim: "rgba(247,242,232,0.22)" },
};

const toneStyle: Record<AccessTone, { fg: string; bg: string; border: string }> = {
    delegated: { fg: C.paper, bg: "rgba(247,242,232,0.04)", border: "rgba(247,242,232,0.35)" },
    scoped: { fg: C.paper, bg: "rgba(247,242,232,0.04)", border: "rgba(247,242,232,0.35)" },
    harness: { fg: "#0b1524", bg: C.signalHi, border: C.signalHi },
    permit: { fg: C.signalHi, bg: "rgba(143,168,236,0.1)", border: C.signalHi },
    propose: { fg: C.signalHi, bg: "transparent", border: "rgba(143,168,236,0.55)" },
    none: { fg: C.muted, bg: "transparent", border: "rgba(147,161,157,0.4)" },
};

function Box({ cy, u0, v0, u1, v1, h, top, left, right }: { cy: number; u0: number; v0: number; u1: number; v1: number; h: number; top: string; left: string; right: string }) {
    const a = P(cy, u0, v0);
    const b = P(cy, u0, v1);
    const c = P(cy, u1, v1);
    const d = P(cy, u1, v0);
    return (
        <g stroke={C.line} strokeWidth={0.8} strokeLinejoin="round">
            <path d={poly([a, b, up(b, h), up(a, h)])} fill={left} />
            <path d={poly([b, c, up(c, h), up(b, h)])} fill={right} />
            <path d={poly([up(a, h), up(b, h), up(c, h), up(d, h)])} fill={top} />
        </g>
    );
}

function Cylinder({ at: [x, y], r, h, body = "#22385a", lid = "#3a5888" }: { at: Pt; r: number; h: number; body?: string; lid?: string }) {
    const ry = r * 0.555;
    return (
        <g stroke={C.lineHi} strokeWidth={0.8}>
            <path d={`M${x - r} ${y} L${x - r} ${y - h} A${r} ${ry} 0 0 0 ${x + r} ${y - h} L${x + r} ${y} A${r} ${ry} 0 0 1 ${x - r} ${y}Z`} fill={body} />
            <ellipse cx={x} cy={y - h} rx={r} ry={ry} fill={lid} />
        </g>
    );
}

function Panel({ a, b, h, fill, children }: { a: Pt; b: Pt; h: number; fill: string; children?: (at: (s: number, t: number) => Pt) => ReactNode }) {
    const at = (s: number, t: number): Pt => up(lerp(a, b, s), h * t);
    return (
        <g>
            <path d={poly([a, b, up(b, h), up(a, h)])} fill={fill} stroke={C.lineHi} strokeWidth={0.9} strokeLinejoin="round" />
            {children?.(at)}
        </g>
    );
}

/** Abstract scene per level, kept in the visible front strips (u < 0.42 or v > 0.58). */
function Scene({ id, cy }: { id: string; cy: number }) {
    switch (id) {
        case "l5":
            return (
                <g>
                    {[0.12, 0.3, 0.48].map((v, i) => (
                        <Box key={i} cy={cy} u0={0.12} v0={v} u1={0.26} v1={v + 0.12} h={18 + i * 6} top="#3b5a8c" left="#1c3150" right="#25406a" />
                    ))}
                    <Cylinder at={P(cy, 0.4, 0.86)} r={20} h={26} />
                    <Cylinder at={P(cy, 0.6, 0.86)} r={14} h={18} />
                </g>
            );
        case "l4":
            return (
                <g>
                    {[0.1, 0.26, 0.42].map((v, i) => (
                        <Box key={i} cy={cy} u0={0.1} v0={v} u1={0.22} v1={v + 0.12} h={34} top="#3a5888" left="#1a2e4d" right="#233c63" />
                    ))}
                    {[0.3, 0.45, 0.6].map((u, i) => (
                        <path key={i} d={poly([P(cy, u, 0.78), P(cy, u, 0.92), P(cy, u + 0.1, 0.92), P(cy, u + 0.1, 0.78)])} fill="rgba(247,242,232,0.08)" stroke={C.line} />
                    ))}
                </g>
            );
        case "l35": {
            const core = P(cy, 0.3, 0.7);
            return (
                <g>
                    <ellipse cx={core[0]} cy={core[1]} rx={88} ry={49} fill="none" stroke="rgba(225,234,255,0.6)" strokeWidth={1} className="g-flow-dash" />
                    <ellipse cx={core[0]} cy={core[1]} rx={56} ry={31} fill="rgba(11,21,36,0.25)" stroke="rgba(225,234,255,0.4)" strokeWidth={0.8} />
                    <Box cy={cy} u0={0.25} v0={0.65} u1={0.35} v1={0.75} h={30} top="#cfdcff" left="#3f63c9" right="#5b82ee" />
                    {/* gate posts on the right strip */}
                    <Box cy={cy} u0={0.56} v0={0.82} u1={0.6} v1={0.86} h={36} top="#e1e9ff" left="#2c4fb3" right="#4d74ea" />
                    <Box cy={cy} u0={0.72} v0={0.82} u1={0.76} v1={0.86} h={36} top="#e1e9ff" left="#2c4fb3" right="#4d74ea" />
                    {/* ledger stack */}
                    {[0, 1, 2, 3].map((i) => (
                        <path key={i} d={poly([P(cy, 0.08, 0.2), P(cy, 0.08, 0.34), P(cy, 0.18, 0.34), P(cy, 0.18, 0.2)].map((p) => up(p, i * 6)))} fill={i === 3 ? "#e1e9ff" : "#9fb5f2"} stroke="rgba(15,33,96,0.6)" strokeWidth={0.8} />
                    ))}
                </g>
            );
        }
        case "l3":
            return (
                <g>
                    <Cylinder at={P(cy, 0.14, 0.2)} r={22} h={34} body="#1d3354" lid="#3a5888" />
                    <Cylinder at={P(cy, 0.14, 0.38)} r={22} h={26} body="#1d3354" lid="#3a5888" />
                    <Box cy={cy} u0={0.1} v0={0.5} u1={0.24} v1={0.66} h={22} top="#3a5888" left="#18304f" right="#22406a" />
                    {[0.35, 0.5, 0.65].map((u, i) => (
                        <path key={i} d={poly([P(cy, u, 0.8), P(cy, u, 0.93), P(cy, u + 0.1, 0.93), P(cy, u + 0.1, 0.8)])} fill="rgba(143,168,236,0.12)" stroke="rgba(143,168,236,0.35)" />
                    ))}
                </g>
            );
        case "l2":
            return (
                <g>
                    {[0.12, 0.34].map((v, i) => (
                        <Panel key={i} a={P(cy, 0.16, v)} b={P(cy, 0.16, v + 0.18)} h={40} fill="#132540">
                            {(at) => (
                                <g>
                                    <path d={`M${fmt(at(0.1, 0.25))} L${fmt(at(0.3, 0.55))} L${fmt(at(0.5, 0.4))} L${fmt(at(0.7, 0.7))} L${fmt(at(0.9, 0.6))}`} fill="none" stroke={C.signalHi} strokeWidth={1.2} />
                                    <path d={`M${fmt(at(0.1, 0.85))} L${fmt(at(0.5, 0.85))}`} stroke={C.lineHi} strokeWidth={1} />
                                </g>
                            )}
                        </Panel>
                    ))}
                    <Box cy={cy} u0={0.4} v0={0.82} u1={0.5} v1={0.92} h={12} top="#2e4a78" left="#142742" right="#1c3354" />
                </g>
            );
        case "l1":
            return (
                <g>
                    {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
                        <Box key={v} cy={cy} u0={0.12} v0={v} u1={0.22} v1={v + 0.07} h={22} top="#2a4064" left="#111f36" right="#182b48" />
                    ))}
                    {[0.3, 0.45, 0.6, 0.75].map((u) => (
                        <Box key={u} cy={cy} u0={u} v0={0.84} u1={u + 0.06} v1={0.9} h={10} top="#253a5c" left="#0f1c31" right="#162843" />
                    ))}
                </g>
            );
        case "l0":
            return (
                <g>
                    <Cylinder at={P(cy, 0.18, 0.3)} r={30} h={40} body="#16294a" lid="#2c4670" />
                    <path d={`M${fmt(P(cy, 0.18, 0.42))} L${fmt(P(cy, 0.18, 0.7))} L${fmt(P(cy, 0.4, 0.7))} L${fmt(P(cy, 0.4, 0.9))} L${fmt(P(cy, 0.8, 0.9))}`} fill="none" stroke="rgba(247,242,232,0.3)" strokeWidth={3} strokeLinejoin="round" />
                    <circle cx={P(cy, 0.4, 0.8)[0]} cy={P(cy, 0.4, 0.8)[1]} r={6} fill="#0b1525" stroke={C.lineHi} />
                    <circle cx={P(cy, 0.6, 0.9)[0]} cy={P(cy, 0.6, 0.9)[1]} r={6} fill="#0b1525" stroke={C.lineHi} />
                </g>
            );
        default:
            return null;
    }
}

function Plane({ level, i }: { level: PurdueLevel; i: number }) {
    const cy = cyOf(i);
    const tone = planeTone[level.id];
    const isHarness = level.id === "l35";
    return (
        <g>
            {isHarness ? <path d={rhombus(CX, cy + 8, W + 30, H + 18)} fill={C.signalBright} opacity={0.35} filter="url(#pm-glow)" /> : null}
            {Array.from({ length: 5 }, (_, s) => (
                <path key={s} d={rhombus(CX, cy + T - (s * T) / 4)} fill={`url(#pm-edge-${level.id})`} />
            ))}
            <path d={rhombus(CX, cy)} fill={`url(#pm-top-${level.id})`} />
            <path d={rhombus(CX, cy)} fill="url(#pm-grid)" opacity={isHarness ? 0.25 : 0.55} />
            {level.tone === "none" ? <path d={rhombus(CX, cy)} fill="url(#pm-hatch)" opacity={0.6} /> : null}
            <path d={frontRim(cy)} fill="none" stroke={tone.rim} strokeWidth={isHarness ? 1.6 : 1} />
            <Scene id={level.id} cy={cy} />
        </g>
    );
}

function Beam({ from, to, kind }: { from: Pt; to: Pt; kind: "agent" | "permit" | "propose" | "mirror" }) {
    const stroke = kind === "mirror" ? "rgba(247,242,232,0.5)" : kind === "propose" ? "rgba(143,168,236,0.7)" : "#a9bdf5";
    return (
        <g>
            {kind === "agent" || kind === "permit" ? <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={C.signalBright} strokeWidth={10} opacity={0.18} filter="url(#pm-soft)" /> : null}
            <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={stroke} strokeWidth={kind === "agent" ? 1.8 : 1.3} className="g-flow-dash" markerEnd={kind === "mirror" ? "url(#pm-arrow-muted)" : "url(#pm-arrow)"} />
            <circle cx={from[0]} cy={from[1]} r={3.5} fill={stroke} />
        </g>
    );
}

function Label({ level, i, dimmed, onEnter }: { level: PurdueLevel; i: number; dimmed: boolean; onEnter: () => void }) {
    const cy = cyOf(i);
    const t = toneStyle[level.tone];
    const isHarness = level.id === "l35";
    const badgeW = Math.max(92, level.access.length * 8.6 + 26);
    return (
        <g className="hidden sm:inline" opacity={dimmed ? 0.35 : 1} style={{ transition: "opacity .5s" }} onMouseEnter={onEnter}>
            <rect x={20} y={cy - 64} width={480} height={118} fill="transparent" />
            <text x={40} y={cy - 32} fontFamily="var(--g-mono)" fontSize={14} letterSpacing={1} fill={isHarness ? C.signalHi : C.muted}>
                {level.level}
            </text>
            <text x={98} y={cy - 30} fontFamily="var(--g-display)" fontSize={isHarness ? 27 : 24} fontWeight={isHarness ? 300 : 200} fill={isHarness ? "#e1e9ff" : C.paper}>
                {level.name}
            </text>
            <text x={98} y={cy - 6} fontFamily="var(--g-body)" fontSize={13.5} fill="rgba(247,242,232,0.62)">
                {level.systems.length > 52 ? `${level.systems.slice(0, 50)}…` : level.systems}
            </text>
            <rect x={98} y={cy + 10} width={badgeW} height={26} fill={t.bg} stroke={t.border} strokeWidth={0.8} />
            <text x={98 + 13} y={cy + 27.5} fontFamily="var(--g-mono)" fontSize={11} letterSpacing={0.9} fill={t.fg}>
                {level.access.toUpperCase()}
            </text>
            <line x1={460} y1={cy} x2={CX - W - 6} y2={cy} stroke={isHarness ? C.signalHi : "rgba(247,242,232,0.22)"} strokeWidth={0.8} strokeDasharray={isHarness ? undefined : "2 4"} />
            <circle cx={CX - W - 6} cy={cy} r={2.5} fill={isHarness ? C.signalHi : "rgba(247,242,232,0.5)"} />
        </g>
    );
}

export function PurdueMap() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-120px" });
    const reduce = useReducedMotion();
    const [active, setActive] = useState<string | null>(null);
    const expanded = reduce || inView;

    const beamX = (cy: number) => P(cy, 0.3, 0.7);
    const i35 = purdueLevels.findIndex((l) => l.id === "l35");

    return (
        <section id="purdue" className="relative overflow-hidden" style={{ background: C.stage, color: C.paper }}>
            <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 35% at 66% 42%, rgba(77,116,234,0.22), transparent 70%)" }} />
            <div className="g-wrap relative py-20 sm:py-28">
                <div className="g-sec-head">
                    <p className="g-mono !text-[rgba(247,242,232,0.6)]">The Purdue map</p>
                    <div>
                        <h2 className="g-display g-h2 max-w-[22ch] !text-[var(--g-on-ink)]">
                            Permissions written per level. Enforced at the DMZ.
                        </h2>
                        <p className="g-lede mt-6 max-w-[58ch] !text-[rgba(247,242,232,0.74)]">
                            The harness lives in the industrial DMZ, the one place IT and OT already agree to meet. Agents never traverse it
                            directly. They ask the broker, and the broker applies that level&apos;s rule: delegated above, permitted at
                            operations, proposals only at supervisory control, and no path at all to controllers or the process.
                        </p>
                    </div>
                </div>

                <div ref={ref} className="overflow-hidden" onMouseLeave={() => setActive(null)}>
                    <svg
                        viewBox={`0 0 ${VB_W} ${VB_H}`}
                        className="ml-[-78%] block h-auto w-[208%] sm:ml-0 sm:w-full"
                        role="img"
                        aria-labelledby="purdue-title"
                    >
                        <title id="purdue-title">
                            Seven Purdue levels stacked from enterprise (L5) to physical process (L0). The Transient harness is the highlighted
                            industrial DMZ at L3.5. Agent requests flow down to the broker, pass by permit to site operations, as proposals to
                            supervisory control, and have no path to basic control or the process.
                        </title>
                        <defs>
                            <filter id="pm-glow" x="-30%" y="-30%" width="160%" height="160%">
                                <feGaussianBlur stdDeviation="28" />
                            </filter>
                            <filter id="pm-soft" x="-50%" y="-10%" width="200%" height="120%">
                                <feGaussianBlur stdDeviation="4" />
                            </filter>
                            <pattern id="pm-grid" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="matrix(1 0.555 -1 0.555 0 0)">
                                <path d="M22 0H0V22" fill="none" stroke="rgba(247,242,232,0.07)" strokeWidth="1" />
                            </pattern>
                            <pattern id="pm-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
                                <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(247,242,232,0.06)" strokeWidth="3" />
                            </pattern>
                            <marker id="pm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                                <path d="M0 0L10 5L0 10z" fill="#a9bdf5" />
                            </marker>
                            <marker id="pm-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                                <path d="M0 0L10 5L0 10z" fill="rgba(247,242,232,0.6)" />
                            </marker>
                            {purdueLevels.map((l) => (
                                <g key={l.id}>
                                    <linearGradient id={`pm-top-${l.id}`} x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0" stopColor={planeTone[l.id].top[0]} />
                                        <stop offset="1" stopColor={planeTone[l.id].top[1]} />
                                    </linearGradient>
                                    <linearGradient id={`pm-edge-${l.id}`} x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0" stopColor={planeTone[l.id].edge[0]} />
                                        <stop offset="1" stopColor={planeTone[l.id].edge[1]} />
                                    </linearGradient>
                                </g>
                            ))}
                        </defs>

                        {/* floor shadow */}
                        <ellipse cx={CX} cy={cyOf(6) + H + 30} rx={W + 40} ry={50} fill="#000" opacity={0.35} filter="url(#pm-soft)" />

                        {/* planes, bottom to top so upper planes overlap lower ones */}
                        {[...purdueLevels].map((level, i) => ({ level, i })).reverse().map(({ level, i }) => (
                            <m.g
                                key={level.id}
                                initial={false}
                                animate={{ y: expanded ? 0 : (i35 - i) * 46, opacity: active && active !== level.id ? 0.4 : 1 }}
                                transition={{ y: { duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.4 } }}
                                onMouseEnter={() => setActive(level.id)}
                            >
                                <Plane level={level} i={i} />
                            </m.g>
                        ))}

                        {/* agent paths */}
                        <m.g initial={false} animate={{ opacity: expanded ? 1 : 0 }} transition={{ duration: 0.6, delay: reduce ? 0 : 0.9 }}>
                            <Beam from={up(beamX(cyOf(0)), 0)} to={up(beamX(cyOf(1)), 6)} kind="agent" />
                            <Beam from={beamX(cyOf(1))} to={up(beamX(cyOf(2)), 36)} kind="agent" />
                            <Beam from={beamX(cyOf(2))} to={up(beamX(cyOf(3)), 6)} kind="permit" />
                            <Beam from={[beamX(cyOf(3))[0] + 70, beamX(cyOf(3))[1] + 40]} to={[beamX(cyOf(4))[0] + 70, beamX(cyOf(4))[1] + 30]} kind="propose" />
                            <Beam from={[beamX(cyOf(4))[0] - 90, beamX(cyOf(4))[1] + 30]} to={[beamX(cyOf(3))[0] - 90, beamX(cyOf(3))[1] + 44]} kind="mirror" />
                            {/* no path below L2 */}
                            {[5, 6].map((i) => {
                                const [x, y] = beamX(cyOf(i));
                                return (
                                    <g key={i} transform={`translate(${x + 10} ${y - 30})`}>
                                        <circle r={12} fill={C.stage} stroke="rgba(247,242,232,0.45)" strokeWidth={1} />
                                        <path d="M-5 -5L5 5M5 -5L-5 5" stroke="rgba(247,242,232,0.7)" strokeWidth={1.3} />
                                    </g>
                                );
                            })}
                            {/* beam captions beside each plane's right corner */}
                            <BeamCaption y={cyOf(1)} kicker="Agents request" text="via the broker only" />
                            <BeamCaption y={cyOf(3)} kicker="Writes by permit" text="named approver, rollback" accent />
                            <BeamCaption y={cyOf(4)} kicker="Proposals only" text="operator executes at HMI" />
                            <BeamCaption y={cyOf(5)} kicker="No agent path" text="controllers, process, SIS" />
                        </m.g>

                        {/* labels last so planes never cover them */}
                        {purdueLevels.map((level, i) => (
                            <Label key={level.id} level={level} i={i} dimmed={!!active && active !== level.id} onEnter={() => setActive(level.id)} />
                        ))}
                    </svg>
                </div>

                {/* the rule table: the accessible version of the map, and the mobile view */}
                <div className="mt-10" style={{ borderTop: "1px solid rgba(247,242,232,0.14)" }}>
                    {purdueLevels.map((level) => {
                        const t = toneStyle[level.tone];
                        const isActive = active === level.id;
                        return (
                            <div
                                key={level.id}
                                onMouseEnter={() => setActive(level.id)}
                                onMouseLeave={() => setActive(null)}
                                className="grid gap-2 py-5 transition-colors duration-500 sm:grid-cols-[4.5rem_minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.6fr)] sm:items-baseline sm:gap-6 sm:px-3"
                                style={{ borderBottom: "1px solid rgba(247,242,232,0.14)", background: isActive ? "rgba(247,242,232,0.04)" : "transparent" }}
                            >
                                <span className="font-[family-name:var(--g-mono)] text-[13px] tracking-[0.06em]" style={{ color: level.id === "l35" ? C.signalHi : C.muted }}>
                                    {level.level}
                                </span>
                                <span>
                                    <span className="g-display block text-[1.25rem] leading-tight !text-[var(--g-on-ink)]">{level.name}</span>
                                    <span className="mt-1 block text-[13px]" style={{ color: "rgba(247,242,232,0.55)" }}>
                                        {level.systems}
                                    </span>
                                </span>
                                <span>
                                    <span className="inline-block px-2.5 py-1 font-[family-name:var(--g-mono)] text-[10.5px] uppercase tracking-[0.08em]" style={{ color: t.fg, background: t.bg, border: `0.8px solid ${t.border}` }}>
                                        {level.access}
                                    </span>
                                </span>
                                <span className="text-[14.5px] leading-relaxed" style={{ color: "rgba(247,242,232,0.78)" }}>
                                    {level.rule}
                                </span>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <p className="g-mono max-w-[60ch] !normal-case !tracking-[0.02em] !text-[13px] !text-[rgba(247,242,232,0.6)]">
                        Safety instrumented systems sit outside the harness entirely. No agent path exists to them, by design.
                    </p>
                    <Link href="/the-deep-end/industrial-networks-ot-security" className="g-link shrink-0 !text-[var(--g-on-ink)] !border-[rgba(247,242,232,0.3)] hover:!text-[#8fa8ec]">
                        Listen: Industrial networks &amp; OT security <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

function BeamCaption({ y, kicker, text, accent = false }: { y: number; kicker: string; text: string; accent?: boolean }) {
    const x = CX + W + 26;
    return (
        <g className="hidden sm:inline">
            <line x1={CX + W + 6} y1={y} x2={x - 6} y2={y} stroke={accent ? C.signalHi : "rgba(247,242,232,0.35)"} strokeWidth={0.8} />
            <text x={x} y={y - 4} fontFamily="var(--g-mono)" fontSize={11} letterSpacing={1} fill={accent ? C.signalHi : C.muted}>
                {kicker.toUpperCase()}
            </text>
            <text x={x} y={y + 17} fontFamily="var(--g-display)" fontStyle="italic" fontSize={16} fontWeight={300} fill={C.paper}>
                {text}
            </text>
        </g>
    );
}
