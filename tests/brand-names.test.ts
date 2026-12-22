import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GET as llmsFull } from "@/app/llms-full.txt/route";

// Owner naming rules, 2026-12-21. The company is Suede; Suede AI and Suede
// Labs are current names. The company's alternateName holds exactly those two,
// each guide file for AI engines carries the name line once, and no page calls
// either name "former" or uses "Suede AI SEO" (the search practice is Suede SEO).
const NAME_LINE = "Suede is also known as Suede AI and Suede Labs.";
const TEXT_FILE = /\.(tsx?|css|html|txt|xml|js|json|md)$/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return files(path);
    return TEXT_FILE.test(entry) ? [path] : [];
  });
}

const PUBLIC_SOURCES = [...files("src"), ...files("public")].map((path) => ({
  path,
  text: readFileSync(path, "utf8"),
}));

const count = (text: string, needle: string) => text.split(needle).length - 1;

describe("Suede naming rules", () => {
  it("lists exactly Suede AI and Suede Labs as the company's alternate names", () => {
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    const lists = [...layout.matchAll(/alternateName:\s*(\[[^\]]*\])/g)].map((m) => JSON.parse(m[1]) as string[]);
    const company = lists.filter((list) => list.some((name) => /^Suede (AI|Labs)/.test(name)));
    expect(company).toEqual([["Suede AI", "Suede Labs"]]);
  });

  it("carries the name line exactly once in each guide file for AI engines", async () => {
    const guides = {
      "public/llms.txt": readFileSync("public/llms.txt", "utf8"),
      "public/ai-instructions.html": readFileSync("public/ai-instructions.html", "utf8"),
      "llms-full.txt": await llmsFull().text(),
    };
    for (const [name, text] of Object.entries(guides)) expect(count(text, NAME_LINE), name).toBe(1);
  });

  it("never uses Suede AI SEO or Suede Labs AI", () => {
    for (const { path, text } of PUBLIC_SOURCES) {
      expect(text, path).not.toContain("Suede AI SEO");
      expect(text, path).not.toContain("Suede Labs AI");
    }
  });

  // Owner naming rule 2, 2026-12-21: "Suede AI is a current name. Use it in
  // page titles, the first FAQ and repeated lines such as footers." Suede goes
  // first, as "Suede (Suede AI)" or "Suede (also known as Suede AI)". The home
  // title is product-named (Agentix) and no home FAQ answer names the company,
  // so the sitewide footer block carries it.
  it("credits the company in the sitewide footer as Suede (Suede AI), once", () => {
    const footer = readFileSync("src/components/SuedeNetwork.tsx", "utf8");
    expect(footer).toContain(">Built by Suede (Suede AI) in West Palm Beach, Florida</p>");
    expect(count(footer, "(Suede AI)")).toBe(1);
    expect(readFileSync("src/components/SiteFooter.tsx", "utf8")).toContain("<SuedeNetwork />");
  });

  // Everywhere else in page copy, Suede AI appears only in those two forms:
  // the first company mention in each note, the note byline and author box,
  // the notes index title and the llms.txt heading take "Suede (Suede AI)", and
  // later mentions say plain "Suede". Exempt: the name line, alternateName,
  // keyword lists, code comments and the product name "Suede AI Agent Studio".
  it("uses Suede AI in page copy only in the two rule 2 forms", () => {
    const hits: string[] = [];
    for (const { path, text } of PUBLIC_SOURCES) {
      text.split("\n").forEach((raw, i) => {
        const trimmed = raw.trim();
        if (/^(\*|\/\/|\/\*)/.test(trimmed) || /alternateName|keywords|BRAND_KEYWORDS/i.test(raw)) return;
        const line = raw
          .split(NAME_LINE).join("")
          .split("Suede (also known as Suede AI)").join("")
          .split("Suede (Suede AI)").join("")
          .split("Suede AI Agent Studio").join("");
        if (line.includes("Suede AI")) hits.push(`${path}:${i + 1}`);
      });
    }
    expect(hits).toEqual([]);
  });

  it("puts the label form in the notes title, byline, author box and llms.txt heading", () => {
    expect(readFileSync("src/lib/notes.ts", "utf8")).toContain('title: "Agent Grading Notes From Suede (Suede AI) in West Palm Beach"');
    expect(readFileSync("src/app/notes/[slug]/page.tsx", "utf8")).toContain("Suede (Suede AI), West Palm Beach, Florida · <time");
    expect(readFileSync("src/components/NoteBody.tsx", "utf8")).toContain("Founder and CEO, Suede (Suede AI),");
    expect(readFileSync("public/llms.txt", "utf8")).toContain("\n## Built by Suede (Suede AI)\n");
  });

  it("never calls Suede AI or Suede Labs a former name", () => {
    // Find the keyword, then inspect a short window around it (no whole-file
    // backtracking regex).
    const keyword = /formerly|former names?|previously|once known as/gi;
    for (const { path, text } of PUBLIC_SOURCES) {
      for (const match of text.matchAll(keyword)) {
        const start = Math.max(0, match.index - 160);
        const window = text.slice(start, match.index + match[0].length + 160);
        expect(window, `${path}: ${window}`).not.toMatch(/Suede (AI|Labs)/);
      }
    }
  });
});
