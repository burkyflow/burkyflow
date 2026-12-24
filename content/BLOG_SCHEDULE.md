# Blog publishing schedule

Atta's decision, 24 Dec 2026: **two high-quality posts a month**, not volume.

- Every post goes through the Blog Studio pipeline (`.claude/skills/blog-studio/SKILL.md`) and must pass `npm run blog:lint`.
- Dates: **the 2nd and 4th Tuesday of each month** (research, 24 Dec 2026: publish day does not affect SEO; Tuesday is LinkedIn's strongest free day in our social calendar, and these Tuesdays never follow a Monday holiday). A Monday is allowed when Atta picks one (the first post is Mon 4 Jan 2027). At most 2 in a calendar month, at least 10 days apart, never two on one date.
- 2027 dates: Jan 4 (Mon), Jan 26, Feb 9, Feb 23, Mar 9, Mar 23, Apr 13, Apr 27, May 11, May 25, Jun 8, Jun 22, Jul 13, Jul 27. November and December: one post each (Thanksgiving week and Christmas week are skipped).
- Share each post on LinkedIn and the other socials through GHL Social Planner at **2:00 PM ET on the publish day**, in place of that day's normal Tuesday post. The post itself goes live at the 00:15 UTC build the night before.
- The n8n "Burky blog Automation" (Wednesday posts, pushed straight to `main`) was unpublished on 24 Dec 2026 and is retired. Blog Studio replaces it.
- Pre-written posts that aren't scheduled live in `content/drafts/`. The site doesn't read that folder, so nothing in it is published. A draft goes live only after it has been brought up to the Blog Studio bar and given a date.
- A post dated after today stays out of the list, sitemap and feed until a build on or after its date. The daily rebuild workflow makes that happen on the day.
- `npm run blog:schedule` lists upcoming posts and fails if any rule above is broken. Run it before committing a dated post.
