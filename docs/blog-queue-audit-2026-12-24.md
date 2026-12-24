# Blog queue audit, 24 Dec 2026

Read-only check of `docs/blog-queue.md` against every page and post: does a queued phrase compete with a page or post we already have? (When two of our own pages target the same phrase, Google tends to rank neither well: this is called cannibalization.) Nothing was changed. Atta decides which fixes to make.

**Totals:** 24 rows (numbers 3, 17, 18, 23 and 26 are missing). 9 CONFLICT, 8 OVERLAP, 7 CLEAR. The queue table is also malformed: the # and the phrase share one cell, so every column sits one place to the left of its header.

| # | Phrase | Verdict | Owner | Suggested fix |
|---|---|---|---|---|
| 1 | ai receptionist | CONFLICT | /services/ai-voice-receptionist (primary, nav) | Drop. Merge "what is an AI receptionist" into #8 or into the page FAQ |
| 2 | ai call center | CLEAR (but page 1 is enterprise: Zendesk, Genesys, IBM, Salesforce) | – | Retarget to a small-business long tail. Remove "ai receptionist" from its secondaries |
| 4 | generative engine optimization | OVERLAP (page 1 is Wikipedia, Forbes, HubSpot, Semrush) | /services/answer-engine-optimization; get-recommended-by-chatgpt post | Retarget to "generative engine optimization vs seo". Remove aeo and answer engine optimization (the page owns them) |
| 5 | ai phone answering service | CONFLICT | /blog/ai-answering-service-for-small-business; AI Receptionist page description | Merge into that blog as an H2 "Set it up in a week" |
| 6 | ai receptionist for small business | CONFLICT | AI Receptionist page seoTitle; cost post | Retarget to "is an ai receptionist worth it", or make it an H2 in the cost post |
| 7 | go high level crm | CONFLICT | /services/crm-lead-systems (seoTitle "GoHighLevel CRM for Service Businesses") | Pilot post retargeted to "what is gohighlevel" (see docs/briefs/) |
| 8 | ai virtual receptionist | OVERLAP (page 1 is vendor homepages) | /blog/ai-receptionist-vs-answering-service | Keep only with a non-vendor angle. Link to the vs blog |
| 9 | voice ai for business | CLEAR | – | Keep. Share no secondaries with #2 |
| 10 | ai for law firms | OVERLAP | /answering-service/law-firm; /industries/professional-firms | Cover non-phone uses (forms, document chasing, reviews). Absorb #27 |
| 11 | 24/7 answering service | OVERLAP | book-more-jobs-after-hours post; trade answering pages | Merge into the after-hours post as an H2 |
| 12 | ai search optimization | CONFLICT | get-recommended-by-chatgpt post (seoTitle "AI Search Optimization for Local Businesses") | Drop. Refresh that post |
| 13 | roofing lead generation | CLEAR | – | Keep. Remove "answering service for contractors" (the contractor answering page owns it) |
| 14 | ai scheduling assistant | CLEAR | – | Keep. Put the primary phrase in the title |
| 15 | speed to lead | CONFLICT | Scheduled five-minute-rule-lead-to-human (2027-01-22) | Retarget that post to "bdc lead response time", or use "speed to lead home services" |
| 16 | n8n vs zapier | CLEAR | – | Keep |
| 19 | ai receptionist software | OVERLAP | Scheduled sell-the-system-not-the-software (2027-04-09); /services/done-for-you | Keep #19 as a buyer's guide. Change the angle of the scheduled post |
| 20 | recruiting automation | CONFLICT | /industries/staffing (seoTitle and H1 are the same as the queue title) | Retarget to "ai candidate screening" |
| 21 | lead management system | CONFLICT | capture-every-lead post (seoTitle "Lead Management System: One CRM, Every Channel") | Drop. Refresh that post |
| 22 | local seo for contractors | CLEAR | small overlap with cited-expert post | Keep. Move "chatgpt seo" out (it duplicates #28) |
| 24 | real estate isa | CLEAR | – | Keep |
| 25 | automated receptionist | CLEAR | AI Receptionist page FAQ | Keep the phone-tree angle |
| 27 | ai receptionist for law firms | CONFLICT | /industries/professional-firms | Drop, or merge into #10 |
| 28 | how to rank in chatgpt | OVERLAP | cited-expert and get-recommended posts | Make it a "measure your ChatGPT mentions" guide |
| 29 | ai medical receptionist | CONFLICT | /industries/healthcare; /answering-service/medical-office | Drop |
| 30 | ai receptionist for property management | OVERLAP | /answering-service/property-management | Merge into that page as an H2 |

The four AI-search rows (#4, 12, 22, 28) plus two existing posts should be planned as one hub page with linked sub-posts ("spokes"). Otherwise they compete with each other.

## Scheduled posts that target the same phrase

1. Declined F&I: stack-the-recovery (02-08) and declined-in-fi-is-not-not-interested (02-12); also the published fi-revenue-lost-after-delivery and gap-coverage.
2. F&I gross per unit: fi-recovery-highest-margin (03-29) and revenue-recovered-per-100-deliveries (03-22).
3. Pre-qualification: soft-pre-approval-funnels (02-01) and pre-qualification-text (02-15).
4. Dashboards: counting-bookings-honestly (03-08), dashboard-a-principal-actually-reads (03-12), appointment-conversion (02-22).
5. Usage costs: ghl-bills-per-action (03-15) and they-bill-us-ten-dollars (03-26).
6. Equity mining: payoff-vs-value-gap (01-08) and equity-plus-high-rate (01-29); also the published negative-equity post.
7. Car repair financing: repair-financing-at-the-service-desk (02-05) and the published declined-repair-is-a-financing-lead.
8. Refinance: equity-plus-high-rate (01-29) and the published lower-your-payment.
9. Service contract and warranty: service-contract-not-warranty (03-19) and warranty-expiring (01-15); also the published legitimate-vehicle-service-contract-call.
10. HVAC plans: one-time-job-to-recurring-membership (03-01) and hvac-install-financing (01-25); also the published hvac-install-base.
11. Page clashes: sell-the-system-not-the-software (04-09) targets "done for you automation" (the /services/done-for-you seoTitle). five-minute-rule (01-22) takes "speed to lead".

Fix: give each post one primary phrase of its own and point the others to it with internal links. For pairs 1, 2, 3 and 5, merge the two posts into one.
