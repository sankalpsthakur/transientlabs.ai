'use client';

import Link from "next/link";
import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Headphones, Minus, Plus } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { FadeIn } from "@/components/ui/Motion";
import { useContactModal } from "@/lib/contact-modal-context";
import { trackEvent } from "@/lib/analytics";
import { airGapped, engagement, faqs, flow, primitives, problems, publicWork, standards } from "./content";
import { siteBrand } from "@/lib/site-brand";

export type PodcastSummary = { episodeCount: number; companionCount: number; cover: string };
import { AirGapDiagram } from "./AirGapDiagram";

function SecHead({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
    return (
        <div className="g-sec-head">
            <FadeIn>
                <p className="g-mono">{label}</p>
            </FadeIn>
            <FadeIn delay={0.06}>
                <h2 className="g-display g-h2 max-w-[22ch]">{title}</h2>
                {children ? <div className="g-lede mt-6 max-w-[58ch]">{children}</div> : null}
            </FadeIn>
        </div>
    );
}

export function Problem() {
    return (
        <section id="problem" className="g-band">
            <div className="g-wrap">
                <SecHead label="The gap" title="Agents are arriving on the plant network as anonymous users.">
                    The models are ready for operations work. The controls around them are not. Before an agent drafts a work order or
                    reads a historian, someone has to answer three questions: who is it, what did it do, and who said it could.
                </SecHead>
                <div className="g-grid md:grid-cols-3">
                    {problems.map((p, i) => (
                        <FadeIn key={p.label} delay={i * 0.06} className="flex flex-col gap-4 p-7 sm:p-8">
                            <p className="g-mono !text-[11px]">{p.label}</p>
                            <h3 className="g-display g-h3">{p.title}</h3>
                            <p className="text-[15px] leading-relaxed">{p.body}</p>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Harness() {
    return (
        <section id="harness" className="g-band">
            <div className="g-wrap">
                <SecHead label="The harness" title="Identity, accounting and ticketing, enforced in one place.">
                    The same three controls a plant already uses for people and contractors, rebuilt for software that acts. The harness
                    sits between every agent and every system it can reach, so no tool call happens outside it.
                </SecHead>

                <div className="g-grid lg:grid-cols-3">
                    {primitives.map((p, i) => (
                        <FadeIn key={p.name} delay={i * 0.07} className="flex flex-col p-7 sm:p-9">
                            <div className="flex items-baseline justify-between gap-4">
                                <p className="g-mono">
                                    {p.index} · {p.name}
                                </p>
                                <p className="g-mono !text-[11px] italic !normal-case !tracking-normal" style={{ fontFamily: "var(--g-display)", fontSize: 15 }}>
                                    {p.metaphor}
                                </p>
                            </div>
                            <PrimitiveGlyph kind={p.name} />
                            <h3 className="g-display mt-2 text-[1.75rem] leading-tight" style={{ fontWeight: 250 }}>
                                {p.title}
                            </h3>
                            <ul className="mt-6 flex flex-col">
                                {p.points.map((point) => (
                                    <li key={point} className="py-3 text-[14.5px] leading-relaxed" style={{ borderTop: "1px solid var(--g-hair)" }}>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </FadeIn>
                    ))}
                </div>

                <div className="mt-16 sm:mt-20">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                        <p className="g-mono">One action, six checks</p>
                        <p className="text-[14px]" style={{ color: "var(--g-meta)" }}>
                            Reads inside scope pass straight through. Writes wait for a person.
                        </p>
                    </div>
                    <ol className="g-grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                        {flow.map((f, i) => (
                            <li key={f.step} className="relative flex flex-col gap-3 p-5 sm:p-6">
                                <span className="font-[family-name:var(--g-mono)] text-[11px]" style={{ color: i === 3 ? "var(--g-signal)" : "var(--g-meta)" }}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span className="g-display text-[1.35rem] leading-tight" style={{ color: i === 3 ? "var(--g-signal)" : undefined }}>
                                    {f.step}
                                </span>
                                <span className="text-[13.5px] leading-relaxed">{f.body}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

/** Small hairline line-art per primitive: badge, ledger chain, permit. */
function PrimitiveGlyph({ kind }: { kind: string }) {
    const stroke = { fill: "none", stroke: "var(--g-ink)", strokeWidth: 0.75 } as const;
    return (
        <svg viewBox="0 0 240 120" className="my-8 h-[120px] w-full max-w-[260px]" aria-hidden>
            {kind === "Identity" ? (
                <g>
                    <rect x="70" y="14" width="100" height="96" {...stroke} />
                    <rect x="108" y="6" width="24" height="12" {...stroke} />
                    <circle cx="120" cy="48" r="15" {...stroke} />
                    <path d="M96 92c4-14 14-20 24-20s20 6 24 20" {...stroke} />
                    <line x1="20" y1="60" x2="70" y2="60" {...stroke} className="g-flow-dash" />
                    <line x1="170" y1="60" x2="220" y2="60" {...stroke} className="g-flow-dash" />
                    <circle cx="20" cy="60" r="3" fill="var(--g-signal)" className="g-pulse" />
                    <circle cx="220" cy="60" r="3" fill="var(--g-ink)" />
                </g>
            ) : kind === "Accounting" ? (
                <g>
                    {[0, 1, 2, 3].map((i) => (
                        <g key={i} transform={`translate(${14 + i * 56} ${36 + (i % 2) * 8})`}>
                            <rect width="44" height="44" {...stroke} />
                            <line x1="8" y1="14" x2="36" y2="14" {...stroke} />
                            <line x1="8" y1="22" x2="30" y2="22" {...stroke} />
                            <line x1="8" y1="30" x2="34" y2="30" {...stroke} />
                            {i < 3 ? <path d={`M44 ${22 - (i % 2) * 4} h12`} {...stroke} /> : null}
                        </g>
                    ))}
                    <circle cx="214" cy="26" r="3" fill="var(--g-signal)" className="g-pulse" />
                </g>
            ) : (
                <g>
                    <path d="M60 10h96l24 24v78H60z" {...stroke} />
                    <path d="M156 10v24h24" {...stroke} />
                    <line x1="76" y1="44" x2="160" y2="44" {...stroke} />
                    <line x1="76" y1="56" x2="146" y2="56" {...stroke} />
                    <line x1="76" y1="68" x2="154" y2="68" {...stroke} />
                    <circle cx="150" cy="92" r="12" fill="none" stroke="var(--g-signal)" strokeWidth="1" />
                    <path d="M144 92l4 4 8-8" fill="none" stroke="var(--g-signal)" strokeWidth="1" />
                    <line x1="76" y1="92" x2="124" y2="92" {...stroke} strokeDasharray="2 3" />
                </g>
            )}
        </svg>
    );
}

export function AirGapped() {
    return (
        <section id="air-gapped" className="g-band">
            <div className="g-wrap">
                <SecHead label="Air-gapped deployment" title="The models come to the plant. The data never leaves.">
                    Industrial sites can&apos;t send historian data to an API in another country, and often can&apos;t reach the internet at
                    all. So the harness and its models run where the data already is, on open-weight models you can inspect, pin and keep.
                </SecHead>
                <FadeIn>
                    <AirGapDiagram />
                </FadeIn>
                <div className="g-grid mt-12 sm:grid-cols-2 lg:grid-cols-3">
                    {airGapped.map((item, i) => (
                        <FadeIn key={item.label} delay={(i % 3) * 0.05} className="flex flex-col gap-3 p-7">
                            <p className="g-mono !text-[11px]">{item.label}</p>
                            <h3 className="g-display text-[1.3rem] leading-snug" style={{ fontWeight: 300 }}>
                                {item.title}
                            </h3>
                            <p className="text-[14.5px] leading-relaxed">{item.body}</p>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Standards() {
    return (
        <section id="standards" className="g-band">
            <div className="g-wrap">
                <SecHead label="Frameworks" title="Built to sit inside the frameworks you already answer to.">
                    We map the harness to the standards your security and risk teams already audit against, and show you that mapping
                    line by line. This is alignment, not certification: we don&apos;t claim a badge we haven&apos;t earned.
                </SecHead>
                <ul className="border-t" style={{ borderColor: "var(--g-hair)" }}>
                    {standards.map((s) => (
                        <li
                            key={s.name}
                            className="grid gap-2 py-6 transition-[background-color,padding] duration-500 hover:bg-[var(--g-panel)] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.6fr)] sm:gap-8 sm:px-2 sm:hover:px-4"
                            style={{ borderBottom: "1px solid var(--g-hair)" }}
                        >
                            <span className="g-display text-[1.4rem] leading-tight">{s.name}</span>
                            <span className="g-mono self-center !text-[11px]">{s.role}</span>
                            <span className="text-[15px] leading-relaxed">{s.body}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export function Engage() {
    return (
        <section id="engage" className="g-band">
            <div className="g-wrap">
                <SecHead label="How we engage" title="Start with one workflow. Hand over a system.">
                    A senior engineering team, fixed scope, and nothing left behind that you can&apos;t run without us.
                </SecHead>
                <div className="g-grid md:grid-cols-3">
                    {engagement.map((e, i) => (
                        <FadeIn key={e.name} delay={i * 0.07} className="flex flex-col gap-5 p-7 sm:p-9">
                            <div className="flex items-baseline justify-between">
                                <span className="g-mono">{e.index}</span>
                                <span className="g-mono" style={{ color: "var(--g-signal)" }}>
                                    {e.duration}
                                </span>
                            </div>
                            <h3 className="g-display text-[2rem] leading-tight">{e.name}</h3>
                            <p className="text-[15px] leading-relaxed">{e.body}</p>
                            {e.link ? (
                                <Link href={e.link.href} className="g-link mt-auto self-start">
                                    {e.link.label} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                                </Link>
                            ) : null}
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function GovFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (
        <section id="faq" className="g-band">
            <div className="g-wrap">
                <div className="g-sec-head !mb-0">
                    <div>
                        <p className="g-mono">Questions</p>
                        <h2 className="g-display g-h2 mt-5 max-w-[12ch]">What operators ask first.</h2>
                    </div>
                    <ul className="border-t" style={{ borderColor: "var(--g-hair)" }}>
                        {faqs.map((f, i) => {
                            const isOpen = openIndex === i;
                            return (
                                <li key={f.q} style={{ borderBottom: "1px solid var(--g-hair)" }}>
                                    <button
                                        type="button"
                                        className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-${i}`}
                                        onClick={() => setOpenIndex(isOpen ? null : i)}
                                    >
                                        <span className="g-display text-[1.3rem] leading-snug" style={{ fontWeight: 300 }}>
                                            {f.q}
                                        </span>
                                        <span className="grid h-6 w-6 shrink-0 place-items-center" style={{ border: "0.5px solid var(--g-ink)", color: "var(--g-ink)" }}>
                                            {isOpen ? <Minus className="h-3 w-3" strokeWidth={1.25} /> : <Plus className="h-3 w-3" strokeWidth={1.25} />}
                                        </span>
                                    </button>
                                    <div id={`faq-${i}`} hidden={!isOpen} className="pb-6 pr-12 text-[15px] leading-relaxed">
                                        {f.a}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export function ClosingBand() {
    const { open } = useContactModal();
    const year = new Date().getFullYear();
    return (
        <footer style={{ background: "var(--g-ink)", color: "var(--g-on-ink)" }}>
            <div className="g-wrap py-20 sm:py-28">
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
                    <div>
                        <p className="g-mono !text-[rgba(247,242,232,0.6)]">Architecture review</p>
                        <h2 className="g-display g-h2 mt-6 max-w-[20ch] !text-[var(--g-on-ink)]">
                            Bring one workflow. We&apos;ll map it to the Purdue levels on the call.
                        </h2>
                    </div>
                    <div className="flex flex-col items-start gap-5">
                        <p className="max-w-[44ch] text-[15px] leading-relaxed" style={{ color: "rgba(247,242,232,0.72)" }}>
                            A working session with the engineers who would build it: which systems the agent touches, which level each sits
                            at, and where the permits go.
                        </p>
                        <button
                            type="button"
                            className="g-btn on-dark solid"
                            onClick={() => {
                                trackEvent("cta_click", { cta_text: "Book an architecture review", cta_location: "closing_band" });
                                open();
                            }}
                        >
                            Book an architecture review <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                    </div>
                </div>

                <div className="mt-20 grid gap-10 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "rgba(247,242,232,0.14)" }}>
                    <div className="flex flex-col gap-3">
                        <BrandLogo variant="lockup" tone="dark" className="block h-9 w-auto max-w-[15rem] self-start" />
                        <p className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>
                            {siteBrand.tagline}
                        </p>
                        <p className="text-[13px]" style={{ color: "rgba(247,242,232,0.55)" }}>
                            Governance harness for AI agents in industrial operations.
                        </p>
                    </div>
                    <FooterCol
                        title="Harness"
                        links={[
                            { href: "#harness", label: "Identity, accounting, ticketing" },
                            { href: "#purdue", label: "Purdue map" },
                            { href: "#air-gapped", label: "Air-gapped deployment" },
                        ]}
                    />
                    <FooterCol
                        title="Engage"
                        links={[
                            { href: "/industrial-energy-automation", label: "Industrial assessment" },
                            { href: "/stack", label: "The physical stack" },
                            { href: "/contact", label: "Contact" },
                        ]}
                    />
                    <FooterCol
                        title="Read & listen"
                        links={[
                            { href: "/the-deep-end", label: "The Deep End podcast" },
                            { href: "/blog", label: "Blog" },
                            { href: "/resources", label: "Resources" },
                        ]}
                    />
                </div>
                <p className="g-mono mt-14 !text-[11px] !text-[rgba(247,242,232,0.45)]">© {year} Transient Labs · Dubai · Bangalore</p>
            </div>
        </footer>
    );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
    return (
        <div>
            <p className="g-mono !text-[11px] !text-[rgba(247,242,232,0.5)]">{title}</p>
            <ul className="mt-4 flex flex-col gap-1">
                {links.map((l) => (
                    <li key={l.href}>
                        <Link href={l.href} className="inline-flex min-h-9 items-center text-[14px] transition-opacity duration-300 hover:opacity-60">
                            {l.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function LatestWork({ podcast }: { podcast: PodcastSummary }) {
    return (
        <section id="latest-work" className="g-band scroll-mt-20" aria-labelledby="latest-work-title">
            <div className="g-wrap">
                <div className="g-sec-head">
                    <FadeIn>
                        <p className="g-mono">Recently from the lab</p>
                    </FadeIn>
                    <FadeIn delay={0.06}>
                        <h2 id="latest-work-title" className="g-display g-h2 max-w-[22ch]">Work you can inspect.</h2>
                        <p className="g-lede mt-6 max-w-[58ch]">
                            Before you trust us near a control room, read how we think about one. Open evaluations, published protocols, and a
                            long-form podcast on the systems underneath.
                        </p>
                    </FadeIn>
                </div>
                <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)]" style={{ background: "var(--g-ink)", color: "var(--g-on-ink)" }}>
                    <div className="p-7 sm:p-10 lg:p-12">
                        <p className="g-mono flex items-center gap-2 !text-[rgba(247,242,232,0.6)]">
                            <Headphones className="h-4 w-4" strokeWidth={1.25} /> The Deep End · With Sankalp Thakur
                        </p>
                        <h3 className="g-display mt-5 text-[2.2rem] leading-tight !text-[var(--g-on-ink)]">Go deep. Then see how it works.</h3>
                        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed" style={{ color: "rgba(247,242,232,0.74)" }}>
                            Industrial networks, OT security, GPUs, control and mathematics, explained in long-form episodes with interactive
                            working principles.
                        </p>
                        <dl className="mt-8 flex flex-wrap gap-10 border-t pt-6" style={{ borderColor: "rgba(247,242,232,0.14)" }}>
                            <div className="flex flex-col-reverse">
                                <dt className="g-mono mt-1 !text-[11px] !text-[rgba(247,242,232,0.55)]">Published episodes</dt>
                                <dd className="g-display text-[2.6rem] leading-none tabular-nums !text-[var(--g-on-ink)]">{podcast.episodeCount}</dd>
                            </div>
                            <div className="flex flex-col-reverse">
                                <dt className="g-mono mt-1 !text-[11px] !text-[rgba(247,242,232,0.55)]">Interactive explainers</dt>
                                <dd className="g-display text-[2.6rem] leading-none tabular-nums !text-[var(--g-on-ink)]">{podcast.companionCount}</dd>
                            </div>
                        </dl>
                        <Link
                            href="/the-deep-end"
                            className="g-btn on-dark solid mt-9"
                            onClick={() => trackEvent("cta_click", { cta_text: "Explore the podcast", cta_location: "latest_work" })}
                        >
                            Explore the podcast <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                        </Link>
                    </div>
                    <div className="relative min-h-64 border-t md:border-l md:border-t-0" style={{ borderColor: "rgba(247,242,232,0.14)" }}>
                        <Image src={podcast.cover} alt="The Deep End episode artwork: Industrial Networks and OT Security" fill sizes="(min-width: 768px) 32vw, 100vw" className="bg-[#101216] object-contain" />
                    </div>
                </div>
                <div className="g-grid mt-0 md:grid-cols-2" style={{ borderTop: 0 }}>
                    {publicWork.map((work) => (
                        <article key={work.name} className="flex flex-col gap-3 p-7 sm:p-9">
                            <p className="g-mono !text-[11px]">{work.label}</p>
                            <h3 className="g-display g-h3">{work.name}</h3>
                            <p className="text-[15px] leading-relaxed">{work.description}</p>
                            <p className="text-[13px]" style={{ color: "var(--g-meta)" }}>
                                {work.limit}
                            </p>
                            <a
                                href={work.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="g-link mt-auto self-start"
                                onClick={() => trackEvent("outbound_click", { destination: work.name, url: work.href, location: "latest_work" })}
                            >
                                Read the project <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                                <span className="sr-only">: {work.name} (opens in a new tab)</span>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
