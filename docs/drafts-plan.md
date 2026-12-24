# Drafts rework plan, 24 Dec 2026

Plan for the 31 old drafts in `content/drafts/`. Atta's choices: merge duplicates first, then rebuild the best ones through Blog Studio (`.claude/skills/blog-studio/SKILL.md`) at **2 posts a month in total**. New topics share those slots.

**Result:** 31 drafts become **14 posts**. 9 merge groups, 4 drafts kept on their own, 1 extra post split out of the ROI draft, and 5 drafts dropped (a useful section of each goes into a published post or a page instead).

Volumes and difficulty (KD) are US, from one OpenSEO `get_keyword_metrics` call on 24 Dec 2026. "–" means OpenSEO has no data (under about 10 searches a month). Atta checks each primary on Semrush and Ahrefs free during stage 3, as the skill says.

## What the drafts have in common

- **Primary phrase mismatch.** In the 5 drafts linted, the first `keywords` entry is not in the title, search title, description or first paragraph (for example "gohighlevel pricing", "speed to lead", "soft pull pre-approval"). The lint fails all of them.
- **No sources.** All 31 drafts have 0 outside links. Every rebuilt post needs stage 8 fact-check sources.
- **Thin.** 625 to 735 words by the lint count. Long sentences in most.
- **Same skeleton.** Almost every draft ends with "What to measure" and "Compliance" H2s. The rebuilt posts should get their H2s from People Also Ask (stage 2), not this template.
- **Old dates.** Front matter dates are from the old Wednesday schedule. Ignore them. Stage 10 picks the date.

## Two warnings about search intent

1. **Consumer phrases are the wrong audience.** "auto loan pre approval" (49,500, KD 26), "car dealership bad credit" (14,800, KD 0) and "car loan pre qualification" (2,900) are searched by car buyers, and page 1 is lenders and dealers. A car buyer cannot hire BurkyFlow. `docs/keywords.md` marks these rows "Done", but those drafts were never published. Change those rows to "not targeted: consumer intent".
2. **Dealer-to-dealer phrases have small volume** (30 to 140 a month). That is normal for B2B. They are still worth writing: KD is 0 to 17, the searchers are the people BurkyFlow sells to, and every post can be linked from LinkedIn and email outreach to dealers.

## 1. Merge groups

| Group | Drafts combined | Why |
|---|---|---|
| M1 F&I products | `stack-the-recovery-every-declined-fi-product`, `declined-in-fi-is-not-not-interested`, `gap-coverage-nobody-remarkets` | Clash group 1. Same reader, same funnel. GAP becomes one row and one H2. |
| M2 F&I PVR and ROI | `fi-recovery-highest-margin-automation`, `revenue-recovered-per-100-deliveries`, ROI half of `roi-math-that-sells-itself-tcpa-fdcpa` | Clash group 2 (F&I gross per unit). All three do the same math. |
| M3 Equity mining | `payoff-vs-value-gap-as-a-trigger`, `equity-plus-high-rate-refinance-lead` | Clash groups 6 and 8. One trigger, one post. |
| M4 Pre-qualification | `soft-pre-approval-funnels`, `pre-qualification-text-fills-pipeline-overnight` | Clash group 3. The text is one step of the funnel. |
| M5 Special finance | `subprime-auto-financing-without-the-stigma`, `buy-here-pay-here-reactivation`, `delinquency-prevention-as-a-product` | Same dealer (special finance and BHPH). Delinquency reminders become one H2. |
| M6 BDC metrics | `appointment-conversion-vs-overall-conversion`, `counting-bookings-honestly`, `dashboard-a-principal-actually-reads` | Clash group 4. Three posts about one dashboard. |
| M7 BDC lead follow-up | `five-minute-rule-lead-to-human`, `no-i-havent-is-the-hottest-lead` | Both are about the first hour of a dealer lead. Fixes the "speed to lead" clash (group 11). |
| M8 Lifecycle retention | `warranty-expiring-is-a-financial-event`, `ownership-anniversary-finance-check-ins` | Both are dated ownership triggers. Half of clash group 9. |
| M9 GoHighLevel pricing | `ghl-bills-per-action-real-cost-breakdown`, `they-bill-us-ten-dollars-at-a-time` | Clash group 5. One is the breakdown, the other is how to explain it. |

**Kept on their own:** `lease-maturity-90-day-finance-window`, `reading-the-dms-crm-is-the-whole-game`, `human-in-the-loop-by-design`, `hvac-install-financing-same-fi-logic`. **Split out:** the TCPA and FDCPA half of `roi-math-that-sells-itself-tcpa-fdcpa` becomes its own post.

### Drops (fold a section into a published post or page instead)

| Draft | Already covered by | Fold this into it |
|---|---|---|
| `repair-financing-at-the-service-desk` | Published `declined-repair-is-a-financing-lead` (primary "car repair financing") | "Where financing belongs in the conversation": put the payment line in the estimate, as an H2 |
| `service-contract-not-warranty-compliance-line` | Published `legitimate-vehicle-service-contract-call` | "The rules for every message" (say "service contract", never "warranty"), as a short H2 or checklist |
| `sell-the-system-not-the-software` | `/services/done-for-you` (seoTitle "Done-For-You AI Automation Service") and queue #19 | "The question to ask any vendor" goes into queue #19 (AI receptionist software vs a managed service) or the done-for-you page FAQ |
| `one-time-job-to-recurring-membership` | Published `hvac-install-base-is-a-service-drive` ("HVAC maintenance agreements") | "The moments to offer it" and "Designing the plan", as one H2 |
| `fire-on-first-yes-second-yes-or-no` | Scheduled `one-engine-many-funnels` (26 Dec, "trigger based marketing system") | "Rules that keep timing honest", as an H2. "automation trigger timing" has no search data. |

## 2. The 14 posts

| ID | Working title | Primary (vol / KD) | Secondaries | Category | Source drafts | Information gain |
|---|---|---|---|---|---|---|
| M9 | GoHighLevel Pricing: What a Running Account Really Costs Each Month | gohighlevel pricing (5,400 / 12) | gohighlevel cost (390 / 12), highlevel pricing (480 / 16), gohighlevel usage costs (–) | CRM & Reactivation | ghl-bills-per-action, they-bill-us-ten-dollars | Plan price plus a labeled example usage bill for one location (texts, calls, AI minutes, email, numbers), the wallet top-up pattern explained, and a three-line quote an owner can ask for. Sourced from HighLevel's pricing and help pages. |
| M1 | F&I Products Explained: Why Each Gets Declined and When to Offer It Again | f&i products (140 / 9) | f&i menu (110 / 0), gap insurance dealership (320 / 8), can you add gap insurance after purchase (90 / 7), declined f&i products (–) | Dealership and Auto Finance | stack-the-recovery, declined-in-fi, gap-coverage | One table: each product (service contract, GAP, tire and wheel, prepaid maintenance, appearance, key) by why it gets declined at delivery, the dated event that makes it relevant again, and who should not be re-offered. |
| M3 | Equity Mining for Dealers: Find Trade and Refinance Customers in Your Own Files | equity mining (90 / 0) | equity mining automotive (30 / 0), payoff vs value (–), auto loan refinance leads (–) | Dealership and Auto Finance | payoff-vs-value-gap, equity-plus-high-rate | Four equity states with "the trigger is the change, not the state", plus a table pairing equity with a second signal (high rate = refinance, big repair estimate = trade, lease end = re-lease). A monthly rebuild recipe from DMS fields. |
| L | Lease Maturity: How Dealers Work the Last 120 Days of a Lease | lease maturity (90 / 17) | lease end marketing (–), lease retention (10), lease buyout (to check) | Dealership and Auto Finance | lease-maturity-90-day-finance-window | Day 120/90/60/30 timeline with an option table (return, buy out, re-lease, finance) showing who keeps the customer in each, and pre-inspection and mileage as message triggers. |
| M5 | Special Finance Leads: The Subprime and BHPH Customers Already in Your DMS | special finance leads (70 / 7) | subprime auto leads (50 / 0), buy here pay here marketing (–), auto loan payment reminders (–) | Dealership and Auto Finance | subprime-auto-financing, buy-here-pay-here-reactivation, delinquency-prevention | A wording swap table ("guaranteed approval" and what to say instead, with the FTC and CFPB advertising principles cited), the BHPH segments in the DMS (paid off, near payoff, past customers), and a reminder sequence before the due date. |
| D | DMS Integration: What Dealership Automation Needs to Read and Write | dms integration (70 / 0) | car dealership dms (110 / 35), dms crm integration (–) | Dealership and Auto Finance | reading-the-dms-crm-is-the-whole-game | The 12 fields that decide results (deal date, rate, term, payoff, products sold and declined, RO history...), read access vs write-back, how the big DMS vendors' certified access programs work (fact-check), and 6 questions to ask a vendor. |
| M7 | Car Dealership Lead Follow-Up: The First Five Minutes and the Question That Finds Hot Leads | car dealership lead follow up (–, to check) | speed to lead automotive (–), bdc follow up script (–), car sales follow up text (10) | Dealership and Auto Finance | five-minute-rule, no-i-havent | Measure response as the first contact from a person, not the auto-text. A reply sorting table where "No, I haven't" goes to a person now. A Saturday 7 p.m. routing plan. Leave "speed to lead" as the primary of queue #15. |
| M6 | BDC Metrics That Tell the Truth: Appointment Set, Show and Close Rates | bdc metrics (–, to check) | dealership kpis (10), appointment show rate (–), car dealership kpis (–) | Dealership and Auto Finance | appointment-conversion, counting-bookings-honestly, dashboard-a-principal-actually-reads | A one-page principal dashboard (revenue at the top, then the 4-step funnel), written counting rules for what counts as an appointment, and a monthly check of the numbers against the DMS. |
| M8 | Dealership Customer Retention: The Ownership Calendar From Delivery to Year Five | dealership customer retention (50 / 0) | automotive customer retention (30 / 0), automotive lifecycle marketing (–), warranty expiration marketing (to check) | Dealership and Auto Finance | warranty-expiring, ownership-anniversary | A year-by-year message calendar lined up with typical factory warranty terms (fact-check by brand) and service intervals. One message per date, each with its reason. |
| M2 | F&I PVR After Delivery: Sizing the Revenue You Can Still Recover | f&i pvr (30 / 0) | f&i gross per unit (–), revenue per delivery dealership (–), dealership automation roi (–) | Dealership and Auto Finance | fi-recovery-highest-margin, revenue-recovered-per-100-deliveries, roi-math (ROI half) | The "recovered per 100 deliveries" formula with a clearly labeled example and conservative inputs, so a principal can plug in their own numbers. |
| M4 | Soft Pull Pre-Qualification for Dealers: From Overnight Text to Funded Deal | soft pull pre qualification for dealers (–, to check) | soft pull auto loan pre approval (590 / 26, consumer intent: secondary only), pre-qualified auto leads (–) | Dealership and Auto Finance | soft-pre-approval-funnels, pre-qualification-text | Soft vs hard pull from the dealer's side, the overnight text flow with the morning handoff to the desk, and the FCRA prescreen and firm-offer basics in general terms (fact-check). Do not target "auto loan pre approval". |
| T | TCPA Texting Rules for Car Dealers: A Consent Checklist Before You Send | tcpa text message rules (70 / 35) | tcpa compliance for car dealerships (–), dealership texting compliance (–) | Dealership and Auto Finance | roi-math (TCPA and FDCPA half) | A consent, quiet hours and opt-out checklist as general principles, with what changed in FCC rules in 2025 checked against primary sources. Not legal advice; the post must say counsel should review. Needs the hardest fact-check of the 14. |
| H | Human in the Loop Automation: Where People Belong in an AI System | human in the loop automation (210 / 37) | human in the loop ai (1,000 / 49), ai human handoff (–) | Workflow Automation | human-in-the-loop-by-design | A decision table for a service business: automate, have a person review, or keep it human only, by judgment, trust and regulation, with real call examples. |
| V | HVAC Financing for Contractors: Sell the Payment, Then Follow Up | hvac financing for contractors (40 / 7) | hvac financing options (1,000 / 27, Nov; homeowner-leaning), hvac consumer financing (–) | CRM & Reactivation | hvac-install-financing-same-fi-logic | Dealership F&I logic applied to an install estimate: the payment line, the protection add-ons, and dated follow-up on declined installs. Links to `hvac-install-base-is-a-service-drive`. |

Page and post checks done: no primary above is a service `seoTitle`, an answering-service or industry page phrase, a "Primary" row in `docs/keywords.md`, or the first `keywords` entry of a published post. Small fixes to make alongside:
- Remove "dealership equity mining" from the `negative-equity-car-loan-not-a-dead-deal` keywords, and link it to M3.
- M3 links to `lower-your-payment-beats-buy-a-car` for refinance and does not target "refinance car loan".
- M1 links both ways with `fi-revenue-lost-after-delivery`.
- M9 is the post the "What Is GoHighLevel?" brief points to for pricing. Link it from that post once M9 is live.

## 3. Priority order

Ranked by search opportunity times business value. Dealer posts rank high because dealerships are the current outreach target.

1. **M9 GoHighLevel pricing**: by far the biggest demand (5,400, KD 12), buyer intent, and it follows the 4 Jan "What Is GoHighLevel?" pilot.
2. **M1 F&I products**: the core dealer offer, with real low-KD demand (140 / 9 plus f&i menu 110 / 0).
3. **M3 Equity mining**: KD 0, a phrase dealers use, and it shows the DMS-trigger method.
4. **L Lease maturity**: 90 / 17, and a dated trigger every franchise store has.
5. **M5 Special finance leads**: 70 / 7 plus 50 / 0, and special finance is where dealers buy leads today.
6. **D DMS integration**: 70 / 0, and it answers the first question dealers ask any vendor.
7. **M7 Dealer lead follow-up**: strong outreach asset. Volume to check.
8. **M6 BDC metrics**: what principals care about. Volume to check.
9. **M8 Dealership customer retention**: 50 / 0.
10. **M2 F&I PVR**: 30 / 0. A sales tool more than a search post.
11. **M4 Soft pull pre-qualification**: dealer phrase to check. The consumer phrases are not targets.
12. **T TCPA texting rules**: 70 / 35. Useful, but high compliance risk.
13. **H Human in the loop**: 210 / 37. Big-brand page 1 is likely.
14. **V HVAC financing for contractors**: home services are not the current focus.

At 2 slots a month shared with new topics, this list covers about 7 months on its own. Rebuild 1 to 6 first. Before writing 7 to 14, run stage 2 (SERP check) again and use the last ones as fill-ins.
