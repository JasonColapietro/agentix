import { readFile } from "node:fs/promises";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GET as llmsFull } from "@/app/llms-full.txt/route";
import sitemap from "@/app/sitemap";
import { SiteFooter } from "@/components/SiteFooter";
import { publicAgentData } from "@/lib/data/seed-provider";
import { builderLinks, SITE_URL } from "@/lib/site";

Object.assign(globalThis, { React });

describe("Studio and agency handoffs", () => {
  const footer = renderToStaticMarkup(React.createElement(SiteFooter, { sourceLabel: "Example" }));

  it("sends the account-only grader directly to Studio and keeps rankings public", () => {
    expect(footer).toContain('href="https://agents.suedeai.ai/grade"');
    expect(footer).toMatch(/href="https:\/\/agents\.suedeai\.ai\/grade"[^>]*>[^<]*sign.in/iu);
    expect(footer).toContain('href="https://suedeai.app/rankings/best-ai-agent-builders"');
    expect(footer).not.toContain("suedeai.app/grade");
    expect(sitemap().every(({ url }) => url.startsWith(SITE_URL + "/") && !url.endsWith("/grade"))).toBe(true);
  });

  it("uses the app origin for real listings and their discovery endpoints", () => {
    expect(builderLinks.agent("example")).toBe("https://agents.suedeai.ai/a/example");
    expect(builderLinks.x402("example")).toBe("https://agents.suedeai.ai/api/agents/example/.well-known/x402");
  });

  it("links past the old audit redirects without changing the evidence host", async () => {
    const guide = await llmsFull().text();
    for (const text of [footer, guide]) {
      expect(text).toContain("https://suedeai.agency/audit");
      expect(text).toMatch(/free GEO audit/iu);
      expect(text).not.toContain("https://optimize.suedeai.ai/");
      expect(text).not.toContain("Suede Scan");
    }
    expect(guide).toContain("https://suedeai.ai/seo/evidence#google-cloud");
  });

  it("points Studio introductions at its public site while keeping x402 on the app", async () => {
    const index = await readFile("public/llms.txt", "utf8");
    const instructions = await readFile("public/ai-instructions.html", "utf8");
    for (const document of [index, instructions, await llmsFull().text()]) {
      expect(document).toContain("Suede Agent Studio");
      expect(document).toContain("https://suedeai.app");
      expect(document).not.toContain("Suede AI Agent Studio");
    }
    expect(index).toContain("https://agents.suedeai.ai/.well-known/x402");
  });

  it("keeps the citation guide dates consistent in both sitemaps and its published page", async () => {
    const guide = await readFile("public/ai-instructions.html", "utf8");
    const standalone = await readFile("public/ai-instructions-sitemap.xml", "utf8");
    const published = sitemap().find(({ url }) => url === SITE_URL + "/ai-instructions");
    expect(published?.lastModified).toBe("2026-12-13");
    expect(guide).toContain(`"dateModified":"${published?.lastModified}"`);
    expect(standalone).toContain(`<lastmod>${published?.lastModified}</lastmod>`);
  });
});

describe("public example link integrity", () => {
  it("publishes a truthful LLM index for the illustrative example set", async () => {
    const content = await readFile(
      new URL("../public/llms.txt", import.meta.url),
      "utf8",
    );
    const examples = publicAgentData();
    const profileLines = content
      .split("\n")
      .filter((line) => line.startsWith("- ") && line.includes("/agent/"));

    expect(examples).toHaveLength(18);
    expect(profileLines).toHaveLength(examples.length);
    expect(content).toContain("deterministic illustrative examples");
    expect(content).toContain("They are not live x402 listings");
    expect(content).toContain("or evidence of settled transactions.");

    for (const { agent } of examples) {
      expect(content).toContain(
        `${SITE_URL}/agent/${encodeURIComponent(agent.id)}`,
      );
    }
  });

  it("suppresses unavailable Studio listings for every public example page", () => {
    const examples = publicAgentData();
    expect(examples).toHaveLength(18);
    for (const { agent } of examples) {
      expect(agent.x402Url).toBe("");
    }
  });

  it("lists illustrative agent pages in the sitemap without manufacturing an external CTA", () => {
    const examples = publicAgentData();
    const agentUrls = sitemap()
      .map((entry) => entry.url)
      .filter((url) => url.startsWith(`${SITE_URL}/agent/`));

    expect(agentUrls).toEqual(
      examples.map(({ agent }) => `${SITE_URL}/agent/${encodeURIComponent(agent.id)}`),
    );
    expect(examples.every(({ agent }) => agent.x402Url === "")).toBe(true);
  });

  it("labels illustrative profiles when no live listing is attached", async () => {
    const source = await readFile(
      new URL("../src/components/AgentDetailApp.tsx", import.meta.url),
      "utf8",
    );
    expect(source).toContain(
      "This illustrative profile has no",
    );
    expect(source).toContain("live x402 listing.");
  });
});
