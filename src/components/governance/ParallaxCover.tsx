'use client';

import { useEffect, useRef } from "react";
import plates from "./hero-plates.json";

/**
 * Full-bleed 2.5D parallax cover that opens the homepage.
 *
 * Three image planes share one 16:9 overscanned frame (z-scene, z-mid,
 * z-near) with the brand title sandwiched between z-scene and z-mid, so the
 * plant's spheres overlap the bottom of the letters. Scrolling pushes the
 * camera forward through the steel frame, then the cover hands off to the
 * hero on paper as the stage scrolls away.
 *
 * Layers come from hero-plates.json: hand-drawn SVGs by default, or the
 * Nano Banana plates written by scripts/hero-parallax/generate.sh.
 */

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function ParallaxCover() {
    const trackRef = useRef<HTMLElement>(null);
    const sceneRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);
    const midRef = useRef<HTMLDivElement>(null);
    const nearRef = useRef<HTMLDivElement>(null);
    const veilRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        const finePointer = window.matchMedia("(pointer: fine)");
        const mobile = window.matchMedia("(max-width: 767px)");

        let frame = 0;
        let mx = 0, my = 0; // smoothed pointer, -1..1
        let tx = 0, ty = 0; // pointer target

        const render = () => {
            frame = 0;
            const rect = track.getBoundingClientRect();
            const span = Math.max(1, rect.height - window.innerHeight);
            const still = reduce.matches;
            const p = still ? 0 : clamp(-rect.top / span);

            mx += (tx - mx) * 0.12;
            my += (ty - my) * 0.12;
            const settling = Math.abs(tx - mx) + Math.abs(ty - my) > 0.002;

            // On portrait phones the frame pans right so the spheres and valve stay in view.
            const pan = mobile.matches ? -16 : 0;
            const push = ease(p);

            if (sceneRef.current) {
                sceneRef.current.style.transform =
                    `translate3d(calc(-50% + ${pan}% + ${mx * 6}px), calc(-50% + ${-p * 3 + my * 4}%), 0) scale(${1 + push * 0.06})`;
            }
            if (titleRef.current) {
                const out = ramp(p, 0.12, 0.5);
                titleRef.current.style.transform = `translate3d(${-mx * 10}px, ${-out * 22 - my * 6}vh, 0)`;
                titleRef.current.style.opacity = String(1 - out);
            }
            if (midRef.current) {
                midRef.current.style.transform =
                    `translate3d(calc(-50% + ${pan}% + ${-mx * 14}px), calc(-50% + ${p * 6 - my * 6}%), 0) scale(${1 + push * 0.22})`;
            }
            if (nearRef.current) {
                const s = 1 + p * p * 0.6 + p * 0.8;
                const blur = ramp(p, 0.2, 0.8) * 6;
                nearRef.current.style.transform =
                    `translate3d(calc(-50% + ${pan}% + ${-mx * 26}px), calc(-50% + ${-my * 10}px), 0) scale(${s})`;
                nearRef.current.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
                nearRef.current.style.visibility = p > 0.97 ? "hidden" : "visible";
            }
            if (veilRef.current) veilRef.current.style.opacity = String(ease(ramp(p, 0.55, 1)));

            if (settling) frame = requestAnimationFrame(render);
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(render);
        };
        const onPointer = (e: PointerEvent) => {
            if (!finePointer.matches || reduce.matches) return;
            tx = (e.clientX / window.innerWidth) * 2 - 1;
            ty = (e.clientY / window.innerHeight) * 2 - 1;
            schedule();
        };

        render();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("pointermove", onPointer, { passive: true });
        reduce.addEventListener("change", schedule);
        mobile.addEventListener("change", schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("pointermove", onPointer);
            reduce.removeEventListener("change", schedule);
            mobile.removeEventListener("change", schedule);
        };
    }, []);

    return (
        <section ref={trackRef} id="cover" className="g-cover" aria-label="Transient Labs">
            <div className="g-cover-stage">
                <div ref={sceneRef} className="g-cover-plane" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={plates.scene} alt="" fetchPriority="high" />
                </div>

                <div ref={titleRef} className="g-cover-title">
                    <p className="g-display g-cover-word">Transient Labs</p>
                    <p className="g-cover-sub">Identity, ledger and permits for AI agents on the plant floor.</p>
                </div>

                <div ref={midRef} className="g-cover-plane" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={plates.mid} alt="" />
                </div>
                <div ref={nearRef} className="g-cover-plane g-cover-near" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={plates.near} alt="" />
                </div>
                <div ref={veilRef} className="g-cover-veil" aria-hidden />
            </div>
        </section>
    );
}
