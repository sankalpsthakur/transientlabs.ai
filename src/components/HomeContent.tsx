'use client';

import "@/components/governance/governance.css";
import { ContactModal } from "@/components/sections/ContactModal";
import { ContactModalProvider, useContactModal } from "@/lib/contact-modal-context";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { GovHeader } from "@/components/governance/GovHeader";
import { GovHero } from "@/components/governance/GovHero";
import { ParallaxCover } from "@/components/governance/ParallaxCover";
import { PurdueMap } from "@/components/governance/PurdueMap";
import { PlatformLayers } from "@/components/governance/PlatformLayers";
import { AirGapped, ClosingBand, Engage, GovFAQ, Harness, LatestWork, Problem, Standards, type PodcastSummary } from "@/components/governance/GovSections";

function ModalRenderer() {
    const { isOpen, close } = useContactModal();
    return <ContactModal isOpen={isOpen} onClose={close} />;
}

/**
 * Homepage: Transient Labs as the governance harness for AI agents in
 * industrial operations. Styled from the Transient Labs style guide
 * (scoped under .gov in governance.css).
 */
export function HomeContent({ podcast }: { podcast: PodcastSummary }) {
    return (
        <MotionProvider>
            <ContactModalProvider>
                <div className="gov min-h-screen">
                    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--g-ink)] focus:px-4 focus:py-2 focus:text-[var(--g-on-ink)]">
                        Skip to content
                    </a>
                    <GovHeader />
                    <main id="main" className="overflow-x-clip">
                        <ParallaxCover />
                        <GovHero />
                        <Problem />
                        <PlatformLayers />
                        <Harness />
                        <PurdueMap />
                        <AirGapped />
                        <Standards />
                        <Engage />
                        <LatestWork podcast={podcast} />
                        <GovFAQ />
                    </main>
                    <ClosingBand />
                    <ModalRenderer />
                </div>
            </ContactModalProvider>
        </MotionProvider>
    );
}
