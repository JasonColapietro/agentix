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
