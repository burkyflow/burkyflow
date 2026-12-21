export type ServiceFit = { service: string; why: string }; // service = slug
export type IndustryFAQ = { q: string; a: string };

export type Industry = {
  slug: string;
  name: string;
  seoTitle?: string; // search-result title, if the name alone is too short
  seoDescription?: string; // search-result description, if the lead is too long
  /** Optional trade-by-trade breakdown, for industries that span several trades. */
  trades?: { name: string; calls: string; automate: string; trigger: string }[];
  h1: string;
  lead: string;
  intro: string[];
  pains: string[];
  offers: string[];
  // The silo core: which AI services we provide for this industry, and why.
  serviceFit: ServiceFit[];
  // Geo niche slugs that map to this industry (links to /ai-automation/[niche]/[city]).
  geoNiches: string[];
  stat?: { value: string; label: string };
  faqs: IndustryFAQ[];
};

export const industries: Industry[] = [
  {
    slug: "home-services",
    name: "Home and Property Services",
    seoTitle: "AI Receptionist for HVAC, Plumbing and Roofing",
    seoDescription:
      "AI receptionist for HVAC, plumbing, roofing, and other home service businesses: answers every call 24/7, books the job, and follows up on open quotes.",
    h1: "AI receptionist and automation for home service businesses",
    lead: "HVAC, plumbing, roofing, and lawn care live and die by who answers first and who follows up. We make sure that is always you.",
    intro: [
      "Home service businesses run on the phone. When a homeowner has no heat, a burst pipe, or storm damage, they call until someone picks up, and they hire whoever answers first. Every unanswered call is a job that can go to a competitor.",
      "We close that gap. An AI receptionist answers every call around the clock, reactivation campaigns bring back past maintenance customers, and automated workflows keep dispatch, reminders, and follow-up running without adding office staff.",
      "If you are comparing this with an answering service for contractors, the difference is what happens on the call. The AI receptionist qualifies the caller and books the job into your dispatch board, rather than leaving you a message to return.",
    ],
    pains: [
      "Emergency calls missed after hours go straight to a competitor.",
      "Past customers are never texted again until they have already rebooked elsewhere.",
      "The front desk cannot answer, dispatch, and follow up at the same time.",
    ],
    offers: [
      "24/7 AI voice on the after-hours and overflow line.",
      "SMS reactivation of past maintenance and service customers.",
      "Booking that drops straight onto the dispatch board.",
    ],
    serviceFit: [
      {
        service: "ai-voice-receptionist",
        why: "Captures emergency and after-hours calls that would otherwise go to the next contractor on the list.",
      },
      {
        service: "database-reactivation",
        why: "Brings back the maintenance and service customers already in your CRM before they rebook elsewhere.",
      },
      {
        service: "crm-lead-systems",
        why: "Gives dispatch one pipeline so no quoted job or callback is forgotten during a busy week.",
      },
      {
        service: "workflow-automation",
        why: "Automates confirmations, reminders, and the handoff from booking to the dispatch board.",
      },
    ],
    geoNiches: ["hvac", "plumbing", "roofing"],
    trades: [
      {
        name: "HVAC",
        calls: "No-heat and no-cool calls cluster in the first cold snap and the first heat wave, mostly outside office hours. HVAC lead generation starts with answering them. Tune-up season is predictable months in advance.",
        automate: "An HVAC answering service for nights and overflow that books emergency calls against the on-call schedule, seasonal tune-up reminders to the install base, and maintenance plan offers at job completion.",
        trigger: "System age and install date: filters, tune-ups, warranty end, and the repair-versus-replace conversation at the right year.",
      },
      {
        name: "Plumbing",
        calls: "Burst pipes, blocked drains, and water heater failures are same-day jobs. The caller hires whoever answers first, and voicemail loses the job.",
        automate: "A plumber answering service that picks up instantly, detects urgency, and books onto the dispatch board with the call summary attached, plus text follow-up on quoted work that was not approved on the spot.",
        trigger: "Declined estimates and water heater age. Good plumbing lead generation includes the work you have already quoted, so an unapproved repair gets one follow-up with a monthly payment option.",
      },
      {
        name: "Electrical",
        calls: "Panel upgrades, EV charger installs, and safety inspections are planned work with quotes that sit for weeks. Emergency calls are rarer but urgent.",
        automate: "Quote follow-up sequences that reopen stalled estimates, booking for inspections, and reminders tied to permit and inspection dates.",
        trigger: "Open quotes older than seven days, and homes with an EV or solar install that have not been offered a panel review.",
      },
      {
        name: "Roofing",
        calls: "Storm damage produces hundreds of calls in a day, then silence for weeks, so roofing lead generation comes down to answering the surge. Insurance claims add paperwork and long follow-up chains.",
        automate: "Overflow answering during storm surges, inspection booking, and automated status updates through the claim and build process.",
        trigger: "Storm events by zip code, inspection reports without a signed contract, and roofs past the age where an inspection is worth offering.",
      },
      {
        name: "Construction and remodeling",
        calls: "Leads arrive as estimate requests with a long decision cycle. Proposals take hours to write and days to chase.",
        automate: "Lead qualification before the site visit, proposal follow-up on a schedule, and progress updates to the client during the build.",
        trigger: "Proposal sent without a reply, and completed projects reaching the point where a related project (deck, kitchen, addition) is usually considered.",
      },
      {
        name: "Landscaping and lawn care",
        calls: "Spring brings a rush of new-service calls; the rest of the year is recurring visits and seasonal add-ons.",
        automate: "Seasonal reactivation of past customers, recurring-service scheduling and reminders, and upsell offers for cleanups, aeration, and irrigation.",
        trigger: "Season changes and last-service date: a customer who had a spring cleanup gets the fall offer without anyone remembering.",
      },
    ],
    stat: { value: "2 sec", label: "average answer time at Troy Plumbing, down from 45 seconds" },
    faqs: [
      {
        q: "How much revenue do home service businesses lose to missed calls?",
        a: "It depends on your call volume and job value, so we work it out from your own numbers: qualified missed calls, times the share you could book, times your average job value. For example, 40 missed calls, a 25% booking rate, and a $300 average job add up to $3,000 in potential revenue. We run this calculation with your call logs on the first call.",
      },
      {
        q: "Can the AI handle emergency calls correctly?",
        a: "Yes. It detects urgency cues such as no heat, burst pipe, or lockout and routes those calls to your on-call person immediately rather than trying to handle them.",
      },
      {
        q: "Will bookings reach my dispatch board?",
        a: "Yes. Qualified jobs are written into your scheduler or dispatch board with the call summary attached, so your team has full context.",
      },
      {
        q: "Which home service trades do you work with?",
        a: "HVAC, plumbing, electrical, roofing, construction and remodeling, and landscaping, among others. The call patterns differ by trade, so the answering rules, the reminders, and the follow-up triggers are set up for how your trade actually runs.",
      },
      {
        q: "Do you integrate with field service software?",
        a: "Yes. Bookings, call summaries, and follow-up outcomes are written into the scheduler or field service platform you already use, and the triggers read job history and equipment records from it.",
      },
      {
        q: "Do you work with seasonal demand spikes?",
        a: "That is exactly when this matters most. The AI voice scales instantly when call volume spikes after a storm or during a heat wave, with no extra staffing.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare and Practices",
    seoTitle: "AI Receptionist for Medical and Dental Offices",
    seoDescription:
      "AI receptionist for medical offices, dental practices, and medspas: answers after-hours calls, books visits and recall, and sends clinical questions to staff.",
    h1: "AI receptionist for medical offices, dental practices, and medspas",
    lead: "Recall lists and consult requests are revenue you already earned. We re-engage patients and book the chair without adding front-desk load.",
    intro: [
      "Practices spend heavily to acquire new patients while the recall list, full of patients who already trust them, sits untouched. At the same time, high-intent consult requests die in a contact form that someone means to call back tomorrow.",
      "We help practices recover both. Reactivation campaigns re-engage the hygiene and recall list with insurance handled on the call, and an AI voice books consults the moment a lead comes in, writing everything into your practice software.",
      "For practices comparing a medical answering service or a dental answering service, an AI medical receptionist covers the same after-hours and overflow calls, books appointments and recall visits directly, sends appointment confirmation texts, and routes clinical questions to staff instead of guessing.",
    ],
    pains: [
      "Hygiene and recall lists sit untouched while you buy new-patient clicks.",
      "Consult requests die in a contact form that someone calls back tomorrow.",
      "Insurance and intake questions slow every booking down.",
    ],
    offers: [
      "Recall and reactivation campaigns with insurance verification on the call.",
      "AI voice that books consults the moment a lead clicks.",
      "Bookings written straight into your practice software.",
    ],
    serviceFit: [
      {
        service: "database-reactivation",
        why: "Re-engages the hygiene and recall list, the patients who already trust you and are overdue.",
      },
      {
        service: "ai-voice-receptionist",
        why: "Works as an AI dental receptionist or medical front desk around the clock: books consults the moment a request comes in and handles routine insurance and intake questions.",
      },
      {
        service: "crm-lead-systems",
        why: "Keeps every patient inquiry in one pipeline so consults are followed up consistently.",
      },
      {
        service: "answer-engine-optimization",
        why: "Helps your practice get recommended when patients ask AI search for a local provider.",
      },
    ],
    geoNiches: ["dental"],
    stat: { value: "< 5 sec", label: "to escalate emergency calls at a neurology practice, down from 2–3 minutes" },
    faqs: [
      {
        q: "Can this replace our medical answering service?",
        a: "For most practices it covers the same after-hours and overflow calls, and it books the appointment during the call instead of leaving your team a message to return. Clinical questions and emergency calls are routed to a person.",
      },
      {
        q: "Is patient communication handled appropriately?",
        a: "Yes. Messaging follows sensible consent and cadence practices with clear opt-out, and intake summaries are handled securely for your team.",
      },
      {
        q: "Can the AI handle insurance questions?",
        a: "It can capture and verify insurance details on the call as part of booking, so patients are qualified before they reach the chair.",
      },
      {
        q: "Does it write into our practice software?",
        a: "Yes. Bookings and patient details are written into your existing practice management system with the call context attached.",
      },
      {
        q: "Which practices is this for?",
        a: "Dental practices, medspas, and similar appointment-driven healthcare practices that rely on recall and consult bookings.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate Teams",
    seoTitle: "AI Lead Follow-Up for Real Estate Teams",
    seoDescription:
      "AI lead follow-up for real estate teams: we re-engage cold buyer and seller leads by text, qualify the warm ones, and book them on your team calendar.",
    h1: "AI lead follow-up for real estate teams",
    lead: "Most teams sit on a list of cold buyer leads. We re-engage them, qualify the warm ones, and put the appointment on your team calendar.",
    intro: [
      "Real estate teams collect buyer and seller leads that go cold simply because follow-up was too slow. Many of those people still buy or sell, usually with whoever followed up.",
      "We re-engage that dead pipeline by SMS, qualify responders by timeline, motivation, and financing with an AI voice, and book the warm ones straight onto your team calendar, so agents spend time with people who are ready.",
      "If you are weighing up hiring a real estate ISA (inside sales agent), this covers much of the same work: an instant first touch on new leads, steady follow-up on old ones, qualifying questions, and an appointment on the right calendar.",
      "The phone side also works as an AI receptionist for property management: it answers calls at any hour, asks your questions, logs the details, and routes urgent calls to a person.",
    ],
    pains: [
      "Buyer leads go cold because no one followed up fast enough.",
      "Agents chase unqualified leads while ready buyers slip away.",
      "Expired and transplant-buyer lists never get worked.",
    ],
    offers: [
      "SMS re-engagement of dormant buyer and seller leads.",
      "AI voice qualification on timeline, motivation, and financing.",
      "Qualified appointments booked into the team calendar.",
    ],
    serviceFit: [
      {
        service: "database-reactivation",
        why: "Wakes up the dead buyer and seller leads sitting in your CRM from the last year and beyond.",
      },
      {
        service: "ai-voice-receptionist",
        why: "Qualifies responders on timeline, motivation, and financing and books the warm ones automatically.",
      },
      {
        service: "crm-lead-systems",
        why: "Routes new leads to the right agent with an instant first touch so none go cold again.",
      },
      {
        service: "answer-engine-optimization",
        why: "Positions your team to be recommended when buyers and sellers ask AI search for an agent.",
      },
    ],
    geoNiches: ["real-estate"],
    stat: { value: "7×", label: "more likely to qualify a lead contacted within an hour (Harvard Business Review)" },
    faqs: [
      {
        q: "Can you work our old lead database?",
        a: "Yes. We re-engage dormant buyer and seller leads by SMS, qualify the responders with AI voice, and book appointments onto your team calendar.",
      },
      {
        q: "How are leads qualified?",
        a: "The AI voice qualifies on timeline, motivation, and financing status so agents only spend time with leads that are genuinely ready.",
      },
      {
        q: "Does it work with our CRM?",
        a: "We integrate with the common real estate CRMs so appointments and lead activity flow into the system your team already uses.",
      },
      {
        q: "Can it handle expired and transplant-buyer lists?",
        a: "Yes. Those segments are ideal for reactivation, and we can build and prioritize them as part of the campaign.",
      },
    ],
  },
  {
    slug: "automotive",
    name: "Automotive and Repair",
    seoTitle: "AI Receptionist for Auto Repair Shops",
    seoDescription:
      "AI receptionist for auto repair shops: answers the phone when your bays are busy, books the service slot, and texts overdue customers to bring them back.",
    h1: "AI receptionist and automation for auto repair shops",
    lead: "Customers drift to another shop when nobody reminds them to come back. We text the ones overdue for service and book them back in before they do.",
    intro: [
      "Past customers switch shops for a simple reason: nobody told them the next service was due. The phones also go unanswered during busy bay hours, sending new callers elsewhere.",
      "We text overdue customers to book them back in, and an AI voice answers the calls your team cannot, scheduling the slot and logging it into your shop software.",
      "Automotive AI, in practice, means the service phone answered at every hour, declined estimates followed up, and overdue customers brought back. The same system runs for dealership service departments and independent shops, and connects to the DMS or shop management software you already use.",
    ],
    pains: [
      "Past customers quietly switch to a competitor between visits.",
      "Service reminders never go out consistently.",
      "Phones go unanswered during busy bay hours.",
    ],
    offers: [
      "Overdue-customer reactivation by SMS.",
      "AI voice that books the service slot.",
      "Bookings logged into your shop software.",
    ],
    serviceFit: [
      {
        service: "database-reactivation",
        why: "Texts customers overdue for service and books them back before they switch shops.",
      },
      {
        service: "ai-voice-receptionist",
        why: "Answers calls during busy bay hours so new and returning customers always reach someone.",
      },
      {
        service: "workflow-automation",
        why: "Automates service reminders and the booking-to-shop-software handoff so nothing is manual.",
      },
      {
        service: "crm-lead-systems",
        why: "Keeps customer and vehicle history in one place to drive timely, relevant outreach.",
      },
    ],
    geoNiches: [],
    stat: { value: "24/7", label: "booking by phone and text, including after the shop closes" },
    faqs: [
      {
        q: "How do you know who is overdue?",
        a: "We use service history and recommended intervals in your shop software to identify customers due or overdue, then text them to rebook.",
      },
      {
        q: "Will calls be answered during busy hours?",
        a: "Yes. The AI voice picks up when your team is in the bays, so callers never reach a busy signal or voicemail.",
      },
      {
        q: "Does it log into our shop software?",
        a: "Bookings and customer details are written into your existing shop management system with the call context attached.",
      },
    ],
  },
  {
    slug: "auto-finance",
    name: "Auto Finance and Lending",
    seoTitle: "Auto Finance Lead Automation and AI Receptionist",
    h1: "AI automation for auto finance and lending",
    seoDescription:
      "Auto finance lead automation: we answer every application in seconds, chase the documents, and track each file across your lenders, around the clock.",
    lead: "Applications arrive from ads, your website, and dealers at all hours. We answer every lead in seconds, chase the documents, and track every file across your lenders.",
    intro: [
      "In consumer finance, the first company to respond usually wins the application. When leads from Facebook and the website land in different inboxes, and documents are chased by hand over WhatsApp, applicants go cold and files stall with no one noticing.",
      "We put every lead into one pipeline, reply by SMS and email the moment it arrives, follow up automatically for missing documents, and track each submission across your lenders with alerts when a file sits too long.",
      "AI for car dealerships and lenders is a speed-to-lead and follow-up system: applicant calls answered in seconds, documents chased automatically, and refinance-ready customers contacted from your own portfolio.",
    ],
    pains: [
      "Leads from ads and the website arrive in separate places and get missed.",
      "Documents are chased manually, with no record of what is still outstanding.",
      "Submissions to several lenders are tracked from memory and spreadsheets.",
    ],
    offers: [
      "Instant SMS and email reply to every new application.",
      "Automated document follow-up that moves the file forward when documents arrive.",
      "A lender pipeline with escalation alerts for stalled files.",
    ],
    serviceFit: [
      {
        service: "crm-lead-systems",
        why: "Unifies every lead source into one pipeline with clear stages per lender.",
      },
      {
        service: "workflow-automation",
        why: "Automates document requests, reminders, routing between lenders, and stalled-file alerts.",
      },
      {
        service: "ai-voice-receptionist",
        why: "Answers inbound calls around the clock and qualifies applicants before a broker calls back.",
      },
      {
        service: "database-reactivation",
        why: "Re-engages past applicants and customers who are due to refinance or upgrade.",
      },
    ],
    geoNiches: [],
    stat: { value: "1,600+", label: "contacts unified into one pipeline for an auto finance client" },
    faqs: [
      {
        q: "Can it work with several lenders at once?",
        a: "Yes. Each submission is tracked by lender in one pipeline, with automatic next steps and alerts when a file has been waiting too long.",
      },
      {
        q: "How do you handle document collection?",
        a: "Applicants get automated reminders for missing documents, and the file moves to the next stage as soon as they confirm, with no staff input needed.",
      },
      {
        q: "Do we have to change our CRM?",
        a: "Not necessarily. We usually build on GoHighLevel because it deploys quickly, but we can work with an existing CRM when there is a good reason.",
      },
    ],
  },
  {
    slug: "staffing",
    name: "Staffing and Recruiting",
    seoTitle: "Recruiting Automation for Staffing Firms",
    h1: "Recruiting automation for staffing firms and agencies",
    seoDescription:
      "Recruiting automation for staffing firms: candidates, clients, and placements in one system, with automated follow-up that keeps placements moving.",
    lead: "Candidates, clients, and placements live in spreadsheets and inboxes. We bring them into one system and automate the follow-up that keeps placements moving.",
    intro: [
      "Staffing teams juggle candidates, client roles, interviews, and placements across spreadsheets, inboxes, and job boards. Follow-ups slip, good candidates go to faster agencies, and nobody has a live view of the pipeline.",
      "We replace the spreadsheets with one operations system, automate candidate and client follow-up, and give the team live dashboards for every role, so recruiters spend their time placing people instead of updating records.",
      "In practice, that means a recruiting CRM that keeps candidates and clients in one pipeline, an AI receptionist that screens candidate calls, automatic interview booking, and outreach to target employers, all without adding coordinators.",
    ],
    pains: [
      "Candidate and client data is spread across spreadsheets and inboxes.",
      "Follow-ups with candidates and hiring managers slip during busy weeks.",
      "There is no live view of open roles, interviews, and placements.",
    ],
    offers: [
      "One operations system replacing scattered spreadsheets.",
      "Automated candidate and client follow-up by SMS and email.",
      "Live dashboards for roles, interviews, and placements.",
    ],
    serviceFit: [
      {
        service: "crm-lead-systems",
        why: "Keeps candidates, clients, and roles in one source of truth with clear pipeline stages.",
      },
      {
        service: "workflow-automation",
        why: "Automates interview scheduling, reminders, status updates, and handoffs between recruiters.",
      },
      {
        service: "database-reactivation",
        why: "Re-engages past candidates and dormant clients when new roles open.",
      },
      {
        service: "ai-voice-receptionist",
        why: "Answers candidate and client calls and screens basic requirements before a recruiter steps in.",
      },
    ],
    geoNiches: [],
    stat: { value: "6 → 1", label: "spreadsheets replaced by one operations system at HELM Recruiting" },
    faqs: [
      {
        q: "Can you replace our spreadsheets without losing data?",
        a: "Yes. We map your existing sheets into one system, migrate the records, and keep the views your team already relies on.",
      },
      {
        q: "Does it work with our job boards and ad accounts?",
        a: "Lead and application sources, including ad platforms, can feed straight into the pipeline so nothing is entered twice.",
      },
      {
        q: "Will recruiters need training?",
        a: "Very little. We build the system around how your team already works and hand over simple, role-based views.",
      },
    ],
  },
  {
    slug: "professional-firms",
    name: "Professional Firms",
    seoTitle: "AI Receptionist for Law and Professional Firms",
    seoDescription:
      "AI receptionist for law firms and professional services: captures after-hours intake calls, qualifies each inquiry, and holds a slot for follow-up.",
    h1: "AI receptionist for law firms and professional services",
    lead: "Intake calls cluster at night, exactly when the office line rolls to voicemail. We capture them, qualify them, and protect every inquiry.",
    intro: [
      "For many professional firms, the highest-intent inquiries arrive in the evening, the moment a prospect is motivated enough to call but the office line has already rolled to voicemail. Those callers rarely call back the next morning.",
      "We put a compliance-first AI voice on the after-hours line to capture matter type and urgency, deliver a secure summary to the partner, and hold a calendar slot for next-morning follow-up, so no inquiry is lost.",
      "AI for law firms starts with intake. The AI receptionist qualifies callers by practice area, books consultations, and follows up on unsigned engagements, while anything that needs judgment or a conflict check goes to a person.",
    ],
    pains: [
      "After-hours intake calls go to voicemail and never call back.",
      "High-intent inquiries arrive faster than staff can handle.",
      "Manual intake is inconsistent and hard to audit.",
    ],
    offers: [
      "Compliance-first AI voice on the after-hours line.",
      "Matter-type and urgency capture with a secure summary to the partner.",
      "Calendar slots held for next-morning follow-up.",
    ],
    serviceFit: [
      {
        service: "ai-voice-receptionist",
        why: "Captures and qualifies after-hours intake calls and holds a slot for next-morning follow-up.",
      },
      {
        service: "crm-lead-systems",
        why: "Keeps every inquiry in one auditable pipeline so high-intent matters are followed up consistently.",
      },
      {
        service: "workflow-automation",
        why: "Automates intake summaries, conflict-check prompts, and handoffs to the right team member.",
      },
      {
        service: "answer-engine-optimization",
        why: "Helps the firm get recommended when prospects ask AI search for representation.",
      },
    ],
    geoNiches: [],
    stat: { value: "Instant", label: "proposal turnaround at Gordon Construction Consultancy, down from 2–3 days" },
    faqs: [
      {
        q: "Is this compliant for a law firm?",
        a: "It is built compliance-first, capturing matter type, urgency, and a basic conflict check, with a secure summary delivered to the responsible attorney.",
      },
      {
        q: "What happens to after-hours intake calls?",
        a: "They are captured and qualified by the AI voice, summarized securely for the partner, and a calendar slot is held for next-morning follow-up.",
      },
      {
        q: "Can intake be audited?",
        a: "Yes. Every inquiry is logged consistently in one pipeline, which makes intake far easier to review than manual notes.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

// Reverse lookup: which industry a geo niche belongs to (for geo -> industry silo).
export function industryForNiche(nicheSlug: string) {
  return industries.find((i) => i.geoNiches.includes(nicheSlug));
}
