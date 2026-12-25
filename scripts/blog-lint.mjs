// Quality gate for blog posts. Checks the rules in CLAUDE.md and the Blog Studio skill
// (.claude/skills/blog-studio/SKILL.md) that a script can check without judgment:
// search title and description length, where the primary phrase appears, keyword
// stuffing, em dashes, AI filler words, brand terms, British spelling, unsourced
// numbers, internal links that point at real pages, FAQs, readability, and
// cannibalization against other posts.
//
//   npm run blog:lint -- content/blog/my-post.md        one or more files
//   npm run blog:lint -- --all                           every post (report only)
//
// The primary phrase is the first entry of the front matter `keywords` list.
// Exit code 1 when a checked file has an error. Warnings never fail the run.
import matter from "gray-matter";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, basename, resolve } from "node:path";

const DIRS = ["content/posts", "content/blog"];
const CATEGORIES = ["AI Agents & n8n", "Missed Calls", "CRM & Reactivation", "Search Visibility", "Dealership and Auto Finance", "Workflow Automation"];
const SUFFIX = " | BurkyFlow";

// Words and phrases that make a post read as machine-written filler.
const FILLER = [
  "delve", "leverage", "leveraging", "seamless", "seamlessly", "unlock", "unlocking", "game-changer", "game changer",
  "revolutionize", "revolutionise", "robust", "cutting-edge", "in today's fast-paced", "fast-paced world",
  "navigate the complexities", "ever-evolving", "ever-changing landscape", "digital landscape", "elevate your",
  "empower", "empowering", "harness the power", "unleash", "supercharge", "it's important to note", "it is important to note",
  "in conclusion", "tapestry", "testament to", "in the realm of", "look no further", "synergy", "paradigm",
  "embark", "holistic", "plethora", "myriad", "crucial role", "pivotal", "at the end of the day",
  "whether you're a", "take your business to the next level", "unified engine", "heavy lifting",
];
// The service name and product wording the site has settled on.
const BRAND = [[/\bAI Voice Receptionist\b/g, 'say "AI Receptionist"']];
// Allowed only when the post is about the wording itself (for example, scam calls or compliance).
const BRAND_WARN = [[/\bextended warrant(y|ies)\b/gi, 'describe the product as a "vehicle service contract"; keep this term only where the post discusses the wording itself']];
const BRITISH = /\b(optimis(e|ed|es|ing|ation)|organis(e|ed|es|ing|ation)|colour|behaviour|centre|favour|analys(e|ed|es|ing)|prioritis(e|ed|es|ing)|licence|travelled|cancelled)\b/gi;

const read = (f) => readFileSync(f, "utf8");
const listPosts = () => DIRS.flatMap((d) => (existsSync(d) ? readdirSync(d).filter((f) => /\.mdx?$/.test(f)).map((f) => join(d, f)) : []));

// Pages a post may link to.
function knownPaths() {
  const paths = new Set(["/", "/contact", "/about", "/missed-calls", "/services", "/industries", "/blog", "/bundles", "/case-studies", "/answering-service", "/privacy", "/terms", "/refund-policy"]);
  const add = (file, prefix) => {
    if (!existsSync(file)) return;
    for (const m of read(file).matchAll(/slug:\s*"([^"]+)"/g)) paths.add(`${prefix}/${m[1]}`);
  };
  add("content/services.ts", "/services");
  add("content/industries.ts", "/industries");
  add("content/answering.ts", "/answering-service");
  add("content/case-studies.ts", "/case-studies");
  add("content/catalogue.ts", "/bundles");
  for (const f of listPosts()) {
    const { data } = matter(read(f));
    const p = `/blog/${String(data.slug || basename(f).replace(/\.mdx?$/, "")).trim()}`;
    paths.add(p);
    postDates.set(p, isoDay(data.date));
  }
  return paths;
}
const postDates = new Map();
const isoDay = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "").slice(0, 10));

const words = (t) => t.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
const syllables = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const m = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
};
const countPhrase = (text, phrase) => {
  if (!phrase) return 0;
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s-]+");
  return (text.match(new RegExp(`\\b${esc}\\b`, "gi")) || []).length;
};

// Markdown body to plain prose: no front matter, code, HTML, link targets or heading marks.
function prose(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s*\|.*\|\s*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/[*_`>|]/g, " ");
}

function lint(file, all) {
  const errors = [];
  const warns = [];
  const raw = read(file);
  const { data, content } = matter(raw);
  const slug = String(data.slug || basename(file).replace(/\.mdx?$/, "")).trim();
  const kw = Array.isArray(data.keywords) ? data.keywords.map(String) : [];
  const primary = (kw[0] || "").trim().toLowerCase();
  const description = String(data.description || data.metaDescription || data.excerpt || "");
  const title = String(data.title || "");
  const seoTitle = String(data.seoTitle || title);
  const text = prose(content);
  const body = words(text);
  const paragraphs = content.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !/^(#|[-*] |\d+\. |\||<|```)/.test(p));
  const firstPara = prose(paragraphs[0] || "");
  const h2s = [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]);

  // Front matter
  for (const k of ["title", "date", "slug", "category"]) if (!data[k]) errors.push(`front matter: missing ${k}`);
  if (!description) errors.push("front matter: missing description");
  if (data.category && !CATEGORIES.includes(data.category)) errors.push(`category "${data.category}" is not a topic label (${CATEGORIES.join(", ")})`);
  if (!primary) errors.push("front matter: `keywords` must list the primary phrase first");
  if (!Array.isArray(data.tags) || !data.tags.length) warns.push("front matter: no tags");

  // Search title and description
  const shown = (seoTitle + SUFFIX).length;
  if (shown > 60) errors.push(`search title is ${shown} characters with "${SUFFIX}" (max 60): "${seoTitle}"`);
  if (description.length < 120 || description.length > 165) errors.push(`description is ${description.length} characters (aim for about 150, 120 to 165)`);

  // Primary phrase placement and stuffing
  if (primary) {
    if (!countPhrase(seoTitle, primary) && !countPhrase(title, primary)) errors.push(`primary phrase "${primary}" is not in the title or search title`);
    if (!countPhrase(description, primary)) errors.push(`primary phrase is not in the description`);
    if (!countPhrase(firstPara, primary)) errors.push(`primary phrase is not in the first paragraph`);
    if (!h2s.some((h) => countPhrase(h, primary))) warns.push(`primary phrase is in no H2`);
    const n = countPhrase(text, primary);
    const density = (n * primary.split(/\s+/).length * 100) / Math.max(1, body.length);
    if (n > 8 || density > 1.5) errors.push(`primary phrase used ${n} times (${density.toFixed(1)}% of words): reads as keyword stuffing, keep it to 3 to 8`);
    if (n < 3) warns.push(`primary phrase used only ${n} times`);
  }

  // Length
  if (body.length < 600) errors.push(`only ${body.length} words (minimum 600)`);
  else if (body.length > 1900) warns.push(`${body.length} words: long posts need to earn every section (target from the brief)`);

  // Writing rules
  const dashes = (raw.match(/[\u2014\u2013]/g) || []).length;
  if (dashes) errors.push(`${dashes} em or en dash(es): use a comma, colon, period or parentheses`);
  for (const [re, fix] of BRAND) {
    const hits = raw.match(re);
    if (hits) errors.push(`"${hits[0]}" found ${hits.length} time(s): ${fix}`);
  }
  for (const [re, fix] of BRAND_WARN) {
    const hits = raw.match(re);
    if (hits) warns.push(`"${hits[0]}" found ${hits.length} time(s): ${fix}`);
  }
  const brit = [...new Set((raw.match(BRITISH) || []).map((w) => w.toLowerCase()))];
  if (brit.length) errors.push(`British spelling: ${brit.join(", ")}`);
  const lower = raw.toLowerCase();
  const filler = FILLER.filter((f) => lower.includes(f));
  if (filler.length >= 4) errors.push(`AI filler words: ${filler.join(", ")}`);
  else if (filler.length) warns.push(`filler words to cut: ${filler.join(", ")}`);
  // Invisible characters (zero-width, direction marks, soft hyphens, BOM, tag characters).
  const hidden = (raw.match(/[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]|[\u{E0000}-\u{E007F}]/gu) || []).length;
  if (hidden) errors.push(`${hidden} invisible character(s) (zero-width, direction mark, BOM or similar): delete them`);
  // Hyphens used as dashes in prose (" - " or "--"), outside lists, tables, code and HTML.
  const dashLines = content
    .replace(/```[\s\S]*?```/g, "")
    .split("\n")
    .filter((l) => !/^\s*([-*+] |\||<|#|---)/.test(l) && /\S\s(?:--?)\s\S|\w--\w/.test(l.replace(/`[^`]*`/g, "")));
  if (dashLines.length) errors.push(`${dashLines.length} line(s) use " - " or "--" as a dash: use a comma, colon, period or parentheses`);
  // Sentence-level AI tells (see .claude/skills/humanizer/SKILL.md).
  const TELLS = [
    [/\bnot (just|only|merely|simply) [^.?!]{1,60}?,? but\b/gi, "not just X, but Y"],
    [/\bit'?s not (about )?[^.?!]{1,40}\. it'?s\b/gi, "it's not X. It's Y"],
    [/\bhere'?s the (thing|kicker|catch|truth)\b/gi, "here's the thing"],
    [/\blet'?s (dive|dig) in\b/gi, "let's dive in"],
    [/\blet that sink in\b/gi, "let that sink in"],
    [/\b(that'?s|this is) the real (win|story|lesson)\b/gi, "that's the real win"],
    [/\bat its core\b/gi, "at its core"],
    [/\b(serves|stands) as (a|an|the)\b/gi, "serves as / stands as (use is)"],
    [/,\s(highlighting|underscoring|showcasing|reflecting|symbolizing)\b/gi, ", highlighting/underscoring..."],
    [/\b(great question|i hope this helps|happy to help|feel free to reach out)\b/gi, "chatbot leftovers"],
    [/\b(experts|studies|research) (say|says|show|shows|suggest|suggests)\b(?![^.]*\]\()/gi, "experts say (name the source)"],
  ];
  const tells = TELLS.map(([re, label]) => [label, (text.match(re) || []).length]).filter(([, n]) => n);
  const tellCount = tells.reduce((a, [, n]) => a + n, 0);
  if (tellCount >= 4) errors.push(`AI sentence tells (${tellCount}): ${tells.map(([l, n]) => `${l} x${n}`).join(", ")}; run the humanizer voice pass`);
  else if (tellCount) warns.push(`AI sentence tells to fix: ${tells.map(([l, n]) => `${l} x${n}`).join(", ")}`);

  // Numbers that need a source: percentages, money, multipliers, "X out of Y".
  const sentences = content.replace(/^#.*$/gm, "").split(/(?<=[.!?])\s+/);
  const unsourced = sentences.filter((s) => /(\d+(\.\d+)?\s?%|\d+\s?percent|\$\s?\d|\d+x\b|\d+ times (more|less|faster)|\d+ out of \d+|\d+ in \d+ )/i.test(s) && !/\]\(https?:\/\//.test(s));
  if (unsourced.length) warns.push(`${unsourced.length} sentence(s) with a number and no source link (fact-check them, add a source or cut):\n        - ${unsourced.slice(0, 6).map((s) => prose(s).replace(/\s+/g, " ").trim().slice(0, 110)).join("\n        - ")}`);

  // Links
  const known = knownPaths();
  const internal = [...content.matchAll(/\]\((\/[^)\s#?]*)[^)]*\)/g)].map((m) => m[1].replace(/\/$/, "") || "/");
  const broken = internal.filter((p) => !known.has(p));
  if (broken.length) errors.push(`internal link(s) to pages that do not exist: ${[...new Set(broken)].join(", ")}`);
  const ownDate = isoDay(data.date);
  const early = [...new Set(internal.filter((p) => postDates.has(p) && postDates.get(p) > ownDate))];
  if (early.length) errors.push(`links to post(s) published after this one (the link would 404 until then): ${early.map((p) => `${p} (${postDates.get(p)})`).join(", ")}`);
  if (internal.length < 2) errors.push(`only ${internal.length} internal link(s): link the service page and /contact at least`);
  if (!internal.includes("/contact")) warns.push("no link to /contact");
  const external = [...content.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
  if (!external.length) warns.push("no outside source cited: a post with real sources is more useful and more citable");

  // FAQs
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  if (faqs.length < 3) warns.push(`${faqs.length} FAQs (3 to 5 helps the FAQ rich result and AI answers)`);
  for (const f of faqs) {
    const n = words(String(f.answer || f.a || "")).length;
    if (n < 20 || n > 90) warns.push(`FAQ answer of ${n} words (keep 20 to 90): "${String(f.question || f.q).slice(0, 60)}"`);
  }

  // Readability
  const sent = text.split(/(?<=[.!?])\s+/).filter((s) => words(s).length > 2);
  const sylls = body.reduce((a, w) => a + syllables(w), 0);
  const flesch = 206.835 - 1.015 * (body.length / Math.max(1, sent.length)) - 84.6 * (sylls / Math.max(1, body.length));
  if (flesch < 45) warns.push(`hard to read (Flesch ${flesch.toFixed(0)}, aim for 50+): shorter sentences, plainer words`);
  const longSent = sent.filter((s) => words(s).length > 32).length;
  if (longSent) warns.push(`${longSent} sentence(s) over 32 words`);
  const longPara = paragraphs.filter((p) => words(prose(p)).length > 90).length;
  if (longPara) warns.push(`${longPara} paragraph(s) over 90 words: split them`);
  if (h2s.length < 3) warns.push(`only ${h2s.length} H2 sections`);

  // Cannibalization: another post already targets the same primary phrase.
  if (primary && !all) {
    for (const other of listPosts()) {
      if (resolve(other) === resolve(file)) continue;
      const d = matter(read(other)).data;
      const otherPrimary = Array.isArray(d.keywords) && d.keywords[0] ? String(d.keywords[0]).toLowerCase().trim() : "";
      if (otherPrimary === primary) errors.push(`${other} already targets "${primary}"`);
    }
  }

  return { file, slug, words: body.length, flesch: Math.round(flesch), errors, warns };
}

const args = process.argv.slice(2);
const all = args.includes("--all");
const files = all ? listPosts() : args.filter((a) => !a.startsWith("--"));
if (!files.length) {
  console.log("Usage: npm run blog:lint -- <post file> [...]   or   npm run blog:lint -- --all");
  process.exit(0);
}

let failed = 0;
const results = files.map((f) => lint(f, all));
if (all) {
  console.log("errors  warns  words  flesch  file");
  for (const r of results.sort((a, b) => b.errors.length - a.errors.length)) {
    console.log(`${String(r.errors.length).padStart(6)}  ${String(r.warns.length).padStart(5)}  ${String(r.words).padStart(5)}  ${String(r.flesch).padStart(6)}  ${r.file}`);
  }
  console.log(`\n${results.filter((r) => r.errors.length).length} of ${results.length} posts have errors (report only, --all never fails).`);
  process.exit(0);
}
for (const r of results) {
  console.log(`\n${r.file}  (${r.words} words, Flesch ${r.flesch})`);
  for (const e of r.errors) console.log(`  ERROR  ${e}`);
  for (const w of r.warns) console.log(`  warn   ${w}`);
  if (!r.errors.length) console.log("  PASS");
  else failed++;
}
process.exit(failed ? 1 : 0);
