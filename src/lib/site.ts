/**
 * Canonical site origin for Agentix (the tracker) and a pointer to the builder.
 *
 * agentix.suedeai.ai is THIS app — the operator's portfolio tracker.
 * Studio publishes product pages and rankings at suedeai.app. Account
 * actions, published agents and discovery APIs stay on agents.suedeai.ai.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://agentix.suedeai.ai";

export const BUILDER_URL =
  process.env.NEXT_PUBLIC_BUILDER_URL ?? "https://suedeai.app";

const STUDIO_APP_URL =
  process.env.NEXT_PUBLIC_STUDIO_APP_URL ?? "https://agents.suedeai.ai";

/**
 * Last content change per public surface, as YYYY-MM-DD, from git history.
 * Feeds the sitemap <lastmod> and JSON-LD dateModified so the two agree.
 * Bump the matching entry in the same commit that changes that surface's
 * visible content (tests/discovery-surfaces.test.ts checks the shape).
 *   home    - src/app/page.tsx, PortfolioApp, dashboard/*, SiteFooter, layout
 *   agents  - src/app/agent/*, AgentProfileContent, AgentDetailApp,
 *             agent-profiles.ts, agent-seo.ts, data/seed.ts, SiteFooter
 *   aiInstructions - public/ai-instructions.html
 *   notes   - src/lib/notes.ts, src/app/notes/*, NoteBody, SiteFooter
 */
export const CONTENT_LAST_MODIFIED = {
  home: "2026-12-13",
  agents: "2026-12-13",
  aiInstructions: "2026-12-13",
  notes: "2026-12-13",
} as const;

/**
 * Agentix's own 1200x630 social card, prerendered by src/app/og.png/route.tsx.
 * Always the production host: social crawlers fetch it from the shared URL, and
 * public/ai-instructions.html carries the same literal.
 */
export const OG_IMAGE_URL = "https://agentix.suedeai.ai/og.png";

/** Link to each route on its serving host. */
export const builderLinks = {
  rankings: `${BUILDER_URL}/rankings/best-ai-agent-builders`,
  grade: `${STUDIO_APP_URL}/grade`,
  /** Public agent page on the builder: /a/{slug}. */
  agent: (slug: string) => `${STUDIO_APP_URL}/a/${slug}`,
  /** x402 discovery doc for an agent. */
  x402: (slug: string) => `${STUDIO_APP_URL}/api/agents/${slug}/.well-known/x402`,
} as const;

/**
 * Estate-wide policy and contact surfaces. Agentix has no policy of its own,
 * so the footer points at the Suede AI pages that cover its apps and sites.
 */
export const estateLinks = {
  /** Canonical founder page; owns the https://suedeai.ai/founder#person entity. */
  founder: "https://suedeai.ai/founder",
  contact: "https://suedeai.ai/contact",
  privacy: "https://suedeai.ai/privacy",
} as const;
