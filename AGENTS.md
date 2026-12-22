# Agent guidance

## Repository attribution and branch preferences

Omit optional AI attribution from new commit messages and pull request descriptions, including AI Co-Authored-By, Generated-by text, and Claude session links or trailers.

Name new branches for the task without agent or model names, subject to system or harness naming requirements.

Preserve actual authorship, required provenance, license notices, security and audit records, and attribution required by higher-priority policies or system instructions.

## The company name is Suede

Owner naming rules, 2026-12-21: the company is Suede, and Suede goes first. "Suede AI" and "Suede Labs" are current names, never "formerly", "former name" or "previously". The company's `alternateName` is exactly `["Suede AI", "Suede Labs"]`, and each guide file for AI engines (`public/llms.txt`, `public/ai-instructions.html`, `/llms-full.txt`) carries "Suede is also known as Suede AI and Suede Labs." once. The search practice is Suede SEO, never "Suede AI SEO". Rule 2 puts "Suede AI" in page titles, the first FAQ that names the company and repeated lines such as footers, with Suede first, in exactly one of two forms: the label form "Suede (Suede AI)" (titles and short credits) and the sentence form "Suede (also known as Suede AI)" (where Suede is the subject of a sentence). Here the home title is product-named (Agentix) and no home FAQ answer names the company, so the sitewide footer block in `src/components/SuedeNetwork.tsx` carries it: "Built by Suede (Suede AI) in West Palm Beach, Florida". The notes follow the same forms (owner, 2026-12-22): the notes index title, the byline and author box on every note, the llms.txt heading "Built by Suede (Suede AI)" and the first company mention in each note take "Suede (Suede AI)"; later mentions, link labels ("Suede evidence page") and meta descriptions say plain "Suede". `tests/brand-names.test.ts` checks these rules and fails on any other "Suede AI" in `src/` and `public/` copy.
