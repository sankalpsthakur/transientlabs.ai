import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";
import { getBrandAssetUrl, getSiteAssetUrl, siteBrand } from "@/lib/site-brand";
import { faqs } from "@/components/governance/content";
import { episodes } from "@/app/the-deep-end/data";

const homeTitle = "Transient Labs | Governance harness for industrial AI agents";
const homeDescription =
  "Identity, accounting and ticketing for AI agents across the IT/OT boundary. Permissions mapped to Purdue levels, enforced at the industrial DMZ, on open-weight models that run air-gapped inside your site.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteBrand.name,
    title: homeTitle,
    description: homeDescription,
    url: siteBrand.siteUrl,
    images: [{ url: siteBrand.assets.social.ogDefault, width: 1200, height: 630, alt: `${siteBrand.name} - ${siteBrand.tagline}` }],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription, images: [siteBrand.assets.social.twitterDefault] },
  alternates: {
    canonical: siteBrand.siteUrl,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteBrand.siteUrl}/#organization`,
  name: siteBrand.name,
  url: siteBrand.siteUrl,
  logo: getBrandAssetUrl("lockup", "light"),
  image: getSiteAssetUrl(siteBrand.assets.social.ogDefault),
  slogan: siteBrand.tagline,
  description: homeDescription,
  foundingDate: "2024",
  areaServed: ["Dubai", "Bangalore", "Global"],
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
  ],
  sameAs: [
    "https://linkedin.com/company/100xai",
    "https://twitter.com/100xai",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: "English",
  },
  makesOffer: [
    {
      "@type": "Service",
      name: "Industrial agent governance harness",
      description: "Agent identity, an append-only action ledger and ticketed approvals for AI agents in industrial operations, mapped to Purdue levels and deployable air-gapped on open-weight models",
    },
    {
      "@type": "Service",
      name: "Site assessment",
      description: "Four-week assessment mapping networks to Purdue levels and selecting one workflow to govern",
    },
    {
      "@type": "Service",
      name: "Harness pilot",
      description: "Six-week fixed-scope deployment of the harness around one workflow, on the site's own hardware",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeContent podcast={{ episodeCount: episodes.length, companionCount: episodes.filter(episode => episode.has_visual !== false).length, cover: episodes[2]?.cover ?? episodes[0].cover }} />
    </>
  );
}
