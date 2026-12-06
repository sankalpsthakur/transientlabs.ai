'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Headphones } from "lucide-react";
import { useContactModal } from "@/lib/contact-modal-context";
import { trackEvent } from "@/lib/analytics";
import { collaborators } from "./content";

/* An illustrative permit, not a record from a real site. */
const ticketRows = [
    { key: "Agent", value: "agent://site-a/energy-planner", note: "own key · token expires 15 min" },
    { key: "On behalf of", value: "Reliability engineer, shift B", note: "sponsor bound to token" },
    { key: "Request", value: "Raise chilled-water setpoint 7.0 → 7.5 °C on CH-2", note: "off-peak load shift" },
    { key: "Path", value: "L4 → L3.5 broker → L2 SCADA", note: "crosses IT/OT boundary" },
    { key: "Policy", value: "L2 write: propose only, operator executes", note: "rule ot-l2-propose" },
];

const stages = ["Requested", "Authenticated", "Policy checked", "Awaiting approval", "Approved", "Recorded"] as const;

function PermitCard() {
    const reduce = useReducedMotion();
    const [stage, setStage] = useState(stages.length - 1);

    useEffect(() => {
        if (reduce) return;
        const id = window.setInterval(() => setStage((s) => (s + 1) % (stages.length + 2)), 1100);
        return () => window.clearInterval(id);
    }, [reduce]);

    const current = Math.min(stage, stages.length - 1);
    const visibleRows = current >= 2 ? ticketRows.length : 3;
    const approved = current >= 4;
    const recorded = current >= 5;

    return (
        <figure className="relative m-0" aria-label="Illustrative agent permit">
            <div
                className="relative"
                style={{ background: "var(--g-surface)", border: "0.5px solid var(--g-hair-strong)", boxShadow: "0 1px 0 var(--g-hair)" }}
            >
                <div className="flex items-center justify-between gap-4 px-5 py-4" style={{ borderBottom: "1px solid var(--g-hair)" }}>
                    <div className="min-w-0">
                        <p className="g-mono !text-[11px]">Agent permit · PTW-0412</p>
                        <p className="g-display mt-1 text-[1.35rem] leading-tight">Setpoint change, chiller CH-2</p>
                    </div>
                    <span
                        className="g-mono shrink-0 px-2.5 py-1 !text-[10px] transition-colors duration-500"
                        style={{
                            border: `0.5px solid ${approved ? "var(--g-signal)" : "var(--g-hair-strong)"}`,
                            color: approved ? "var(--g-signal)" : "var(--g-meta)",
                            background: approved ? "rgba(31,63,147,0.06)" : "transparent",
                        }}
                        aria-live="polite"
                    >
                        {stages[current]}
                    </span>
                </div>

                <dl className="m-0">
                    {ticketRows.map((row, i) => (
                        <div
                            key={row.key}
                            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 px-5 py-3 transition-opacity duration-500 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
                            style={{ borderBottom: "1px solid var(--g-hair)", opacity: i < visibleRows ? 1 : 0.18 }}
                        >
                            <dt className="g-mono !text-[10.5px] pt-0.5">{row.key}</dt>
                            <dd className="m-0 min-w-0">
                                <span className="block text-[14px] leading-snug" style={{ color: "var(--g-ink)", fontWeight: 420 }}>{row.value}</span>
                                <span className="mt-0.5 block text-[12px]" style={{ color: "var(--g-meta)" }}>{row.note}</span>
                            </dd>
                        </div>
                    ))}
                    <div
                        className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 px-5 py-3 transition-opacity duration-500 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
                        style={{ borderBottom: "1px solid var(--g-hair)", opacity: current >= 3 ? 1 : 0.18 }}
                    >
                        <dt className="g-mono !text-[10.5px] pt-0.5">Approver</dt>
                        <dd className="m-0 flex min-w-0 items-center justify-between gap-3">
                            <span className="text-[14px]" style={{ color: "var(--g-ink)", fontWeight: 420 }}>Shift supervisor</span>
                            <span className="g-mono !text-[10px]" style={{ color: approved ? "var(--g-signal)" : "var(--g-meta)" }}>
                                {approved ? "Signed" : current >= 3 ? "Pending" : "—"}
                            </span>
                        </dd>
                    </div>
                </dl>

                <div
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3.5 transition-colors duration-500"
                    style={{ background: recorded ? "var(--g-ink)" : "var(--g-panel)", color: recorded ? "var(--g-on-ink)" : "var(--g-meta)" }}
                >
                    <span className="font-[family-name:var(--g-mono)] text-[11px] uppercase tracking-[0.06em]">Ledger #000418</span>
                    <span className="font-[family-name:var(--g-mono)] text-[11px] tracking-[0.02em] opacity-80">sha256 9f2c…e71a ← 41d0…07bc</span>
                </div>
            </div>

            <ol className="mt-4 grid grid-cols-6 gap-1.5" aria-hidden>
                {stages.map((s, i) => (
                    <li key={s} className="h-[2px] transition-colors duration-500" style={{ background: i <= current ? "var(--g-ink)" : "var(--g-hair-strong)" }} />
                ))}
            </ol>
            <figcaption className="g-mono mt-3 !text-[10.5px]">Illustrative permit. Every agent action leaves one.</figcaption>
        </figure>
    );
}

export function GovHero() {
    const { open } = useContactModal();
    return (
        <section id="hero" className="pt-[4.25rem]">
            <div className="g-wrap pt-4 sm:pt-8">
                <div
                    className="grid items-center gap-12 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14 lg:px-14 lg:py-20"
                    style={{ background: "var(--g-panel)" }}
                >
                    <div className="min-w-0">
                        <p className="g-mono">Agent governance for industrial operations</p>
                        <h1 className="g-display g-h1 mt-6 max-w-[16ch]">
                            Every agent gets a badge, a logbook and a <em className="italic" style={{ color: "var(--g-signal)" }}>permit to work.</em>
                        </h1>
                        <p className="g-lede mt-7 max-w-[50ch]">
                            Transient Labs builds the harness that lets AI agents work across the IT/OT boundary without becoming an
                            unaccountable user. Each agent carries its own identity, every action lands in an append-only ledger, and anything
                            that reaches toward operations moves through a ticket a named person approves.
                        </p>
                        <p className="g-lede mt-4 max-w-[50ch]" style={{ color: "var(--g-meta)" }}>
                            It runs inside your perimeter on open-weight models. Air-gapped when the site demands it.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                            <button
                                type="button"
                                className="g-btn solid"
                                onClick={() => {
                                    trackEvent("cta_click", { cta_text: "Book an architecture review", cta_location: "hero" });
                                    open();
                                }}
                            >
                                Book an architecture review <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                            </button>
                            <Link href="#purdue" className="g-link">
                                See the Purdue map <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                            </Link>
                        </div>
                        <Link
                            href="/the-deep-end"
                            className="mt-8 inline-flex min-h-11 items-center gap-2 text-[14px] transition-opacity duration-300 hover:opacity-70"
                            style={{ color: "var(--g-signal)" }}
                            onClick={() => trackEvent("nav_click", { destination: "Podcast", href: "/the-deep-end", location: "hero" })}
                        >
                            <Headphones className="h-4 w-4" strokeWidth={1.25} /> Listen to The Deep End <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                        </Link>
                    </div>
                    <div className="min-w-0">
                        <PermitCard />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-10 gap-y-5 py-8">
                    <p className="g-mono !text-[11px]">Selected collaborations</p>
                    {collaborators.map((logo) => (
                        <Image
                            key={logo.name}
                            src={logo.src}
                            alt={logo.name}
                            width={130}
                            height={32}
                            sizes="130px"
                            className="h-6 w-auto max-w-[120px] object-contain opacity-55 brightness-0"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
