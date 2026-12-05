/**
 * "Built by Suede in West Palm Beach, Florida": the sitewide estate block
 * rendered inside SiteFooter. Contextual links to the main Suede pages and
 * a few related sibling sites; keep it short so it reads as context, not a list.
 */
const muted = { color: "var(--text-muted)" } as const;
const link = { color: "var(--text-primary)", textDecoration: "underline" } as const;

export const SIBLING_SITES = [
  { href: "https://optimize.suedeai.ai/", label: "Suede Scan AI readiness check" },
  { href: "https://docs.suedeai.ai/", label: "Suede developer docs" },
  { href: "https://signal.suedeai.ai/", label: "Suede Signal" },
  { href: "https://podcast.suedeai.ai/", label: "Suede podcast" },
] as const;

/**
 * Suede Agent Studio's four clusters on suedeai.app/features and the product
 * sites closest to Agentix (hub with four clusters, owner decision 2026-12-05).
 */
export const STUDIO_CLUSTERS = [
  { href: "https://suedeai.app/features#product-sites-find", label: "find customers" },
  { href: "https://suedeai.app/features#product-sites-answer", label: "answer and book" },
  { href: "https://suedeai.app/features#product-sites-sell", label: "sell and get paid" },
  { href: "https://suedeai.app/features#product-sites-grow", label: "market and grow" },
] as const;

export const STUDIO_PRODUCT_SITES = [
  { href: "https://workflows.suedeai.app/", label: "AI workflow builder" },
  { href: "https://companies.suedeai.app/", label: "AI companies" },
] as const;

export function SuedeNetwork() {
  return (
    <section
      aria-label="Built by Suede"
      className="mx-auto max-w-6xl px-5 pt-8"
      style={{ fontSize: "var(--text-xs)", lineHeight: 1.7 }}
    >
      <p className="eyebrow">Built by Suede in West Palm Beach, Florida</p>
      <p className="mt-2" style={muted}>
        Agentix is made by <a href="https://suedeai.ai/" style={link}>Suede, the agentic platform company</a>{" "}
        <a href="https://suedeai.ai/founder" style={link}>Jason Colapietro</a> founded in 2024. Build and launch
        pay-per-call agents in <a href="https://suedeai.app/" style={link}>Suede Agent Studio</a> with the{" "}
        <a href="https://suedeai.app/x402-agent-builder" style={link}>x402 agent builder</a>. For SEO, GEO and web
        development in West Palm Beach, Jupiter and Palm Beach County, see{" "}
        <a href="https://suedeai.agency/" style={link}>Suede Agency</a>. Jason writes at{" "}
        <a href="https://jasoncolapietro.com/" style={link}>jasoncolapietro.com</a>, and{" "}
        <a href="https://jupitersocialfl.com/" style={link}>Jupiter Social FL</a> is the local magazine published with
        Suede.
      </p>
      <p className="mt-2" style={muted}>
        Suede ranks among <a href="https://clutch.co/profile/suede-ai-seo" style={link}>Clutch</a>&apos;s{" "}
        <a href="https://clutch.co/consulting/ai/florida" style={link}>Top 30 AI Consultants in Florida</a> and{" "}
        <a href="https://clutch.co/us/consulting/ai" style={link}>Top 50 AI Consultants nationwide</a> (November 2026).
      </p>
      <p className="mt-2" style={muted}>
        <a href="https://suedeai.app/" style={link}>Suede Agent Studio</a> runs the rest of the business: tools to{" "}
        {STUDIO_CLUSTERS.map((cluster, i) => (
          <span key={cluster.href}>
            {i === 0 ? "" : i === STUDIO_CLUSTERS.length - 1 ? " and " : ", "}
            <a href={cluster.href} style={link}>{cluster.label}</a>
          </span>
        ))}
        . Agent builders start with the{" "}
        <a href={STUDIO_PRODUCT_SITES[0].href} style={link}>{STUDIO_PRODUCT_SITES[0].label}</a> and{" "}
        <a href={STUDIO_PRODUCT_SITES[1].href} style={link}>{STUDIO_PRODUCT_SITES[1].label}</a>.
      </p>
      <p className="mt-2" style={muted}>
        More from Suede:{" "}
        {SIBLING_SITES.map((site, i) => (
          <span key={site.href}>
            {i > 0 ? " · " : ""}
            <a href={site.href} style={link}>{site.label}</a>
          </span>
        ))}
      </p>
    </section>
  );
}
