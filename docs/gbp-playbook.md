# Google Business Profile playbook

How to set up and run BurkyFlow's Google Business Profile (GBP). Written Dec 22, 2026.

It draws on Google's Business Profile guidelines and four talks by local search specialists:
- Whitespark's 2026 Local Search Ranking Factors breakdown (Darren Shaw).
- Sterling Sky's "Google Maps Ranking 2026: 10 Proven Signals" (Joy Hawkins, Darren Shaw and Liz).
- Sterling Sky's audit of 500+ listings.
- Sterling Sky's "Maps Rankings Gone?".

Claims from those talks are their opinions or tests, not Google statements. The ranking-factor survey is expert opinion, not measured data.

## 1. What a Business Profile can and cannot do

- **Reach.** A profile ranks for searches near the address it was verified at. The speakers put the practical radius at roughly 10 miles for most businesses, and past a certain distance Google stops showing a listing at all. It is a local tool. National reach comes from the website, AI search, directories, reviews and ads.
- **Eligibility.** Google requires in-person contact with customers during stated hours. Online-only businesses, virtual offices and registered-agent addresses (such as the current Sheridan, WY address) are not eligible. The profile is only safe once someone really meets clients from a real base address. Until then it carries a suspension risk.
- **The verification address sets the ranking center, even when hidden.** Google keeps the verified address in the background and ranks the profile from there. A service-area business cannot move its pin. Moving later is painful: Sterling Sky's advice is to create and verify a new listing, then ask Google support to close the old one and move the reviews, not to edit the address, which can itself trigger a suspension. **So verify only at the address you mean to keep** (the planned Alpharetta, GA 30009 base).

## 2. Setup checklist (verified profile, store code 14740049846543582920)

| Field | What to enter | Why |
|---|---|---|
| Business name | `BurkyFlow`, exactly as on the website | Adding keywords to the name is against Google's guidelines and a common cause of suspensions. Whitespark and Sterling Sky disagree on how much keyword names still help, and both say only a real, legal rebrand makes it safe. |
| Primary category | **Telephone answering service** | All four talks put the primary category as the top ranking factor, and the most specific one wins. It is the category the ranking competitors in the Atlanta checks use, and it matches the main service (AI Receptionist). |
| Secondary categories | Marketing agency, Software company; review others that genuinely fit | Missing secondary categories was the most common gap in Sterling Sky's 500-listing audit. Their tests found extra relevant categories widen visibility ("category dilution" is a myth). Add only what BurkyFlow really does. |
| Address | Enter the real base address, then **hide it** (service-area business) | Google does not show a home or private address for a service-area business. Ranking still anchors to it. |
| Service areas | Alpharetta, Roswell, Johns Creek, Milton, Cumming, Sandy Springs, Duluth, Atlanta, Marietta, Lawrenceville (up to 20; within about 2 hours' drive) | Shaw says service areas do **not** affect ranking. They tell customers where you work, so keep them honest. |
| Phone | +1 (470) 978-3478 | Same number as the website. Never the 407 number on the unverified duplicate. |
| Website | `https://www.burkyflow.com/answering-service?utm_source=google&utm_medium=organic&utm_campaign=gbp` | The linked page heavily influences what the profile ranks for (Sterling Sky). Link a page that covers the main category. The UTM tags make GBP visits visible in Google Analytics. Don't swap this link casually: changing a profile's landing page has crashed rankings for the service it covered. |
| Booking link | `https://www.burkyflow.com/contact` | Same booking calendar as the site. |
| Hours | The hours the phone is genuinely answered | Being open at the time of search is now a top-5 factor. For a service-area business it means when the phone is answered, and Shaw and Hawkins both suggest 24/7 coverage with an answering service. List 24/7 only if a person or our own AI Receptionist really answers at all hours; never list hours you don't keep. |
| Services | Use Google's predefined services that match, then add custom ones: AI Receptionist, Missed Call Text Back, CRM and Reactivation, Workflow Automation, AI Search Visibility (AEO), Answering Service by industry. Write a short description for each. | Whitespark and Sterling Sky tests saw modest ranking gains from predefined services and keywords in services. |
| Description | Up to 750 characters, plain facts from the website | The talks found keywords in the description have no ranking value. Write it for customers. |
| Photos | Logo, cover, and real photos of the team at work (no stock) | Shaw recommends adding photos regularly. Geotagging photos does nothing (Shaw). |

Description draft (fill in only once the base address is confirmed):

> BurkyFlow sets up AI receptionists and automation for service businesses. Our AI Receptionist answers calls 24/7, books appointments into your calendar, and sends urgent calls to your team, so missed calls stop costing you jobs. We also build missed-call text back, CRM follow-up and reactivation, and workflow automation, and we help businesses show up in AI search. We work with home services, healthcare, real estate, automotive, legal and professional firms, and we quote after looking at your own call logs.

Check the length before posting, and don't add claims the website doesn't make.

## 3. Website signals that support the profile

- **Pages, not just the homepage.** Google ranks pages, so every service gets its own page with the service phrase in the title and H1. This is already in place (`/services/*`, `/answering-service/*`).
- **Name, phone and website** must match everywhere: website, GBP and directories. When the base address is confirmed, update `lib/site.ts` (`address`) so the schema matches what Google has verified.
- **Add the profile to the website's `sameAs`** links (`lib/seo.ts`, `site.social`) once the public Maps link exists.

## 4. Reviews

- Ask every real client after a good outcome: a short text or email with the direct review link from the profile.
- Steady beats bursts. The talks favor a regular pace over quarterly pushes.
- Never offer anything in return, never ask only happy clients ("review gating"), and never write or buy reviews. All three are against Google's policies.
- Reply to every review in plain words. Shaw says keywords in owner replies do not help ranking, so write for the reader.

## 5. Monthly routine

- **Weekly:** one Google post (a tip, a new page, or a project update) and at least one new photo. These are Shaw's recommendations.
- **Weekly:** check the profile for edits you didn't make. Suggested edits from the public, connected apps, other managers and Google itself can change the name, category, hours or pin without warning.
- **Monthly:**
  - Read the GBP performance report: calls, website clicks, direction requests, and the searches that found the profile.
  - Check GBP visits in Google Analytics (UTM campaign `gbp`).
  - Answer new questions.
  - Ask for reviews from the month's finished projects.
- **When rankings drop:**
  - First check for unwanted edits.
  - Check for a changed landing page.
  - Check for a pin moved outside the city boundary.
  - Only then suspect an algorithm update. Core updates don't generally move map rankings; local updates such as "Vicinity" (proximity) and "openness" do.

## 6. What does not help (per the talks)

- Keywords in the description.
- Keywords in review replies.
- Geotagged photos.
- Adding service areas.
- Buying keyword domains and redirecting them.
- Keyword-stuffed names: a suspension risk, and their reach shrank after the Vicinity update.

## 7. Beyond Maps: AI answers and national reach

AI search tools lean on things outside the profile:
- "best of" lists
- prominent industry directories with reviews
- a dedicated page per service
- mentions on other sites

Once the profile is live, list BurkyFlow with the same name, phone and website on:
- Bing Places (it can import from Google)
- Apple Business Connect
- Yelp
- Facebook and LinkedIn pages
- BBB
- the agency directories Clutch, GoodFirms and DesignRush

Sterling Sky also recommends running Local Services Ads or search ads alongside the profile, because AI-generated local results show fewer businesses and often drop the call button.

## 8. Open decisions for the owner

1. The real Alpharetta base address, and when in-person client visits start. Don't change the verified address until both are real.
2. Whether BurkyFlow's own line is answered 24/7. That decides the hours.
3. When to remove the unverified duplicate (store code 09123966280007232971). Removing it is planned once the verified profile is complete and in use.
4. Connecting the verified profile to GoHighLevel after setup. The owner signs in to Google for that step.
