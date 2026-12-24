# GoHighLevel fact sheet (official sources, checked 24 Dec 2026)

Use only these facts for HighLevel specifics. Anything marked UNVERIFIED must not appear as a fact in the post.

## What it is
- "The all-in-one sales & marketing platform that agencies can white-label and resell to their clients." https://www.gohighlevel.com/
- Agency account on top; each client business is a **sub-account** (HighLevel also calls it a "location"). https://help.gohighlevel.com/support/solutions/articles/155000007979
- Starter is aimed at "one business or a few clients", so a single business can buy it directly. https://www.gohighlevel.com/pricing
- Mobile app: "LeadConnector" (iOS and Android). https://www.gohighlevel.com/post/free-mobile-app

## Plans (https://www.gohighlevel.com/pricing)
- Every plan: unlimited contacts and users.
- Starter $97/mo ($970/yr): up to 3 sub-accounts, workflows, campaigns, two-way SMS and email, all core features.
- Unlimited $297/mo: unlimited sub-accounts, white-label desktop app, basic API, rebilling of usage.
- $497/mo plan (the pricing card calls it "Founder", the FAQ calls it "Agency Pro"): SaaS mode for reselling. Name it only as "the $497 agency plan".
- Add-ons: dedicated email IP $59/mo; HIPAA $297/mo; WhatsApp $10/mo per sub-account.
- Standard free trial: 14 days; billing starts automatically and usage can be charged during the trial.

## Usage charges (billed per use, on top of the plan)
- LC Phone, US (https://help.gohighlevel.com/support/solutions/articles/48001223556-lc-phone-pricing):
  - SMS $0.00747 per segment, outbound and inbound
  - calls $0.0166/min outbound, $0.01165/min inbound
  - local number $1.15/mo, toll-free $2.15/mo
  - call recording $0.0025/min
- LC Email: $0.675 per 1,000 emails. https://help.gohighlevel.com/support/solutions/articles/48001220605-what-is-lc-email
- Texting registration, A2P 10DLC, required for every LC Phone user (https://help.gohighlevel.com/support/solutions/articles/155000005200-a2p-10dlc-messaging-fees-registration-monthly-and-carr):
  - one-time $22.50 (sole proprietor or low-volume standard) or $64 (high-volume standard)
  - monthly $2 (sole proprietor) or $10 (standard campaign)
  - carrier per-message fees on top
- AI Employee, per sub-account (https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing):
  - Growth $50/mo: 1,000 Conversation AI responses and 100 Voice AI minutes
  - Unlimited $97/mo: fair-use policy
  - pay-per-use Voice AI from $0.045/min plus voice, model and phone costs

## Missed call text back (https://help.gohighlevel.com/support/solutions/articles/48001239140-where-and-how-to-configure-the-missed-call-text-back-feature)
- A built-in setting: Settings > Phone System > Voice > Voicemail & Missed Call Text Back. No workflow needed.
- Sends a text after the ring timeout (10 to 20 seconds recommended), from the number the caller dialed or a fallback SMS number.
- Needs an SMS-capable number: local numbers need A2P 10DLC registration; toll-free needs verification.
- Answered calls never trigger it. It texts on every missed call, so repeat callers can get duplicates unless the workflow version is customized.
- Workflow alternative: the "Call Status" trigger. https://help.gohighlevel.com/support/solutions/articles/155000002552-workflow-trigger-call-status

## Integrations
Google Business Profile (reviews into Conversations), Facebook and Instagram (messages and lead ads), QuickBooks, Zapier (via the LeadConnector app), Stripe, PayPal, Square and others.

## Known limits
- Email: without a dedicated sending domain and DNS records (SPF/DKIM/DMARC) plus warm-up, mail tends not to reach inboxes. https://help.gohighlevel.com/support/solutions/articles/48001226115
- US texting registration can be rejected. Resubmitting is free; vetting each new campaign costs $15. https://help.gohighlevel.com/support/solutions/articles/155000004746
- Reviews (user reports): G2 about 4.6/5, Capterra about 4.1/5. The most common complaint is the learning curve. Describe these only as "reviewers often mention".
