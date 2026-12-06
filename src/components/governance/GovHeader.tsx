'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useContactModal } from "@/lib/contact-modal-context";
import { trackEvent } from "@/lib/analytics";
import { navLinks } from "./content";

export function GovHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { open } = useContactModal();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", close);
        return () => window.removeEventListener("keydown", close);
    }, [menuOpen]);

    const book = (location: string) => {
        trackEvent("cta_click", { cta_text: "Book an architecture review", cta_location: location });
        setMenuOpen(false);
        open();
    };

    return (
        <header
            className="fixed inset-x-0 top-0 z-50 transition-[border-color,background-color] duration-500"
            style={{
                background: scrolled || menuOpen ? "rgba(247,242,232,0.94)" : "rgba(247,242,232,0)",
                borderBottom: `1px solid ${scrolled || menuOpen ? "var(--g-hair)" : "transparent"}`,
                backdropFilter: scrolled ? "blur(10px)" : undefined,
            }}
        >
            <div className="g-wrap flex h-[4.25rem] items-center justify-between gap-6">
                <Link href="/" aria-label="Transient Labs home" className="flex shrink-0 items-center gap-2.5">
                    <BrandLogo variant="symbol" alt="" className="block h-7 w-7" />
                    <BrandLogo variant="wordmark" alt="Transient Labs" className="block h-[1rem] w-auto sm:h-[1.1rem]" />
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => trackEvent("nav_click", { destination: link.label, href: link.href, location: "header" })}
                            className="g-mono !text-[var(--g-ink)] transition-opacity duration-300 hover:opacity-60"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <button type="button" className="g-btn" onClick={() => book("nav")}>
                        Book a review
                    </button>
                </nav>

                <button
                    type="button"
                    className="flex min-h-11 min-w-11 items-center justify-center lg:hidden"
                    style={{ color: "var(--g-ink)" }}
                    onClick={() => setMenuOpen((value) => !value)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="gov-mobile-nav"
                >
                    {menuOpen ? <X className="h-5 w-5" strokeWidth={1.25} /> : <Menu className="h-5 w-5" strokeWidth={1.25} />}
                </button>
            </div>

            {menuOpen ? (
                <nav id="gov-mobile-nav" aria-label="Mobile navigation" className="lg:hidden" style={{ borderTop: "1px solid var(--g-hair)" }}>
                    <ul className="g-wrap">
                        {navLinks.map((link) => (
                            <li key={link.href} style={{ borderBottom: "1px solid var(--g-hair)" }}>
                                <Link href={link.href} onClick={() => setMenuOpen(false)} className="g-mono flex min-h-14 items-center !text-[var(--g-ink)]">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li className="py-5">
                            <button type="button" className="g-btn solid w-full justify-center" onClick={() => book("mobile_nav")}>
                                Book an architecture review
                            </button>
                        </li>
                    </ul>
                </nav>
            ) : null}
        </header>
    );
}
