import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/home-seo";
import { HOME_KEYWORDS } from "@/lib/seo-keywords";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
});

const SITE_NAME = "Agentix";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [...HOME_KEYWORDS],
  applicationName: SITE_NAME,
  authors: [{ name: "Jason Colapietro", url: "https://github.com/JasonColapietro" }],
  creator: "Jason Colapietro",
  publisher: "Suede",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AISUEDE",
    creator: "@johnnysuede",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

/**
 * Minimal entity graph. The Organization + Person @ids MIRROR the canonical
 * nodes published across the Suede ecosystem (suedeai.ai `/#organization`,
 * `/founder#person`) so Agentix folds into the same Suede AI / Jason
 * Colapietro entities rather than minting new ones. Keep in lockstep with the
 * builder's layout.tsx graph.
 */
const SUEDE_ORG_ID = "https://suedeai.ai/#organization";
const JASON_PERSON_ID = "https://suedeai.ai/founder#person";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      author: { "@id": JASON_PERSON_ID },
      publisher: { "@id": SUEDE_ORG_ID },
      sameAs: ["https://apps.apple.com/us/app/agentix-ai-agent-tracker/id6778286160"],
    },
    {
      "parentOrganization": {"@type":"Organization","@id":"https://jcinvestmentgroup.ventures/#organization","name":"JC Investment Group LLC","url":"https://jcinvestmentgroup.ventures/"},
      "address": {"@type":"PostalAddress","streetAddress":"138 Victorian Lane","addressLocality":"Jupiter","addressRegion":"FL","postalCode":"33458","addressCountry":"US"},
      "hasMerchantReturnPolicy": {"@type":"MerchantReturnPolicy","@id":"https://suedeai.ai/terms#money-back-policy","name":"90-day money-back policy","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":90,"returnFees":"https://schema.org/FreeReturn","refundType":"https://schema.org/FullRefund","merchantReturnLink":"https://suedeai.ai/terms#money-back-policy"},

      "@type": "Organization",
      "@id": SUEDE_ORG_ID,
      name: "Suede",
      alternateName: ["Suede AI","Suede Labs AI","Suede Labs"],
      url: "https://suedeai.ai",
      foundingDate: "2024",
      founder: { "@id": JASON_PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": JASON_PERSON_ID,
      name: "Jason Colapietro",
      alternateName: ["Johnny Suede"],
      url: "https://suedeai.ai/founder",
      jobTitle: "Founder and CEO, Suede",
      sameAs: [
        "https://www.wikidata.org/wiki/Q140235755",
        "https://www.crunchbase.com/person/jason-colapietro-d83e",
        "https://apps.apple.com/us/developer/jason-colapietro/id1895958699",
        "https://github.com/JasonColapietro",
        "https://www.linkedin.com/in/jasoncolapietro",
        "https://x.com/johnnysuede",
        "https://www.youtube.com/@johnnysuede",
        "https://jasoncolapietro.substack.com",
        "https://jasoncolapietro.com",
        "https://johnnysuede.com",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      <nav aria-label="Site reference" style={{ padding: "1rem", textAlign: "center", fontSize: "0.875rem" }}><a href="/ai-instructions">AI Instructions</a></nav>
        {/* Light · Dark · AI agent view switch shared by every Suede site (suedeai.ai/agent-view.js). */}
        <Script src="https://suedeai.ai/agent-view.js" strategy="lazyOnload" />
        {/* Email sign-up card (public/email-signup.js): a small card that invites a visitor to get updates by email. It never blocks the page and one press closes it. Its options are listed at the top of that file. */}
        <script
          src="/email-signup.js"
          defer
          data-site="agentix.suedeai.ai"
          data-name="Agentix"
          data-privacy="https://suedeai.org/privacy/"
          data-title="Get Agentix updates by email"
        />
      </body>
    </html>
  );
}
