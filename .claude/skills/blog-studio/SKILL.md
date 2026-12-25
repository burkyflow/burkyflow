---
name: blog-studio
description: Research, write, judge, fact-check and schedule one BurkyFlow blog post with the full team (a topic lead, 4 SEO experts, 4 writers, a judge, an editor, a fact-checker). Use when asked to write a blog, rewrite an existing post, run the blog pipeline, pick blog topics, or improve the blog automation.
---

# Blog Studio: the full team on every topic

Atta's rule (24 Dec 2026): **every blog topic gets the whole team**, and every post is written from zero. Never copy-edit an old post or draft, and never "quick fix" a post with one agent. Old text may be read for facts and links only.

The goal is posts that a service business owner finds more useful than anything on page 1 of Google, and that AI answers want to quote. Not volume: at most 2 new posts a month. Google's scaled content abuse policy targets pages made mainly to rank, so every post must add something the ranking pages do not.

Read `CLAUDE.md` (writing rules, blog rules, schedule) first.

## The team (one topic at a time)

| # | Role | What it returns |
|---|---|---|
| 0 | **Topic lead** (one per topic) | Owns the topic from start to PR: checks the phrase, writes the brief from the SEO reports, sends work back when it is weak, writes the review sheet |
| 1 | **SEO 1, keyword strategist** | OpenSEO `get_keyword_metrics` for the phrase and 10 to 15 variants: primary and secondaries, search intent, and a cannibalization check against every page and post on the site |
| 2 | **SEO 2, SERP and competitor analyst** | OpenSEO `get_serp_results` (depth 10), then reads the 3 to 5 best ranking articles: who ranks, their outlines, what is thin or wrong, People Also Ask, the gap |
| 3 | **SEO 3, on-page and links** | Title, search title and description options within the limits, the H2 plan, FAQ questions, internal links (service, industry, answering, case study and blog pages that exist) and outside sources |
| 4 | **SEO 4, AI search** | What AI answers (Google AI Overviews, ChatGPT, Perplexity) say and cite for the phrase, the passages a post needs to be quoted (short direct answers, definitions, tables), and entity facts to state clearly |
| 5-8 | **Writers A, B, C, D** (in parallel, each a different angle) | A complete post file each |
| 9 | **Judge** (blind) | Scores the 4 drafts on `rubric.md`, picks the winner, lists the best parts of the others to graft in |
| 10 | **Editor** | Merges the winner and the grafts, applies SEO 3's on-page plan and SEO 4's quotable passages, runs the lint until PASS |
| 10b | **Voice pass** | Applies `.claude/skills/humanizer/SKILL.md` (adapted blader/humanizer: its BurkyFlow rules come first) to remove AI tells without changing any fact; runs the lint until PASS |
| 11 | **Fact-checker** (web access) | Checks every claim, and that the voice pass added or changed no fact, against an official or primary source; returns confirmed (with URL), wrong (with fix) or unverifiable |

The 4 SEO experts run in parallel; the 4 writers run in parallel. Run the team with the Workflow tool (or the Agent tool), never one agent doing several roles.

Writer angles (different angles are what make 4 drafts worth judging):

- **A, practitioner:** "how we would set this up for you, step by step."
- **B, decision guide:** "what to ask, compare and watch out for before you buy or build."
- **C, numbers:** a worked example with clearly labeled example numbers ("Say a shop gets 40 calls a week..."), never presented as a client result, plus a cost or time table.
- **D, mistakes:** the mistakes owners and the ranking pages make, and a checklist to avoid them.

## Steps

1. **Lead picks and checks the phrase.** Reject a phrase that is already the primary of a page (a service `seoTitle`, an answering-service trade, a `Primary` row in `docs/keywords.md`, or another post's first `keywords` entry). The searcher must be someone who could hire BurkyFlow (an owner or manager), not a consumer.
2. **SEO team, in parallel.** If SEO 2 finds page 1 is all vendor homepages or big brands (Wikipedia, HubSpot, Forbes), the lead changes the phrase to a longer variant where small sites rank, or drops the topic. Trust who ranks over any difficulty score.
3. **Lead writes the brief** in `docs/briefs/<slug>.md` from `brief-template.md` and the 4 reports. It must name at least three **information gain** items (things no ranking page has): BurkyFlow's own know-how from the site's content, a checklist or decision table, a labeled worked example, a mistake the ranking pages make.
4. **4 writers, in parallel.** Each gets the full brief, the writing rules in `CLAUDE.md`, and a style sample (`content/blog/what-is-gohighlevel.md`). Each returns a full post file with the primary phrase first in `keywords`.
5. **Blind judge.** Label the drafts W, X, Y, Z in shuffled order without naming angles. Score each on `rubric.md`. The winner must score 40/50 or more; if none does, the lead sends the 2 best back to their writers once with the judge's notes. If it still fails, stop: no post.
6. **Editor merges**, then `npm run blog:lint -- <file>` must print PASS.
6b. **Voice pass.** A separate agent applies the humanizer skill to the merged post: staged openers, not-X-but-Y, one-line closers, forced triads, "serves as", empty -ing tails, filler. Light edit, never new facts, then the lint again (it flags these tells and errors at 4 or more).
7. **Fact-checker.** Cut or soften anything unverifiable; add source links where a reader wants them. Then the lint again.
8. **Lead's review sheet for Atta:** title, search title, description, primary phrase with volume and difficulty, who ranks, the 4 judge scores, what the fact-check changed, the lint result, and "Semrush check pending: Atta, ask Claude in the app" with the phrases. (Semrush needs Atta's login: Claude checks it in his Chrome when he asks. Never automate Ahrefs or Semrush outside his browser.)
9. **Atta approves.** Nothing is dated, merged or published without his OK.

Ask Atta before spending more than 50 OpenSEO credits on one topic.

## New posts

- Topics come from `docs/topic-map.md` (the SEO team's plan for the whole blog), then `docs/blog-queue.md`.
- Date a new post on the next free 2nd or 4th Tuesday (see `content/BLOG_SCHEDULE.md`), unless Atta picks a date; `npm run blog:schedule` must pass.
- Cover photo: the next unused photo from the category pool in `content/photos.ts`.

## Rewriting a live post

- Same team, written from zero. Keep the `slug` and the original `date` so the web address and its Google history stay; set `updated` to the rewrite day.
- If the topic map merges two posts, the weaker address gets a permanent redirect in `next.config.mjs` to the stronger one, and the weaker file is deleted.
- Rewrites do not count toward the 2 new posts a month.

## Automated runs (the cloud scheduled task)

A cloud scheduled task runs this skill on the 1st and 15th of each month (10 AM PKT), so a finished post waits about a week for Atta before its Tuesday.

- Take the next new-post topic in `docs/topic-map.md`. One topic per run.
- Run the full team with subagents exactly as above. Never skip a role, never lower the bar.
- Spend at most 50 OpenSEO credits.
- Commit only on a new branch `blog/<slug>`: the post, its brief, and the topic-map row marked done. Run `npm run blog:lint`, `npm run blog:schedule`, `npx tsc --noEmit -p .` and `npm run build` first.
- Open a pull request to `main` with the review sheet as its description. Never merge, never push to `main`.

## After publishing

Four to six weeks later, check Search Console for the post's queries. A post at positions 8 to 20 is worth a refresh by the same team (add the missing questions people search for), not a new post on the same phrase.
