---
name: blog-studio
description: Research, write, judge, fact-check and schedule one BurkyFlow blog post to a high bar. Use when asked to write a blog, run the blog pipeline, pick the next blog topic, or improve the blog automation.
---

# Blog Studio: one great post at a time

The goal is posts that a service business owner finds more useful than anything on page 1 of Google, and that AI answers want to quote. Not volume. Google's scaled content abuse policy targets many pages made mainly to rank, whoever or whatever writes them, so every post must add something the ranking pages do not.

Read `CLAUDE.md` (writing rules, blog rules, schedule) before starting. The stages below run in order; each one writes to the brief file so the work can be checked or resumed.

| Stage | Who | Cost |
|---|---|---|
| 1. Pick and check the phrase | orchestrator (you) | free |
| 2. Who ranks (SERP check) | you, OpenSEO `get_serp_results` | about 3 credits |
| 3. Numbers | you, OpenSEO `get_keyword_metrics`; Atta checks Semrush and Ahrefs free by hand | about 1 credit |
| 4. Read the competition | 1 subagent (web-fetch) | free |
| 5. Brief | you | free |
| 6. Two drafts | 2 writer subagents in parallel, different angles | tokens |
| 7. Blind judge | 1 subagent | tokens |
| 8. Merge, then fact-check | you, then 1 fact-check subagent with web access | tokens |
| 9. Lint gate | `npm run blog:lint -- <file>` | free |
| 10. Atta approves, schedule, PR | Atta decides; you prepare | free |

Ask before spending more than 50 OpenSEO credits on one post.

## 1. Pick and check the phrase

- Take the next row of `docs/blog-queue.md`.
- Reject it, and note why in the queue, if the phrase is already the primary of a page: a service `seoTitle`, an answering-service trade, a `Primary` row in `docs/keywords.md`, or the first `keywords` entry of another post. A blog on a page's phrase competes with that page.

## 2. Who ranks

Run `get_serp_results` (depth 10) for the phrase and one or two close variants. Read the domains, not only the numbers.

- **Go** when page 1 has small sites, agency blogs, forums or tutorials: a new, useful post can get in.
- **Change the phrase** when page 1 is all vendor homepages or product pages (commercial intent: the searcher wants to buy software, not read a guide) or all big brands (Wikipedia, HubSpot, Forbes, Salesforce). Look for a longer variant where small sites rank.
- Copy the People Also Ask questions into the brief. They become FAQs and H2s.

## 3. Numbers (three sources, keep it cheap)

- OpenSEO `get_keyword_metrics` for the phrase and 10 to 15 variants in one call. Pick the primary with the best volume to difficulty ratio that matches the post's intent; the others become secondaries.
- Free cross-check, done by Atta in his browser (both sites block automated browsers with a bot check, and their terms forbid scraping, so do not automate them). Put these two links in the brief:
  - Semrush Keyword Overview, free account, 10 lookups a day: `https://www.semrush.com/analytics/keywordoverview/?q=<phrase>&db=us`
  - Ahrefs free Keyword Difficulty checker: `https://ahrefs.com/keyword-difficulty/?country=us&input=<phrase>`
- When the sources disagree, trust stage 2 (who actually ranks) over any difficulty score.

## 4. Read the competition

Send one web-fetch subagent the 3 to 5 best ranking articles (skip vendor homepages and videos). Ask it for, per page: the H2 outline, word count, what it gets right, what is thin, wrong or out of date, and questions a service business owner would still have. Then a combined list: what every page covers (table stakes) and what none of them covers (the gap).

## 5. Brief: `docs/briefs/<slug>.md`

Use `brief-template.md` in this folder. The brief must name at least three **information gain** items: things the post has that the ranking pages do not. Good sources of gain, all allowed by the writing rules:

- BurkyFlow's own know-how from the site's content (services, catalogue, case studies page) and how the team actually builds systems.
- A checklist, decision table, or step order the reader can use today.
- A worked example with clearly labeled example numbers ("Say a shop gets 40 calls a week..."), never presented as a client result.
- A mistake the ranking pages make, explained.

## 6. Two drafts

Start two writer subagents in parallel, each with the full brief, `CLAUDE.md` writing rules and one existing good post as a style sample (`content/blog/ai-answering-service-for-small-business.md`). Give them different angles so the judge has a real choice:

- **Writer A, practitioner:** "how we would set this up for you, step by step."
- **Writer B, decision guide:** "what to ask, compare and watch out for before you buy or build."

Each returns a complete post file (front matter + body) with the primary phrase first in `keywords`. Two writers, not four: more drafts from the same model and brief come out nearly the same.

## 7. Blind judge

Start one judge subagent. Label the drafts X and Y in random order and do not say which angle is which. It scores each against `rubric.md` (10 criteria, 1 to 5 each) and returns: the scores, the winner, and the specific sections or lines from the loser that are better and should be merged in. A draft below 38 of 50 is sent back with the judge's notes instead of merged.

## 8. Merge, then fact-check

Merge the winner with the judge's picks yourself. Then start one fact-check subagent with web access. It lists every factual claim (product features, prices, laws, numbers, how a tool behaves), checks each against an official or primary source, and returns: confirmed with a source URL, wrong (with the fix), or unverifiable. Cut or soften every unverifiable claim. Add the source links to the post where a reader would want them.

## 9. Lint gate

`npm run blog:lint -- <file>` must print PASS. Read every warning and fix the ones that make the post better (unsourced numbers, long paragraphs, filler words). Then `npm run blog:schedule`.

## 10. Atta approves, then schedule

- Show Atta the title, search title, description, primary phrase with its volume, the judge's scores and the post text, and ask for an OK or changes. Nothing is dated or committed for publishing before he says yes.
- Date it on the next free 2nd or 4th Tuesday (see `content/BLOG_SCHEDULE.md`), unless Atta picks a date.
- Cover photo: next unused photo from the category pool in `content/photos.ts` (the build warns when a pool runs out).
- Commit the post and its brief on a feature branch, run the checks in `CLAUDE.md` "How changes go live", and open a PR. Atta decides when it merges.
- Move the queue row to Done and add the phrase to `docs/keywords.md`.

## Automated runs (the cloud scheduled task)

A cloud scheduled task runs this skill on the 1st and 15th of each month, so a finished post waits about a week for Atta before its Tuesday. In an automated run:

- Source: the next row of `docs/drafts-plan.md` that is not done, or the next CLEAR row of `docs/blog-queue.md` when the plan alternates to a new topic (the plan says which). Take only one post.
- Do every stage above with subagents, exactly as written. Never skip the who-ranks check, the blind judge or the fact-check, and never lower the 38/50 bar. If a draft fails twice, stop and say why in the PR description, with no post.
- Spend at most 50 OpenSEO credits.
- Commit only on a new branch named `blog/<slug>`: the post, its brief, any drafts it replaces (moved out of `content/drafts/`), and the queue or plan row marked done. Run `npm run blog:lint`, `npm run blog:schedule`, `npx tsc --noEmit -p .` and `npm run build` first.
- Open a pull request to `main`. Never merge it, never push to `main`. The PR description is Atta's review sheet: title, search title, description, primary phrase with volume and KD, who ranks, the judge's scores, the fact-check table, the publish date, and the free Semrush and Ahrefs check links.

## After publishing

Four to six weeks later, check Search Console for the post's queries. A post at positions 8 to 20 is worth a refresh (add the missing questions people search for), not a new post on the same phrase.
