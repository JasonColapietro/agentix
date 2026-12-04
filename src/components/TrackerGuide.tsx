import { BUILDER_URL } from "@/lib/site";

/**
 * Server-rendered guide under the dashboard: what the x402 agent earnings
 * tracker does, how grading works, who it is for, and an FAQ. Every fact here
 * comes from the code (src/lib/data/grade.ts, local-store.ts, InlinePanels).
 * FAQ_ITEMS feeds both the visible FAQ and the FAQPage JSON-LD on `/`.
 */

export const STUDIO_URL = BUILDER_URL;
export const X402_BUILDER_URL = `${BUILDER_URL}/x402-agent-builder`;
export const MARKETPLACE_PAYMENTS_URL = `${BUILDER_URL}/ai-agent-marketplace-payments`;

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What is an x402 agent earnings tracker?",
    a: "It is one dashboard for the pay-per-call agents you sell over x402. Agentix totals the USDC each agent earned on Base, counts paid calls and errors, charts revenue over 7 days, 30 days or all time, and grades every agent from S to F so you know which ones to grow and which ones to fix.",
  },
  {
    q: "How does Agentix grade an AI agent?",
    a: "Each agent gets a score out of 100 from five weighted dimensions: revenue (30%), growth over the last 7 days (20%), reliability, the inverse of its error rate (20%), consistency of daily revenue (15%) and activity, how recently it took a paid call (15%). 90 and up is S, 80 is A, 68 is B, 55 is C, 40 is D and anything lower is F. A paused agent tops out at 62, a down agent at 55 and a draft at 38.",
  },
  {
    q: "How is the portfolio grade calculated?",
    a: "The portfolio grade is the revenue-weighted average of every agent's score, so your top earners move it most while a small agent still counts.",
  },
  {
    q: "What do I enter for each agent?",
    a: "Name, category, price per call in USDC, status, launch date, and optionally the agent's x402 URL and payout wallet. Then log a day at a time: calls, revenue in USDC and errors. The charts, leaderboard and grades update the moment you save.",
  },
  {
    q: "Where is my data stored?",
    a: "In your browser. Everything you enter is saved locally on this device, with no account and no sign-in. Until you add your first agent, an example portfolio of 18 illustrative agents shows how the dashboard reads.",
  },
  {
    q: "Where do I build and launch an x402 agent?",
    a: "In Suede Agent Studio. You wire the agent on a visual canvas, set a price per call and launch it as an x402 endpoint other agents pay in USDC. Agentix is where you watch those agents earn.",
  },
];

export const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://agentix.suedeai.ai/#faq",
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const muted = { color: "var(--text-muted)" } as const;
const link = { color: "var(--text-primary)", textDecoration: "underline" } as const;
const DIMENSIONS = [
  { name: "Revenue", weight: "30%", text: "USDC earned, scaled against your top earner." },
  { name: "Growth", weight: "20%", text: "Revenue change over the last 7 days." },
  { name: "Reliability", weight: "20%", text: "Paid calls that succeed. A 20% error rate scores zero." },
  { name: "Consistency", weight: "15%", text: "How steady daily revenue is across the last 30 days." },
  { name: "Activity", weight: "15%", text: "How recently the agent took a paid call." },
] as const;

const STEPS = [
  { title: "Add your agents", text: "Enter each x402 agent with its price per call, category, status and payout wallet." },
  { title: "Log paid calls", text: "Record calls, USDC revenue and errors by day. Totals, trends and allocation update on save." },
  { title: "Read the grades", text: "Every agent gets an S to F grade and the leaderboard ranks them, so the weak endpoint stands out." },
  { title: "Set revenue goals", text: "Give each agent and the whole portfolio a USDC target and track progress against it." },
] as const;

export function TrackerGuide() {
  return (
    <section aria-labelledby="guide-title" className="mt-14 flex flex-col gap-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="eyebrow mb-2">How it works</p>
          <h2 id="guide-title" className="display mb-3" style={{ fontSize: "var(--text-h2)" }}>
            Track x402 agent revenue in USDC on Base
          </h2>
          <p style={muted}>
            Agentix is the AI agent earnings tracker for builders who sell pay-per-call agents over x402. One screen
            shows total USDC earned, paid calls, active agents, the last 7 days against the 7 before, and which agent
            carries the portfolio. Build the agents in{" "}
            <a href={STUDIO_URL} style={link}>Suede Agent Studio</a>, then grade them here.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card p-5">
              <p className="mono mb-1" style={{ ...muted, fontSize: "var(--text-xs)" }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-1" style={{ fontWeight: 600 }}>{s.title}</h3>
              <p style={{ ...muted, fontSize: "var(--text-sm)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="eyebrow mb-2">AI agent grading</p>
          <h2 className="display mb-3" style={{ fontSize: "var(--text-h2)" }}>
            An S to F grade for every pay-per-call agent
          </h2>
          <p style={muted}>
            Five weighted dimensions add up to a score out of 100. S starts at 90, A at 80, B at 68, C at 55 and D at
            40. Status caps keep a broken endpoint honest: paused tops out at 62, down at 55 and draft at 38. The
            portfolio grade is the revenue-weighted average of every agent.
          </p>
        </div>
        <div className="card overflow-hidden lg:col-span-3">
          <table className="w-full" style={{ fontSize: "var(--text-sm)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left" }}>
                <th className="eyebrow px-4 py-3">Dimension</th>
                <th className="eyebrow px-4 py-3">Weight</th>
                <th className="eyebrow hidden px-4 py-3 sm:table-cell">What it measures</th>
              </tr>
            </thead>
            <tbody>
              {DIMENSIONS.map((d) => (
                <tr key={d.name} style={{ borderTop: "1px solid var(--hairline)" }}>
                  <td className="px-4 py-3" style={{ fontWeight: 500 }}>
                    {d.name}
                    <span className="mt-1 block sm:hidden" style={{ ...muted, fontWeight: 400 }}>{d.text}</span>
                  </td>
                  <td className="mono px-4 py-3">{d.weight}</td>
                  <td className="hidden px-4 py-3 sm:table-cell" style={muted}>{d.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card p-5">
          <h2 className="mb-2" style={{ fontWeight: 600, fontSize: "var(--text-h3)" }}>Who it is for</h2>
          <p style={{ ...muted, fontSize: "var(--text-sm)" }}>
            Developers and creators who run several x402 endpoints, such as scrapers, OCR, data feeds and summarizers,
            and want one AI agent performance dashboard for revenue, reliability and goals.
          </p>
        </div>
        <div className="card p-5">
          <h2 className="mb-2" style={{ fontWeight: 600, fontSize: "var(--text-h3)" }}>Access</h2>
          <p style={{ ...muted, fontSize: "var(--text-sm)" }}>
            Open the tracker and add an agent. No account, no sign-in: your portfolio is saved in this browser. Each
            agent also gets its own profile page with its grade breakdown and daily history.
          </p>
        </div>
        <div className="card p-5">
          <h2 className="mb-2" style={{ fontWeight: 600, fontSize: "var(--text-h3)" }}>Build the next agent</h2>
          <p style={{ ...muted, fontSize: "var(--text-sm)" }}>
            Launch a sellable endpoint with the{" "}
            <a href={X402_BUILDER_URL} style={link}>x402 agent builder</a>, list it on the{" "}
            <a href={MARKETPLACE_PAYMENTS_URL} style={link}>AI agent marketplace with built-in payments</a>, and see
            everything Suede builds at <a href="https://suedeai.ai/" style={link}>suedeai.ai</a>.
          </p>
        </div>
      </div>

      <div>
        <p className="eyebrow mb-2">FAQ</p>
        <h2 className="display mb-4" style={{ fontSize: "var(--text-h2)" }}>
          x402 agent earnings tracker questions
        </h2>
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {FAQ_ITEMS.map(({ q, a }) => (
            <div key={q} className="py-4" style={{ borderTop: "1px solid var(--hairline)" }}>
              <h3 className="mb-1" style={{ fontWeight: 600 }}>{q}</h3>
              <p style={{ ...muted, fontSize: "var(--text-sm)", lineHeight: 1.6 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
