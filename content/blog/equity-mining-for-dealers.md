---
title: "Equity Mining for Dealers: Find Trade and Refinance Leads in Your DMS"
seoTitle: "Equity Mining for Dealers: Leads in Your DMS"
date: 2027-01-26
description: "Equity mining finds trade, refinance and re-lease leads already in your DMS. Learn the four equity states, the second signal that matters, and a monthly rebuild."
slug: "equity-mining-for-dealers"
category: "Dealership and Auto Finance"
tags: ["Equity Mining", "Dealerships", "DMS", "BDC", "Auto Finance"]
keywords: ["equity mining", "equity mining automotive", "payoff vs value", "dealership data mining", "dealership equity mining", "automotive data mining"]
faqs:
  - question: "What is equity mining at a car dealership?"
    answer: "Equity mining is how a dealership uses its own DMS records to find customers whose vehicle is now worth about what they owe, or more, and who have a reason to talk now. The math is value minus payoff. The real lead is a change in that number plus a second signal, such as a high rate, a repair estimate or a lease end."
  - question: "How do you calculate payoff vs value from DMS data?"
    answer: "Estimate the payoff from the deal fields: amount financed, APR, payment and payments made. In a spreadsheet, =FV(APR/12, payments made, payment, -amount financed) does this. Then pull a current trade value from your valuation source. Value minus payoff is the estimated equity. Use it to rank the list, and confirm the lender's payoff quote and a real appraisal before you quote any number."
  - question: "Is equity mining the same as dealership data mining?"
    answer: "No. Dealership data mining is the broad category. It covers service retention, lost customers and any pattern in your records. Equity mining is the narrow part focused on owners whose value, payoff, contract terms or timing make a sales conversation reasonable right now."
  - question: "How often should a dealership run equity mining?"
    answer: "Rebuild the list once a month. Each month, compare every customer's equity state with last month's and act on the changes, plus anyone with a new second signal like a lease end or a large repair estimate. Customers whose position has not moved get a lighter touch, usually through service visits."
  - question: "Is it legal to text customers from an equity mining list?"
    answer: "It can be, but automated calls and texts to past customers can fall under the TCPA. Document consent, honor opt-outs quickly, protect customer finance data, and avoid saying pre-approved unless a lender will truly honor it. Rules depend on your situation and change over time, so have counsel review your scripts, consent language and data use."
image: "/images/blog/equity-mining-for-dealers.webp"
---

Equity mining is how a dealership uses its own DMS records to find customers whose vehicle is now worth about what they owe, or more. You contact them before they shop elsewhere. The math is current value minus payoff. But the real lead is a change in that number plus a second reason to talk: a high rate, a repair estimate or a lease end.

## What equity mining is (and where most lists stop)

Equity mining is a type of dealership data mining that looks only at customers you already have. It compares what each vehicle is worth today with what the customer still owes. Then it flags people whose position has improved enough that a trade, re-lease or new contract could keep their payment about the same.

Dealership data mining is the broad category. It covers service retention, lost customers and any pattern in your records. Equity mining is the narrow part of it. It focuses on owners whose value, payoff, contract terms or timing make a sales conversation reasonable right now.

Four pieces do the work. The DMS (dealer management system) holds deal, lender and repair order data. A valuation source gives a current trade or wholesale value per VIN. The CRM holds tasks and outreach, and the BDC or a named salesperson works the list.

Most tools stop at a list of names with a green "positive equity" flag. A name only becomes a lead when you can say why this month, and what to offer. In a vendor demo, ask whether the tool tracks change month over month and who owns the data and consent records if you leave.

## Payoff vs value: the four equity states

Payoff vs value is the core equity mining calculation. Payoff is the amount needed to close the current loan or lease today. Value is a current trade or wholesale estimate. If value is higher than payoff, the customer has positive equity. If it is lower, they have negative equity, sometimes called being upside down.

Sort every record into one of four states. The dollar bands are example thresholds; set your own.

| State | Example band (value minus payoff) | What you can reasonably offer |
|---|---|---|
| Underwater | Below minus $1,500 | Service and staying in touch, no sales push |
| Near breakeven | Minus $1,500 to plus $1,500 | Appraisal, refinance or rewrite review |
| Positive | Plus $1,500 to plus $5,000 | Trade or upgrade at a similar payment |
| Strong positive | Above plus $5,000 | Trade, upgrade or a buy-back offer |
| Unknown | Missing payoff or value | Fix the data first, do not call |

The "unknown" row is a data-quality list, not a fifth state. Cash deals, outside financing and missing VINs land here.

Two honesty checks before anyone picks up the phone:

1. **Your payoff is an estimate.** A payoff computed from the deal fields assumes on-time payments. A lender's payoff quote usually adds interest to a set date (the per diem) and is good only through that date.
2. **Your value is not a retail price.** A trade or wholesale figure from a valuation feed is not the sticker on the lot. Confirm both numbers before you quote anything.

Negative equity rolled into a new contract raises the amount financed, and the [CFPB explains](https://www.consumerfinance.gov/ask-cfpb/should-i-trade-in-my-car-if-its-not-paid-off-en-2045/) that this makes the new loan more expensive for the buyer. Treat it as a reason to wait, not a deal to force.

**Lease note:** a lease customer has equity when the market value is above the lessor's payoff or buyout amount.

## The trigger is the change, not the state

A customer who has had strong positive equity for two years is not a fresh lead: they have had it all along and not acted. The trigger is the change: crossing from underwater to breakeven, or breakeven to positive. It is also a rate that now looks high, a repair estimate, or a lease entering its final months. So rebuild the list each month, compare each customer's state with last month's, and act on the ones who moved.

**Worked example (example numbers, not a client result).** Say a customer financed $32,000 at 9.9% APR for 72 months. In Excel or Google Sheets, `=PMT(9.9%/12, 72, -32000)` gives the payment: about $591.21 a month. The [FV function](https://support.google.com/docs/answer/3093224?hl=en) then estimates the payoff after any number of payments:

`=FV(9.9%/12, 30, 591.21, -32000)`

The inputs are the monthly rate (APR divided by 12), payments made, the payment, and the amount financed as a negative number. This one returns about $20,914, the estimated payoff after 30 payments. Use the exact payment from the deal; a rounded one shifts the result a few dollars.

Here is how that customer moves over time:

| Month | Payments made | Estimated payoff | Example trade value | Estimated equity | State |
|---|---|---|---|---|---|
| Last month | 29 | $21,329 | $19,750 | about minus $1,579 | Underwater |
| This month | 30 | $20,914 | $19,700 | about minus $1,214 | Near breakeven |
| A year on | 42 | $15,655 | $19,100 | about plus $3,445 | Positive |

Last month the customer sat just below minus $1,500, in the underwater band. This month's payment cut the payoff by about $415 while the value dipped $50, so the customer crossed into near breakeven. That pair (a crossing plus a high APR) is this month's call, and it opens a refinance or rewrite review, not a hard trade pitch.

Twelve payments later the gap is about plus $3,445, even with the value down another $600, so the customer crosses into the positive band. That second crossing brings a different conversation: a trade at a similar payment.

## Equity mining automotive signals: pair equity with a second reason

Equity tells you who could move. A second signal tells you why they might want to, and each pairing points to one play.

| Equity state | Second signal | What it means | Play |
|---|---|---|---|
| Near breakeven or positive | APR well above what the customer might qualify for now | The payment may be higher than it needs to be | Refinance or rewrite review |
| Near breakeven or positive | Large repair estimate or declined work on the last repair order | They are deciding whether to keep the car | Trade appraisal before the repair |
| Any state | Lease ends in 3 to 6 months | A decision is coming either way | Re-lease or buyout comparison |
| Positive | Factory coverage ending soon | Repair costs will soon be on them | Trade, or a vehicle service contract conversation (see [F&I revenue lost after delivery](/blog/fi-revenue-lost-after-delivery)) |
| Positive | Loan near payoff | They are about to own it outright | Upgrade at a similar payment |
| Positive | A model your used car manager wants | You need the unit | Buy-back offer |
| Underwater | Nothing else | No reason to move yet | Stay in touch through service, recheck next month |

Send one reason per message, never all of them. A customer who hears "rate, trade, coverage, lease" in one text hears none of it. On rates, compare the customer's APR with current rates from your lenders instead of guessing.

Keeping only the movers and second-signal hits also keeps the list small enough for a person to work with care.

## Dealership data mining, monthly: rebuild the list from DMS fields

You do not need a platform to start. You need these fields per deal:

1. VIN, sold date and deal type (finance, lease or cash)
2. Lender, amount financed, APR, term, payment and first payment date
3. Lease maturity date and residual or buyout
4. Last repair order date and mileage
5. Open estimates and declined operations
6. Factory warranty end date (or the in-service date and mileage, so you can estimate it)
7. Consent and opt-out status

Export tools differ by DMS. CDK offers a [Data Export Tool](https://www.cdkglobal.com/dealership-operations/data-management/cdk-data-export-import-tools) that can schedule exports of sales, service, parts and accounting data. Reynolds and Dealertrack have their own report and query tools, and what you can pull depends on your version and user role, so ask your DMS administrator which report returns these fields.

Then run the same eight steps every month:

1. Export the fields.
2. Recompute the estimated payoff with the FV formula.
3. Refresh values from your valuation source.
4. Assign each record a state.
5. Compare with last month. Keep the changes and the second-signal hits.
6. Suppress stale ownership, open deals, recent purchases, opt-outs and missing consent.
7. Route each name to a named BDC rep or salesperson, with the one reason.
8. Save this month's file as next month's baseline.

A recent repair order is the cheapest proof the customer still owns the car. Also drop any VIN that shows up on a later deal or as a trade-in. Good automotive data mining leaves you with fewer people to call.

Steps 2, 4, 5 and 7 are formulas, lookups and CRM tasks, so they can run on a schedule once built. Steps 1 and 3 depend on your DMS and valuation source.

## From flag to conversation

Send one message with one reason, and have a person follow up within minutes of a reply. Keep it plain, with no fake urgency or firm offer, as in this example:

"Hi Dana, this is Sam at the dealership. Your SUV came up in our monthly review. Its trade value now looks close to what you owe. Want a free appraisal at your next service visit? Reply STOP to opt out."

The service drive is the easiest place to talk. Flag the customer on their next service appointment so the advisor or a sales rep can offer an appraisal while the car is already in the bay.

The list is wasted if the customer calls back and hits voicemail. Route replies to a named person, and answer callbacks live or with an [AI Receptionist](/services/ai-voice-receptionist) (see [dealership missed calls](/blog/dealership-missed-calls-voicemail-leak)). For a [car finance broker](/case-studies/auto-finance-company) we built this kind of routing: an instant text and email to each new lead, plus a call task for a rep. That was a CRM build, not equity mining, but replies from this list need the same setup.

A trade or early payoff can also affect products sold on the current deal. Canceled vehicle service contracts or GAP may produce prorated refunds, depending on the contract terms and state rules, and the CFPB has [written about these refunds](https://www.consumerfinance.gov/archive/blog/overcharging-for-add-on-products-on-auto-loans/) when a loan ends early. Check the contract terms, and use the new deal to review coverage.

Our [database reactivation](/services/database-reactivation) service runs this outreach.

## Compliance as general principles

This is not legal advice. These are the principles to build around:

- **Consent and opt-outs.** Automated calls and texts to past customers can fall under the TCPA. Document consent and honor opt-outs quickly. Customers can revoke consent in any reasonable way, such as replying STOP (see the [FCC's consumer guide](https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts)).
- **Safeguarding finance data.** Dealers that finance, help arrange financing, or lease vehicles for longer than 90 days are covered by the FTC Safeguards Rule, per the [FTC's FAQ for auto dealers](https://www.ftc.gov/business-guidance/resources/automobile-dealers-ftcs-safeguards-rule-frequently-asked-questions). Limit who can export deal files, and store them securely.
- **No false pre-approval language.** Avoid "you're pre-approved" unless a lender will actually honor the offer. Prescreened offers based on credit reports have their own rules under the Fair Credit Reporting Act. Say "looks close to" or "estimated," never a fixed payoff or value.

Have counsel review your scripts, consent language and data use before you launch.

## What to measure

Track each month, split by the state change and the second signal behind each lead. Copy this blank table into your sheet:

| Measure | Crossed into positive | High APR | Repair estimate | Lease ending |
|---|---|---|---|---|
| Flagged | | | | |
| Contacted | | | | |
| Replied | | | | |
| Appointments shown | | | | |
| Appraisals | | | | |
| Deals | | | | |

After three months of your own numbers, you will see which signal earns its place on the list.

## Next step

If your BDC is already busy and the DMS export is the part nobody has time for, we can set up the monthly rebuild, the CRM tasks with one reason each, and callback answering. See our [auto finance automation](/industries/auto-finance) work, or [send us your DMS name and the fields you can export](/contact). We will map which of the eight steps can run on a schedule for your store.
