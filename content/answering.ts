// Answering service pages, one per trade, at /answering-service/<slug>.
//
// Each page targets "<trade> answering service" (see docs/keywords.md). Keep them
// genuinely different: the calls, the routing rules, and the limits must come from
// how that trade works, not from swapping the trade name. No statistics here except
// results that are already published on a case study page.

export type CallRow = { call: string; ai: string; team: string };

export type AnsweringPage = {
  slug: string;
  /** Short label for cards, breadcrumbs, and links. */
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  /** The calls this trade gets, what the AI receptionist does, and what your team gets. */
  calls: CallRow[];
  setup: { title: string; detail: string }[];
  /** What the AI receptionist should not handle in this trade. */
  limitsHeading: string;
  limits: string[];
  compareHeading: string;
  compare: string[];
  proof?: { caseStudy: string; heading: string; detail: string };
  faqs: { q: string; a: string }[];
  industry: string; // slug from content/industries.ts
  posts: string[]; // blog slugs, most relevant first
};

export const answeringPages: AnsweringPage[] = [
  {
    slug: "hvac",
    name: "HVAC Answering Service",
    seoTitle: "HVAC Answering Service: 24/7 AI Booking",
    seoDescription:
      "An HVAC answering service that picks up nights, weekends, and busy days, sorts no-heat calls from tune-ups, and books the visit on your dispatch board.",
    h1: "HVAC answering service that books the visit, day or night",
    lead: "The first cold snap and the first heat wave fill your phone lines faster than any office can answer. An AI receptionist takes the overflow, sorts the urgent calls, and books the rest.",
    intro: [
      "An HVAC answering service has two very different jobs. For a few weeks a year it has to absorb a surge, when every caller has no heat or no cooling and wants someone today. For the rest of the year it has to catch the ordinary calls that come in while your technicians are on a roof and your office is closed.",
      "A message pad does neither well. A homeowner without heat will not wait for a call back, and a tune-up request written on a slip still needs someone to phone the customer and find a time. Our AI receptionist finishes the call instead: it asks what the system is doing, checks your calendar, and books the visit or wakes the on-call technician, following the rules you set.",
    ],
    calls: [
      {
        call: "No heat in freezing weather, or no cooling with someone vulnerable at home",
        ai: "Asks who is in the home, what the system is doing, and whether the thermostat has power, then follows your emergency rule",
        team: "An immediate call or text to the on-call technician with the address and symptoms",
      },
      {
        call: "Gas smell or a carbon monoxide alarm",
        ai: "Tells the caller to leave the building and call the gas utility or 911 first",
        team: "An alert, so a person can follow up once everyone is safe",
      },
      {
        call: "System running but not keeping up",
        ai: "Collects system type, age, and what changed, then offers the next open slot",
        team: "A booked diagnostic with notes the technician can read before arriving",
      },
      {
        call: "Tune-up or maintenance plan visit",
        ai: "Books it into the quieter days you choose, so peak slots stay free",
        team: "A visit on the dispatch board and a reminder scheduled for the customer",
      },
      {
        call: "Replacement quote",
        ai: "Asks about the home, the current system, and timing, then books the estimate",
        team: "A qualified estimate appointment in your pipeline",
      },
    ],
    setup: [
      {
        title: "Decide what counts as an emergency",
        detail: "No heat at 40 degrees outside is different from no heat at 10. You set the conditions, by season if you like, and the receptionist applies them on every call.",
      },
      {
        title: "Separate peak and off-peak booking",
        detail: "In a surge, repair calls get the near slots and tune-ups are offered later dates. When the weather settles, the rule goes back to normal.",
      },
      {
        title: "Connect the on-call rota",
        detail: "The person paged at 2 AM should be the person on call that night. If they do not respond, the alert moves to the next name on your list.",
      },
      {
        title: "Forward the lines you want covered",
        detail: "Start with after-hours only, add overflow when all lines are busy, or send every call. Your number stays the same.",
      },
    ],
    limitsHeading: "What stays with your technicians",
    limits: [
      "Diagnosis. The receptionist collects symptoms. It does not tell a homeowner what is wrong or how to fix it.",
      "Firm prices for repairs nobody has looked at. It can explain your diagnostic fee and what it covers.",
      "Unhappy customers and repeat failures. Those callers get a person, with the history attached.",
    ],
    compareHeading: "AI or a live HVAC answering service?",
    compare: [
      "A live service puts a person on the phone, which some customers prefer, and it usually works from a script and takes a message. The weak point is the surge. The night your phones light up is likely to be the night other contractors using the same call center are just as busy.",
      "An AI receptionist can take many calls at the same moment and can write the booking into your system while the caller is still on the line. It needs clear rules and a person behind it for the calls it should not handle. One practical split is office staff on the phones by day, with the AI receptionist on nights, weekends, and overflow.",
    ],
    proof: {
      caseStudy: "arik-services",
      heading: "One AI receptionist across 13 service lines",
      detail: "ARIK Services runs HVAC alongside roofing, garage doors, air ducts, and other home services. One AI receptionist now answers for all of them, enforces their scheduling rules on every call, and screens out known spam numbers before they ring.",
    },
    faqs: [
      {
        q: "How much does an HVAC answering service cost?",
        a: "Live services usually charge by the minute or by the call, so the bill climbs in the weeks you are busiest. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does: answering only, or answering plus booking and CRM updates. We quote it after looking at your call logs.",
      },
      {
        q: "Can it tell an emergency from a routine call?",
        a: "It follows the rules you give it. It asks about heat, temperature, who is in the home, and warning signs, then pages your on-call technician or books a normal slot. When a caller is unsure, the safer choice is to treat the call as urgent.",
      },
      {
        q: "Will it work with our field service software?",
        a: "Bookings, call summaries, and outcomes are written into the scheduler or field service platform you already use. Tell us which one on the first call and we will confirm how it connects.",
      },
      {
        q: "What happens when 20 people call at once?",
        a: "Each caller is answered separately, so nobody sits in a queue behind another call. Your on-call technicians still have a limit, which is why the booking rules matter: urgent calls go first and the rest are offered real openings.",
      },
      {
        q: "Can we use it only after hours?",
        a: "Yes, and it is a sensible way to start. Cover nights and weekends first, listen to the calls for a few weeks, then decide whether to add daytime overflow.",
      },
    ],
    industry: "home-services",
    posts: ["stop-every-simultaneous-missed-call-answering", "book-more-jobs-after-hours-missed-calls", "ai-receptionist-vs-answering-service"],
  },
  {
    slug: "electrician",
    name: "Electrician Answering Service",
    seoTitle: "Electrician Answering Service That Books Jobs",
    seoDescription:
      "An electrician answering service that picks up 24/7, flags burning smells and sparking panels as urgent, and books service calls and upgrade estimates.",
    h1: "Electrician answering service that books the work and flags the hazards",
    lead: "Your electricians are in an attic, behind a panel, or on a job site when the phone rings. An AI receptionist answers, works out whether the call is a hazard, a service call, or a quote, and handles each one by your rules.",
    intro: [
      "Electrical calls cover a wide range. One caller has half the house dark, another smells something burning behind an outlet, a third wants a quote for an EV charger, and a builder needs to know when you can do rough-in before the inspection. They all ring the same number, often while the person who would answer it is holding a meter.",
      "An electrician answering service has to tell those calls apart quickly. Our AI receptionist asks what is happening, gives hazard calls a safety instruction and an urgent alert, books service calls and estimates against your calendar, and passes builders and existing customers to the right person. It is an answering service for electricians that finishes the call instead of leaving a message for someone to return.",
    ],
    calls: [
      {
        call: "Power out in part or all of the home",
        ai: "Asks whether the neighbors also lost power, so a utility outage goes to the utility, then takes the address and which rooms are out",
        team: "A booked service call, or a page to the on-call electrician if your rule treats it as urgent",
      },
      {
        call: "Burning smell, sparking outlet, or a hot or buzzing panel",
        ai: "Tells the caller to call 911 if there is smoke, fire, or sparking, or the utility for a downed line, and gives no repair instructions",
        team: "An immediate alert to the on-call electrician with the address and what the caller described",
      },
      {
        call: "Dead outlet, flickering lights, a breaker that keeps tripping, or a new fixture",
        ai: "Collects the rooms affected, the symptoms, and the age of the home, then offers the next open slot",
        team: "A booked visit with notes, plus the full list of small jobs the customer wants done on the same trip",
      },
      {
        call: "Panel upgrade, EV charger, generator, or remodel wiring",
        ai: "Asks about the home, the current panel, the project, and the timing, then books the estimate",
        team: "A qualified estimate appointment in your pipeline",
      },
      {
        call: "Builder, general contractor, or customer with a job in progress",
        ai: "Takes the job address, the stage of work, any inspection date, and the contact on site",
        team: "A message to your project lead or office, marked so it is answered ahead of new inquiries",
      },
    ],
    setup: [
      {
        title: "Define what counts as a hazard",
        detail: "Smoke, sparking, a burning smell, and a hot panel are common triggers. You set the list, and every call that matches gets the 911 or utility instruction and an urgent alert, day or night.",
      },
      {
        title: "Write the after-hours rule",
        detail: "Decide which calls wake the on-call electrician, such as a whole home without power while the street has it, and which get a morning slot, such as a single dead outlet. If the first person does not respond, the alert moves to the next name on your list.",
      },
      {
        title: "Keep service calls and project estimates apart",
        detail: "Service calls go into short slots on your board. Panel upgrades, EV chargers, and generators book as estimate visits with whoever quotes them, so a large project is not squeezed into a quick repair slot.",
      },
      {
        title: "Route contractor and customer calls",
        detail: "Builders, general contractors, and customers with open jobs go to the project lead or the office with the job address attached. Forward after-hours calls, overflow, or every call. Your number stays the same.",
      },
    ],
    limitsHeading: "What stays with your electricians",
    limits: [
      "Troubleshooting and repair advice. It does not walk anyone through resetting equipment, replacing a device, or opening a cover. It records the symptoms and books an electrician.",
      "Prices and quotes. It can state fixed charges you approve, such as a service call fee. Panel upgrades, EV chargers, and other projects are quoted by your electrician.",
      "Deciding whether something is safe. A caller who reports smoke, sparking, a burning smell, or a downed line is told to call 911 or the utility, and your on-call electrician gets an urgent alert.",
      "Texting callers afterward without their consent. Follow-up messages should follow consent and opt-out rules, so have counsel review how yours are set up.",
    ],
    compareHeading: "AI or a live electrician answering service?",
    compare: [
      "A live answering service puts a person on the line, which some homeowners prefer when something smells like it is burning. Most operators work from a general script and take a message, so your electrician still calls back to learn whether it is a dead outlet or a panel upgrade, and contractor calls land in the same pile as everything else.",
      "An AI receptionist asks the same electrical questions on every call, can answer several callers at once, and books service calls and estimates into your calendar while the caller is still on the line. It needs clear hazard rules and a person on call behind it. If most of your work comes from a few builders who already have your cell number, it matters less, so look at a week of your calls to see how many came from new homeowners.",
    ],
    faqs: [
      {
        q: "How much does an electrician answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as taking messages only or booking service calls and estimates and updating your records. We quote it after looking at your call logs.",
      },
      {
        q: "Will it work with our field service software?",
        a: "Often, but it depends on what your software allows. Tell us which system you run and we will confirm what is possible before you commit. If it cannot be connected directly, bookings can go to a shared calendar and call summaries to text or email.",
      },
      {
        q: "What does it do with a call about sparks or a burning smell?",
        a: "It tells the caller to call 911 if there is smoke, fire, or sparking, or the utility for a downed line, and it gives no repair instructions. Then it sends an urgent alert to your on-call electrician with the address and what the caller described. When a caller is unsure, the call is treated as urgent.",
      },
      {
        q: "Can it give prices over the phone?",
        a: "Only the ones you give it, such as a service call fee or an after-hours charge. Panel upgrades, EV chargers, generators, and remodel work get an estimate appointment, so your electrician can quote after seeing the job.",
      },
      {
        q: "Can it take calls from builders and general contractors?",
        a: "Yes, with their own questions: the job address, the stage of work, the inspection date, and who is on site. Those calls go to whoever schedules your project work, not into the residential service queue.",
      },
    ],
    industry: "home-services",
    posts: ["book-more-jobs-after-hours-missed-calls", "stop-every-simultaneous-missed-call-answering", "estimate-follow-up-crm-unanswered-quotes"],
  },
  {
    slug: "plumbing",
    name: "Plumbing Answering Service",
    seoTitle: "24/7 Plumbing Answering Service With Booking",
    seoDescription:
      "A plumbing answering service that picks up in seconds, asks if the water is off, pages your on-call plumber for real emergencies, and books everything else.",
    h1: "Plumbing answering service that picks up before they call the next plumber",
    lead: "Someone with water coming through the ceiling calls down the search results until a person answers. An AI receptionist picks up, gets the details that matter, and sends the job to the right plumber.",
    intro: [
      "Plumbing calls are short on patience. A burst pipe, a backed-up sewer line, or a dead water heater is a same-day job, and the caller is usually dialing with one hand. If your line rings out or drops to voicemail, the next company gets the work.",
      "A plumbing answering service should do three things in the first minute: find out whether water is still running, get an address that is spelled correctly, and decide whether this call wakes someone up. Our AI receptionist is set up around those three things, then books or dispatches by your rules.",
    ],
    calls: [
      {
        call: "Burst pipe or active leak",
        ai: "Asks whether the main shutoff is closed, takes the address, and flags the call as urgent",
        team: "An immediate page to the on-call plumber with the address, the access notes, and what is leaking",
      },
      {
        call: "Sewage backing up",
        ai: "Asks how many drains are affected and advises the caller to stop running water",
        team: "An urgent dispatch, with a note on whether it looks like a main line problem",
      },
      {
        call: "No hot water",
        ai: "Collects heater type, age, and any leak around the base, then offers the next slot",
        team: "A booked visit with enough detail to load the right parts",
      },
      {
        call: "Slow drain, running toilet, dripping tap",
        ai: "Books a normal appointment and mentions other small jobs can be done in the same visit",
        team: "A scheduled job with the full list of what the customer wants fixed",
      },
      {
        call: "A call about a quote you already gave",
        ai: "Finds out what is holding the decision up and books a time to talk",
        team: "A warm follow-up in the CRM instead of a forgotten estimate",
      },
    ],
    setup: [
      {
        title: "Write the wake-up rule",
        detail: "A common version: wake someone for water that cannot be shut off or sewage in the home, and give everything else a morning slot. We put your version into the call flow.",
      },
      {
        title: "Lock down the address",
        detail: "The receptionist repeats the street, unit, and ZIP code back, and uses caller ID for the phone number. A wrong digit at midnight costs you a truck roll.",
      },
      {
        title: "Set your service area and fees",
        detail: "Callers outside your area hear that right away. Callers inside it hear your trip or after-hours charge before they book, so there is no argument at the door.",
      },
      {
        title: "Filter the junk",
        detail: "Robocalls and sales calls are ended without ringing your team, which keeps the line open for paying customers.",
      },
    ],
    limitsHeading: "What stays with your plumbers",
    limits: [
      "Repair advice beyond basic safety, such as closing the main shutoff.",
      "Exact repair prices over the phone. It can state your trip charge and explain how you quote.",
      "Insurance and damage disputes. Those go to you with the call summary attached.",
    ],
    compareHeading: "AI or a live plumbing answering service?",
    compare: [
      "A good live answering service is far better than voicemail. The limit is in the format: an operator who works from a script and takes a message leaves your plumber to call the customer back to learn what is happening.",
      "The AI receptionist asks the plumbing questions itself and books against your real calendar. If your customers skew toward people who dislike talking to software, use it for nights and overflow and let your staff answer in the day. Both approaches beat a ringing phone.",
    ],
    proof: {
      caseStudy: "troy-plumbing",
      heading: "Troy Plumbing: 45 seconds to answer, down to 2",
      detail: "Troy serves LA County and was losing evening and weekend callers who would not leave a voicemail. The AI receptionist lets the caller explain the problem first, confirms contact details letter by letter, and takes full intake around the clock.",
    },
    faqs: [
      {
        q: "How much does a plumbing answering service cost?",
        a: "Per-minute live services cost more in the weeks you get the most calls. We charge a setup fee plus a monthly fee that depends on your call volume and whether the receptionist only answers or also books jobs and updates your CRM. You get a quote after we look at your call logs.",
      },
      {
        q: "Will it wake me up for a dripping tap?",
        a: "Not unless you ask it to. You decide which problems page the on-call plumber and which get a morning appointment, and you can change the rule whenever it stops working for you.",
      },
      {
        q: "Can it give prices over the phone?",
        a: "It can state fixed charges you approve, such as a trip fee or an after-hours fee. For repairs it explains that the plumber will quote on site.",
      },
      {
        q: "Does it sound like a phone menu?",
        a: "No. The caller talks normally and it responds to what they say. There is no list of buttons to press, and it hands over to a person when your rules call for one.",
      },
      {
        q: "Can it answer in Spanish?",
        a: "It can be set up for more than one language. Tell us which languages your callers use so we can test those calls with you before launch.",
      },
    ],
    industry: "home-services",
    posts: ["ai-answering-service-for-small-business", "book-more-jobs-after-hours-missed-calls", "estimate-follow-up-crm-unanswered-quotes"],
  },
  {
    slug: "contractor",
    name: "Contractor Answering Service",
    seoTitle: "24/7 Contractor Answering Service for Estimates",
    seoDescription:
      "A contractor answering service that picks up while you are on the job site, asks about the project scope and timeline, and books the estimate visit for you.",
    h1: "Contractor answering service that books the estimate while you are on site",
    lead: "Homeowners call about a remodel while you are on a ladder, in a crawl space, or meeting another client. An AI receptionist answers, asks about the project, and puts the estimate on your calendar.",
    intro: [
      "Most contractors run the business from a phone that lives in a work truck. The person who answers it is often the same person running the saw, so calls go to voicemail during the hours homeowners are most likely to ring. Someone planning a kitchen or an addition usually calls several companies, and the one that calls back first tends to get the site visit.",
      "An answering service for contractors has a different job from one for emergency trades. Most calls are not urgent, but each one is worth a lot, and the caller mixes in new estimate requests, clients in the middle of a project, subcontractors, suppliers, and inspectors. Our AI receptionist sorts those callers, asks your qualifying questions about scope, budget, and timing, books estimates by your rules, and sends the rest to the right person with a clear note.",
    ],
    calls: [
      {
        call: "New estimate request for a remodel, addition, roof, or other project",
        ai: "Asks the type of project, the address, the rough scope, the timeline, and whether they have plans or photos, then offers estimate times",
        team: "A booked site visit with the project details attached, so you arrive knowing what to look at",
      },
      {
        call: "Client in the middle of a project with a question or concern",
        ai: "Recognizes the caller when your records allow it, takes the question, and flags anything about schedule, access, or a problem on site",
        team: "A message from a known client, marked so the project lead answers it first",
      },
      {
        call: "Subcontractor, supplier, or delivery driver",
        ai: "Takes the job name, what they need, and any deadline, such as a delivery window or a crew arriving tomorrow",
        team: "A note routed to whoever runs that job instead of a general voicemail",
      },
      {
        call: "Homeowner with a warranty or punch-list item on a finished job",
        ai: "Takes the address, what they are seeing, and when they are home, then books a return visit if your rules allow",
        team: "A callback or scheduled visit, logged against the original job",
      },
      {
        call: "Storm, water, or other damage after hours",
        ai: "Asks whether anyone is in danger and tells the caller to contact 911 or the utility first if there is a gas, electrical, or structural hazard, then takes the details",
        team: "An alert to the person on call, with the address and what the caller reported",
      },
    ],
    setup: [
      {
        title: "Describe the work you take on",
        detail: "Project types, minimum job size, and service area. Callers asking for work you do not do, or outside the area you cover, hear that on the call instead of after you have driven out.",
      },
      {
        title: "Write your qualifying questions",
        detail: "Scope, rough budget, timeline, and whether the caller owns the property are common. You decide which answers book an estimate and which get a callback first.",
      },
      {
        title: "Block out estimate times",
        detail: "Most contractors keep set windows for site visits so they do not break up a working day. The receptionist only offers those windows, by area if you like.",
      },
      {
        title: "Name who gets each kind of call",
        detail: "New leads to you or your estimator, active jobs to the project lead, suppliers and subs to whoever runs the schedule, and after-hours damage calls to the person on call.",
      },
    ],
    limitsHeading: "What stays with you and your crew",
    limits: [
      "Pricing and bids. It does not quote a project nobody has seen. It can state a fixed estimate fee or trip charge if you give it one.",
      "Change orders, scope disputes, and payment problems. Those calls are flagged and passed to a person with the summary attached.",
      "Safety calls. A caller reporting a gas smell, exposed wiring, or a structure that may fail is told to call 911 or the utility first, and the call is flagged to you.",
      "Texting callers afterward without their consent. Follow-up messages should follow consent and opt-out rules, so have counsel review how yours are set up.",
    ],
    compareHeading: "AI or a live contractor answering service?",
    compare: [
      "A live answering service gives callers a person on the line, and it is much better than a full voicemail box. Most operators work from a script and take a message, though, so you still return the call to learn what the project is before anything is booked.",
      "The AI receptionist asks the same project questions on every call, sorts new leads from active clients and suppliers, and books estimates into the windows you set. It is a weaker fit if most of your calls come from long-standing clients who expect to reach you personally. Look at a week of your calls to see how many were new projects.",
    ],
    proof: {
      caseStudy: "gordon-construction",
      heading: "Structured intake at Gordon Construction Consultancy",
      detail: "Gordon's inspection requests arrived as phone calls and messy emails with missing addresses. We replaced that with structured intake in GoHighLevel, one funnel for new inspection leads and one for urgent post-inspection repairs, and an AI agent that turns inspection reports into proposals in minutes instead of days.",
    },
    faqs: [
      {
        q: "How much does a contractor answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as taking messages only or qualifying callers and booking estimates. We quote it after looking at your call logs.",
      },
      {
        q: "Will it work with our CRM or field software?",
        a: "Often, but it depends on what your software allows. Tell us which one you use and we will confirm what is possible before you commit. If it cannot be connected directly, bookings can go to a shared calendar and call summaries to text or email.",
      },
      {
        q: "Will it give callers a price for their project?",
        a: "No. It does not quote prices it was not given. It can state a fixed estimate fee or trip charge you approve, and for everything else it explains that you price the work after seeing it and books the visit.",
      },
      {
        q: "Can it tell a new lead from a client on an active job?",
        a: "Yes. It asks whether the caller is working with you already, and it can check your records if they are connected. Active clients, subcontractors, and suppliers are routed differently from new estimate requests.",
      },
      {
        q: "Can we use it only when we are on site or after hours?",
        a: "Yes. Common starting points are calls you have not answered after a few rings, evenings, and weekends. Your number stays the same, and you can widen the coverage once you have heard how it handles your calls.",
      },
    ],
    industry: "home-services",
    posts: ["estimate-follow-up-crm-unanswered-quotes", "capture-every-lead-centralize-crm-channels", "book-more-jobs-after-hours-missed-calls"],
  },
  {
    slug: "dental",
    name: "Dental Answering Service",
    seoTitle: "Dental Answering Service That Books Patients",
    seoDescription:
      "A dental answering service for lunch hours, evenings, and busy front desks: it books new patients and hygiene visits and sends urgent pain calls to your team.",
    h1: "Dental answering service that books patients while your desk is busy",
    lead: "New patients call at lunch, after work, and while your front desk is checking someone out. An AI receptionist answers those calls, books the chair, and passes anything clinical to your team.",
    intro: [
      "A dental front desk does two jobs at one counter: the patient standing there and the phone ringing behind them. The phone usually loses. The caller might be a new patient choosing a practice, and if nobody answers they try the next one on the list.",
      "A dental answering service covers those gaps. Ours goes past taking a message. The AI receptionist answers in your practice's name, asks whether the caller is new or returning, offers times that match the appointment type, and texts a confirmation. Toothache, swelling, and post-treatment worries go to a person.",
    ],
    calls: [
      {
        call: "New patient looking for a dentist",
        ai: "Asks the reason for the visit, how they plan to pay, and their preferred times, then books a new-patient exam",
        team: "A booked chair with contact and insurance details already collected",
      },
      {
        call: "Hygiene recall or overdue cleaning",
        ai: "Offers hygienist openings and books the right visit length",
        team: "A filled hygiene slot without outbound calls",
      },
      {
        call: "Severe pain, swelling, bleeding, or a knocked-out tooth",
        ai: "Follows your urgent script and connects or pages the on-call dentist. Trouble breathing or swallowing goes to 911",
        team: "An immediate alert with the symptoms in the patient's own words",
      },
      {
        call: "Insurance question",
        ai: "Notes the plan and answers only what you have approved, such as which networks you are in",
        team: "A task for your insurance coordinator, with the details filled in",
      },
      {
        call: "Cancellation or reschedule",
        ai: "Offers a new time during the same call and frees the old one",
        team: "An open slot you can fill, with the reason logged",
      },
    ],
    setup: [
      {
        title: "Map appointment types to chair time",
        detail: "A new-patient exam, a cleaning, and a crown seat need different lengths and different providers. The receptionist only offers slots that fit.",
      },
      {
        title: "Write the urgent script with your dentist",
        detail: "Your clinical team decides which symptoms mean tonight, tomorrow morning, or the emergency room. The receptionist applies the list and does not improvise.",
      },
      {
        title: "Agree what it may say about insurance",
        detail: "It can say which networks you take. It should not promise what a plan will cover.",
      },
      {
        title: "Turn on confirmations",
        detail: "Appointment confirmation texts and reminders go out automatically, and a patient can ask to move the visit instead of simply not turning up.",
      },
    ],
    limitsHeading: "What stays with your dental team",
    limits: [
      "Clinical advice, including medication and post-treatment questions.",
      "Coverage estimates and treatment costs that depend on an exam.",
      "Anxious patients who ask for a person. They get one, or a call back at a time they choose.",
    ],
    compareHeading: "AI, a live service, or another front desk hire?",
    compare: [
      "Another hire is the right answer when the desk is overwhelmed all day by people in the room. It does not help at 7 PM or on Saturday. A live answering service covers those hours, though most take messages, so your team starts Monday with a list of people to call back.",
      "An AI receptionist fits best where the calls are bookable: new patients, cleanings, and reschedules outside the hours your desk can cover. Lunch, evenings, and overflow are a low-risk place to begin, with the daytime phone left to your staff.",
    ],
    proof: {
      caseStudy: "specialized-neurology-practice",
      heading: "Built for a medical front desk first",
      detail: "Our closest published example is a neurology practice rather than a dental one. The approach carries over: sort callers by reason, stop them sharing clinical history the desk does not need, and escalate emergencies within seconds.",
    },
    faqs: [
      {
        q: "Do dentists use answering services?",
        a: "Yes, mostly for evenings, weekends, and lunch. The difference between services is what happens on the call: some take a message for the morning, while others, like ours, book the appointment on the spot.",
      },
      {
        q: "Is it HIPAA compliant?",
        a: "Ask every answering service the same questions before patient details pass through it: what is recorded, where it is kept, who can see it, and whether they will sign a business associate agreement. Raise it on your first call with us as well, and have your own counsel review the answers.",
      },
      {
        q: "Can it book into our practice management software?",
        a: "Bookings and patient details are written into your existing system with the call notes attached. Tell us which software you use, because the connection differs from one to the next.",
      },
      {
        q: "What does it cost?",
        a: "A setup fee plus a monthly fee that depends on call volume and on what it does: answering only, or answering, booking, and reminders. We quote after looking at your call logs.",
      },
      {
        q: "Will older patients accept it?",
        a: "Some will prefer a person, and the receptionist should offer that without a fight. Starting with after-hours calls is a gentle test, because the alternative at that hour is voicemail.",
      },
    ],
    industry: "healthcare",
    posts: ["ai-receptionist-vs-answering-service", "increase-repeat-bookings-database-reactivation-strategies", "how-much-does-an-ai-receptionist-cost"],
  },
  {
    slug: "medical-office",
    name: "Medical Office Answering Service",
    seoTitle: "Medical Office Answering Service, Day or Night",
    seoDescription:
      "A medical office answering service that sorts patient calls by reason, escalates emergencies in seconds, books visits, and keeps clinical questions with staff.",
    h1: "Medical office answering service with emergency rules built in",
    lead: "Patients call about appointments, refills, referrals, and symptoms, all on the same line. An AI receptionist sorts them, books the simple ones, and gets the serious ones to a person fast.",
    intro: [
      "A medical office answering service carries more risk than one for most businesses. One caller wants to move a visit and the next has chest pain. The service has to tell them apart quickly, say the right thing, and avoid collecting private information it does not need.",
      "So we build the limits first. Before the AI receptionist books anything, we agree which words stop the normal flow, who gets alerted, and what it must never ask or answer. Scheduling, directions, office hours, and refill requests are then handled inside those limits.",
    ],
    calls: [
      {
        call: "Possible emergency, such as chest pain, stroke signs, or trouble breathing",
        ai: "Stops the normal conversation and gives your emergency instruction, including calling 911",
        team: "An instant alert, if your protocol asks for one",
      },
      {
        call: "Symptoms that worry the patient but are not on the emergency list",
        ai: "Takes a name, number, and one-line reason, without offering advice",
        team: "A message to the nurse line or on-call clinician, in the order you set",
      },
      {
        call: "New appointment or follow-up",
        ai: "Offers times by visit type and provider, then confirms by text",
        team: "A booked visit with insurance details captured",
      },
      {
        call: "Prescription refill",
        ai: "Collects the medication name and pharmacy, and explains your usual turnaround",
        team: "A refill request in the queue you already check",
      },
      {
        call: "A hospital, lab, or another physician",
        ai: "Recognizes a professional caller and moves them ahead of routine calls",
        team: "A priority message or a direct transfer",
      },
    ],
    setup: [
      {
        title: "Agree the emergency list",
        detail: "Your clinicians choose the symptoms and phrases that trigger the emergency instruction. That list is theirs to approve and update.",
      },
      {
        title: "Limit what it collects",
        detail: "The receptionist gathers what the desk needs to act and steers callers away from sharing a full medical history on a recorded line.",
      },
      {
        title: "Route by reason",
        detail: "Appointments, refills, referrals, and billing go to different places, so nobody sorts one long message log in the morning.",
      },
      {
        title: "Test it with your hardest calls",
        detail: "Before launch, your staff call in as confused, upset, and urgent patients. The flow goes live once they are comfortable with how it responds.",
      },
    ],
    limitsHeading: "What stays with your clinical staff",
    limits: [
      "Any judgment about symptoms, test results, or medication.",
      "Decisions about who can wait. The receptionist applies your rules and does not weigh cases.",
      "Difficult conversations. A distressed patient should reach a person.",
    ],
    compareHeading: "AI or a live medical answering service?",
    compare: [
      "Live medical answering services offer trained operators, and for a practice whose night calls are mostly clinical, a nurse triage line may be the better choice. We will say so if that is what your call log shows.",
      "An AI receptionist earns its place when most calls are administrative: appointments, refills, directions, and insurance. It answers at once, applies the same emergency rule on every call, and leaves a written record. The two can also work together, with AI on the office line and a clinical service behind it.",
    ],
    proof: {
      caseStudy: "specialized-neurology-practice",
      heading: "Emergency escalation in under 5 seconds",
      detail: "At a neurology practice on the East Coast, escalating an urgent call used to take 2 to 3 minutes. The AI receptionist listens for stroke and seizure signs throughout the call, and the office manager now saves more than 20 hours a week.",
    },
    faqs: [
      {
        q: "What is a medical office answering service?",
        a: "It answers patient calls when your staff cannot: after hours, at lunch, or when every line is busy. Traditional services take messages for the on-call clinician. An AI receptionist also books visits, takes refill requests, and routes each call by its reason.",
      },
      {
        q: "How does it handle emergencies?",
        a: "Your clinicians approve a list of symptoms and phrases. If one comes up, the receptionist stops everything else and gives your emergency instruction, including calling 911, and alerts your team if your protocol says so.",
      },
      {
        q: "Is it HIPAA compliant?",
        a: "Compliance depends on how a service is set up and on the agreements in place, so ask any provider what is recorded, where it is stored, who has access, and whether they sign a business associate agreement. Ask us on the first call too, and have your counsel review it before patient calls go through.",
      },
      {
        q: "How much does a medical answering service cost?",
        a: "Live services usually bill per minute or per call. We charge a setup fee and a monthly fee based on your call volume and what the receptionist handles. The quote follows a look at your call logs.",
      },
      {
        q: "Can it cover several providers or locations?",
        a: "Yes. Each provider can have their own visit types, hours, and on-call rules, and callers are asked which office or doctor they need.",
      },
    ],
    industry: "healthcare",
    posts: ["book-more-jobs-after-hours-missed-calls", "ai-receptionist-vs-answering-service", "ai-answering-service-for-small-business"],
  },
  {
    slug: "veterinary",
    name: "Veterinary Answering Service",
    seoTitle: "Veterinary Answering Service for Vet Clinics",
    seoDescription:
      "A veterinary answering service that books new clients and vaccine visits, sends refill requests to your team, and follows your emergency rules after hours.",
    h1: "Veterinary answering service that follows your emergency rules",
    lead: "Pet owners call about vaccines, refills, boarding, and a dog that just ate something it should not have, all on the same line. An AI receptionist books the routine calls and gives the urgent ones your clinic's instruction straight away.",
    intro: [
      "A vet clinic's phone mixes the routine and the frightening. One caller wants to book a puppy's vaccines, the next has a cat that will not settle after surgery, and the next says their dog got into the chocolate. At lunch, during surgeries, and after closing, many of those calls go to voicemail, and a worried owner will not wait for a call back.",
      "A veterinary answering service has to tell those calls apart without pretending to be a vet. Ours does not triage. Your veterinarians write the emergency rules, and when a caller's words match them, the AI receptionist gives your chosen instruction, such as the address and number of the emergency hospital you refer to, and alerts your on-call vet if you have one. Everything else, from new-client exams to boarding stays, is booked or routed the way your team would handle it. That is what an answering service for veterinarians should do: answer every call and leave the medicine to the medical team.",
    ],
    calls: [
      {
        call: "Possible emergency, such as a toxin or medication ingestion, trouble breathing, a pet hit by a car, or a swollen belly with retching",
        ai: "Stops the normal call and gives your written instruction, such as the emergency hospital's address and number, without judging how serious it is",
        team: "An immediate alert to the on-call vet, if your clinic uses one, with the owner's words and contact details",
      },
      {
        call: "New client, or a new puppy or kitten",
        ai: "Takes the owner's details and the pet's species, breed, and age, then books a new-client exam or vaccine visit in the right slot",
        team: "A booked appointment with the pet's details collected, plus a request for previous records if you want one",
      },
      {
        call: "Prescription or prescription diet refill",
        ai: "Collects the pet's name, the medication or food, and how the owner wants to pick it up, then explains your usual turnaround. It never approves a refill",
        team: "A refill request in the queue your team already checks",
      },
      {
        call: "Existing client with a post-surgery or lab-result question",
        ai: "Takes the question in the owner's words and says when to expect a call back, without commenting on the pet's condition",
        team: "A message to the treating vet or technician, marked so post-surgery calls are seen first",
      },
      {
        call: "Boarding, grooming, or a question about prices",
        ai: "Books boarding or grooming if you offer them, and quotes only the prices you have provided, such as a standard exam fee",
        team: "A booked stay or groom, or a callback request for any price that depends on an exam",
      },
    ],
    setup: [
      {
        title: "Write the emergency rules with your veterinarians",
        detail: "Your vets choose the words and situations that trigger the emergency instruction, and what that instruction is: come in now during open hours, or the after-hours emergency hospital's address and number. The receptionist applies the list and does not improvise.",
      },
      {
        title: "Map appointment types to the schedule",
        detail: "Wellness exams, vaccine visits, sick visits, and surgery drop-offs need different lengths and sometimes different doctors. The receptionist only offers slots that fit, and new clients get the longer visit you set.",
      },
      {
        title: "Route by reason",
        detail: "Refills, post-surgery questions, lab results, boarding, and billing go to the people who handle them, so nobody sorts one long voicemail list in the morning.",
      },
      {
        title: "Agree what it may say and who sees what",
        detail: "Give it your hours, services, boarding vaccine requirements, and any prices you are happy to share. If a caller asks something outside that list, it books a callback instead of guessing. Client and patient details are handled carefully, and access to call records is set up with your clinic.",
      },
    ],
    limitsHeading: "What stays with your veterinary team",
    limits: [
      "Medical advice and triage. The receptionist does not decide whether a pet needs to be seen, whether something it ate is dangerous, or what to give at home. It applies your written rules and nothing else.",
      "Refills and prescriptions. Requests go to your team for approval, and the receptionist never approves, changes, or promises one.",
      "Emergencies. They follow the rules your clinic writes, and the caller gets your instruction at once instead of being kept on the line with the AI. If you use an on-call vet, they are alerted at the same time.",
      "Texting owners afterward, such as reminders and recall messages, without their consent. Follow-up texts should follow consent and opt-out rules, so have counsel review how yours are set up.",
    ],
    compareHeading: "AI or a live veterinary answering service?",
    compare: [
      "Live answering services give pet owners a human voice, and some specialize in veterinary calls. They usually charge per minute or per call, and most take a message, so the owner of a new puppy still waits for a callback before anything is booked. If your clinic wants clinically trained people talking owners through urgent situations at night, a staffed veterinary triage line may be the better choice, and we will say so if your call log points that way.",
      "An AI receptionist fits best when most calls are routine: appointments, vaccines, refills, boarding, and directions. It answers at once, applies the same emergency rule on every call, and leaves a written record. Lunch, surgery hours, and evenings are a low-risk place to start, with the daytime phone left to your front desk. The two can also work together, with AI on the main line and a clinical service behind it.",
    ],
    faqs: [
      {
        q: "How much does a veterinary answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as answering only or answering, booking, and refill intake. We quote it after looking at your call logs.",
      },
      {
        q: "Does it work with our practice management software?",
        a: "It depends on the software and what it allows. Tell us which one you use and we will confirm what is possible before you commit. If it cannot be connected directly, bookings and call summaries can be sent to your team by email or text.",
      },
      {
        q: "How does it handle a pet emergency?",
        a: "Your veterinarians write the emergency rules: the situations, such as a toxin ingestion, trouble breathing, or a pet hit by a car, and the instruction for each. When a caller's words match, the receptionist stops the normal call, gives that instruction, such as the emergency hospital's address and number, and alerts your on-call vet if you use one. It does not keep the owner on the line asking questions.",
      },
      {
        q: "Does it give medical advice?",
        a: "No. It does not suggest treatments, say whether something is safe for a pet, or decide whether a visit can wait. Medical questions go to your team as messages, and anything on your emergency list gets your emergency instruction.",
      },
      {
        q: "Do vet clinics use answering services?",
        a: "Yes, mostly for evenings, weekends, lunch, and surgery hours when the front desk is busy. The difference between services is what happens on the call: some take a message for the morning, while others, like ours, book the appointment or send the request to the right person during the call.",
      },
    ],
    industry: "healthcare",
    posts: ["ai-receptionist-vs-answering-service", "book-more-jobs-after-hours-missed-calls", "how-much-does-an-ai-receptionist-cost"],
  },
  {
    slug: "law-firm",
    name: "Law Firm Answering Service",
    seoTitle: "Law Firm Answering Service for New Client Calls",
    seoDescription:
      "A law firm answering service that takes new client calls after hours, records matter type and deadlines, and books the consultation without giving legal advice.",
    h1: "Law firm answering service for the calls that come in after five",
    lead: "People often call a lawyer once the day is over and the problem is all they can think about. An AI receptionist takes that call, records what the attorney needs, and holds a consultation slot.",
    intro: [
      "Someone who has just been arrested, served, or hurt may call several firms in a row. The one that answers and asks sensible questions has a real advantage over the one that calls back at ten the next morning.",
      "A law firm answering service has to capture that caller without creating new problems. It must not give legal advice, must not suggest the firm has taken the case, and should get the names needed for a conflict check before anyone discusses details. Our AI receptionist works from an intake script your attorneys approve, one for each practice area.",
    ],
    calls: [
      {
        call: "New matter inside your practice areas",
        ai: "Takes the matter type, the key dates, the other party's name, and how to reach the caller, then holds a consultation slot",
        team: "A structured intake summary for the responsible attorney",
      },
      {
        call: "A deadline is close: a court date, a response due, an arrest",
        ai: "Asks for the date first and marks the call urgent under your rule",
        team: "A direct call or text to the attorney on duty",
      },
      {
        call: "Existing client asking for an update",
        ai: "Takes the matter name and the question, and does not discuss the case",
        team: "A message to the right paralegal or attorney",
      },
      {
        call: "A matter you do not handle",
        ai: "Says so politely and gives the referral wording you approve",
        team: "A log entry, so you can see what people ask for",
      },
      {
        call: "Opposing counsel, a court, or an adjuster",
        ai: "Takes the name, matter, and callback details without confirming anything",
        team: "A flagged message, kept apart from new-client intake",
      },
    ],
    setup: [
      {
        title: "Write one intake script per practice area",
        detail: "A family law caller and an injury caller need different questions. Short scripts work best: enough to qualify and check for conflicts, and no more.",
      },
      {
        title: "Put the conflict check in the right place",
        detail: "The receptionist collects the parties' names early and leaves the check itself to your staff. The consultation is held, not confirmed, until they clear it.",
      },
      {
        title: "Approve the disclaimers",
        detail: "Your firm decides how the receptionist explains that it is not a lawyer and that calling does not create an attorney-client relationship.",
      },
      {
        title: "Follow up on unsigned engagements",
        detail: "When a consultation ends without a signed agreement, the system can send the reminders you have approved and stop as soon as the person replies.",
      },
    ],
    limitsHeading: "What stays with your attorneys",
    limits: [
      "Legal advice, predictions, and opinions on whether someone has a case.",
      "The conflict check decision and the decision to accept a client.",
      "Fee quotes beyond the consultation terms you publish.",
    ],
    compareHeading: "AI or a live legal answering service?",
    compare: [
      "Some callers are frightened or grieving, and a trained human voice matters to them. For a firm with a high share of those calls, a live service or an on-call paralegal can be the right decision.",
      "An AI receptionist is strongest on consistency and speed. It asks every question on the script every time, answers several callers at once, and writes the intake straight into your pipeline. One workable split is staff by day and AI after hours, with a person reached on request.",
    ],
    faqs: [
      {
        q: "How much does a law firm answering service cost?",
        a: "Legal answering services usually bill per minute, per call, or per qualified intake. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does. We quote it once we have seen how many calls you get and when they arrive.",
      },
      {
        q: "Can it run a conflict check?",
        a: "It collects the names your staff need for one. Checking them, and deciding what to do with the result, stays with your firm.",
      },
      {
        q: "What about confidentiality and privilege?",
        a: "Keep the intake script short, so sensitive facts are saved for the attorney, and ask any provider how calls are recorded, stored, and deleted. Rules differ by state, so have your firm review the script and the data handling before launch.",
      },
      {
        q: "Will callers know it is AI?",
        a: "We recommend saying so plainly in the greeting. Some states regulate this, and people who discover it halfway through a call trust you less.",
      },
      {
        q: "Can it handle several practice areas?",
        a: "Yes. The first questions establish the type of matter, and the call then follows the script for that area and goes to the attorney who covers it.",
      },
    ],
    industry: "professional-firms",
    posts: ["ai-receptionist-vs-answering-service", "ai-answering-service-for-small-business", "how-much-does-an-ai-receptionist-cost"],
  },
  {
    slug: "insurance-agency",
    name: "Insurance Agency Answering Service",
    seoTitle: "Insurance Agency Answering Service for Agents",
    seoDescription:
      "An insurance agency answering service that gathers quote details, books licensed agents, gives claims callers the carrier's line, and logs service requests.",
    h1: "Insurance agency answering service that sends every call to the right desk",
    lead: "Insurance callers want very different things: a quote, help after an accident, a new ID card, or to cancel. An AI receptionist finds out which, gathers what your team needs, and passes each call to the right person.",
    intro: [
      "An insurance agency answering service handles a mix that most businesses do not. A shopper wants a quote on Saturday morning. A client has just been in an accident and wants to know what to do. Another needs a certificate of insurance before a job starts tomorrow. Each of those calls belongs with a different person, and many arrive after your office has closed.",
      "A message pad treats them all the same. Our AI receptionist works from a script your agency approves: it gathers the details your quoting needs and books a call with a licensed agent, gives a client with a claim the carrier's 24/7 claims number you provide, and turns policy service requests into tasks for your CSRs. It does not quote, bind, or say whether something is covered. Those decisions stay with your licensed staff.",
    ],
    calls: [
      {
        call: "Quote request for auto, home, renters, or a small business",
        ai: "Collects the details your quoting needs, such as drivers, vehicles, property address, current carrier, and renewal date, then books a call with a licensed agent",
        team: "A booked quote call with the information already gathered, so the agent can prepare before the conversation",
      },
      {
        call: "An accident, a theft, or damage to a home or vehicle",
        ai: "Checks that everyone is safe and sends anyone hurt to 911 first, gives the carrier's 24/7 claims number you provide, and takes the basic details without saying what is covered",
        team: "An alert to the client's account manager with the date, what happened, and the carrier",
      },
      {
        call: "ID card, adding a driver or vehicle, or a certificate of insurance",
        ai: "Takes the policy, the change requested, and any deadline, and explains that a person will confirm the change",
        team: "A service task for your CSRs, with certificate holder details and due dates filled in",
      },
      {
        call: "Billing or payment question",
        ai: "Answers only what you have approved and points the caller to your agency's payment process instead of taking card details",
        team: "A task for the account manager when a client says a payment is late or a policy may lapse",
      },
      {
        call: "Cancellation, a renewal increase, or a request to shop the policy",
        ai: "Asks the reason and the renewal date, and does not process the cancellation",
        team: "A retention callback for the account manager, marked so it is handled before the renewal date",
      },
    ],
    setup: [
      {
        title: "Write the quote intake by line of business",
        detail: "A personal auto quote, a homeowners quote, and a small commercial quote need different details. Keep each list to what your agents actually need before the first conversation.",
      },
      {
        title: "Load the claims number for each carrier you write",
        detail: "The receptionist gives the client the right carrier's claims line along with your agency's own instructions. If the caller does not know their carrier, it takes their details and alerts the account manager instead of guessing.",
      },
      {
        title: "Route service work to the right CSR",
        detail: "By client, by line of business, or by the split your office already uses. Certificate requests with a job start date are marked so they are handled first.",
      },
      {
        title: "Approve the script with your compliance contact",
        detail: "Your agency decides how the receptionist explains that it is not a licensed agent, what it may say about carriers and products, and when a caller is passed to a person. Licensing rules differ by state, so have counsel or your compliance contact review it before launch.",
      },
    ],
    limitsHeading: "What stays with your licensed staff",
    limits: [
      "Coverage opinions, quotes, binding, and policy changes. Only licensed staff should handle those, and state licensing rules apply, so have counsel or your compliance contact review the script.",
      "Claims decisions. Claims go through the carrier's process, and the receptionist passes the call to a person rather than saying what a policy will pay.",
      "Card and bank details. The AI receptionist does not take them unless your agency's own secure payment link is used, and the safest default is to send clients to your agency's payment process.",
      "Calling or texting callers afterward without their consent. Follow-up messages should follow consent and opt-out rules, so have counsel review how yours are set up.",
    ],
    compareHeading: "AI or a live insurance answering service?",
    compare: [
      "Live services give callers a human voice, and some offer an answering service for insurance agents specifically. They usually charge per minute or per call, and most take a message and pass it on, so a quote shopper still waits for a callback and may phone another agency in the meantime.",
      "The AI receptionist asks every quote question on your list, answers several callers at once, and books straight into an agent's calendar. It is a weaker fit if most of your calls come from long-standing clients who expect to reach their own account manager. Look at a week of your calls to see how many were new quote requests and how many were service work.",
    ],
    faqs: [
      {
        q: "How much does an insurance agency answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as taking messages only or gathering quote details and booking calls. We quote it after looking at your call logs.",
      },
      {
        q: "Does it work with our agency management system?",
        a: "It depends on what your system allows. Tell us which one you use and we will confirm what is possible before you commit. If it cannot be connected directly, quote details and service requests can be sent to your team by email or text.",
      },
      {
        q: "What happens when a client calls about a claim?",
        a: "It checks that everyone is safe, gives the claims number for that client's carrier, and takes a short note of what happened. It does not say whether the loss is covered. The account manager gets an alert so a person can follow up.",
      },
      {
        q: "Can it quote or bind a policy?",
        a: "No. Quoting, binding, and coverage advice stay with your licensed staff. The receptionist gathers the details your agents need and books the conversation, so the quote can start sooner.",
      },
      {
        q: "Does it suit independent and captive agencies?",
        a: "Both. An independent agency can give it the claims numbers and service rules for each carrier it writes. A captive agency usually follows one carrier's process, which keeps the script simpler. Either way, calls are answered in your agency's name.",
      },
    ],
    industry: "professional-firms",
    posts: ["ai-receptionist-vs-answering-service", "ai-answering-service-for-small-business", "how-much-does-an-ai-receptionist-cost"],
  },
  {
    slug: "property-management",
    name: "Property Management Answering Service",
    seoTitle: "Property Management Answering Service, 24/7",
    seoDescription:
      "A property management answering service that separates real maintenance emergencies from requests that can wait, logs every tenant call, and books showings.",
    h1: "Property management answering service that knows what can wait",
    lead: "Tenants call at midnight about floods and about squeaky doors. An AI receptionist finds out which it is, dispatches the emergencies, and logs the rest for the morning.",
    intro: [
      "Property managers get calls from three groups who want different things: tenants with a problem, prospects who want to see a unit, and owners and vendors who need an answer. After hours, all of them reach the same phone, and usually the same tired person.",
      "A property management answering service should protect that person's sleep without missing the call that matters. Our AI receptionist asks the tenant what is happening, checks it against your emergency list, and either pages the right vendor or creates a clear maintenance request. Leasing calls get a showing time instead of a voicemail.",
    ],
    calls: [
      {
        call: "Flooding, a sewage backup, or no heat in winter",
        ai: "Gets the property, unit, and access details, asks whether the water is off, and applies your emergency rule",
        team: "A page to the on-call technician or the vendor for that building",
      },
      {
        call: "Fire, a gas smell, or a break-in",
        ai: "Tells the caller to get to safety and call 911 or the gas utility first",
        team: "An immediate alert to the manager on duty",
      },
      {
        call: "Broken appliance, dripping tap, noise complaint",
        ai: "Logs the request with unit, description, and permission to enter, and says when to expect a reply",
        team: "A maintenance request ready to assign in the morning",
      },
      {
        call: "Lockout",
        ai: "Explains your lockout policy and any fee before sending anyone",
        team: "A dispatch only if the tenant accepts the charge",
      },
      {
        call: "Prospect asking about a listing",
        ai: "Answers from the listing details you provide and books a showing",
        team: "A showing on the calendar with contact details and move-in date",
      },
    ],
    setup: [
      {
        title: "Write the emergency list by season and building",
        detail: "No air conditioning may be routine in May and urgent in August, and a high-rise has different risks from a duplex. The list can differ for each property.",
      },
      {
        title: "Match vendors to properties",
        detail: "Each building can have its own plumber, electrician, and locksmith, plus a backup if the first does not respond.",
      },
      {
        title: "Always ask for the unit and permission to enter",
        detail: "Those two missing details cause a second call and a wasted visit. The receptionist does not end a maintenance call without asking for them.",
      },
      {
        title: "Keep leasing apart from maintenance",
        detail: "Prospects go to a showing calendar and a follow-up sequence. Tenants go to maintenance. Owners reach their manager.",
      },
    ],
    limitsHeading: "What stays with your managers",
    limits: [
      "Decisions about rent, deposits, notices, and lease terms.",
      "Screening or judging applicants. Every prospect gets the same facts and the same booking options, which matters under fair housing rules.",
      "Approving spending above the limit you set for after-hours work.",
    ],
    compareHeading: "AI or a live property management answering service?",
    compare: [
      "Live services know how to calm an upset tenant, and some specialize in property management. They usually charge per call, per minute, or per unit, and their operators follow the same emergency list you would give us.",
      "The AI receptionist is a good fit when most after-hours calls turn out not to be emergencies, because it can take the time to ask, log the request properly, and let your on-call person sleep. Use your own call log to decide: count how many of last month's night calls really needed someone that night.",
    ],
    proof: {
      caseStudy: "ez-cribs",
      heading: "After-hours calls answered at EZ Cribs",
      detail: "EZ Cribs is a renovation business rather than a property manager, but the problem was the same: 45% of its calls came in outside office hours. The AI receptionist checks the live calendar, books on the spot, and answers in the caller's language.",
    },
    faqs: [
      {
        q: "How much does a property management answering service cost?",
        a: "Providers charge per minute, per call, or per unit each month. Ours is a setup fee plus a monthly fee based on call volume and how much the receptionist handles, such as maintenance only or maintenance and leasing. We quote it from your call logs.",
      },
      {
        q: "How does it decide what is an emergency?",
        a: "By your list. It asks what is happening, whether it is getting worse, and whether anyone is at risk, then follows the rule for that property. If an answer is unclear, you can choose to have it treat the call as urgent.",
      },
      {
        q: "Does it connect to our property management software?",
        a: "Call details can be written into the tools you already use, or sent as a structured request by email or text. Tell us which platform you run and we will confirm what is possible before you commit.",
      },
      {
        q: "Can it cover several properties under different names?",
        a: "Yes. Calls can be answered in each property's name, with that building's rules, vendors, and listings.",
      },
      {
        q: "Can it handle leasing calls too?",
        a: "Yes. It answers from the listing details you give it, books showings, and passes the prospect into your follow-up. It gives every caller the same information and leaves decisions about applicants to your team.",
      },
    ],
    industry: "real-estate",
    posts: ["book-more-jobs-after-hours-missed-calls", "stop-every-simultaneous-missed-call-answering", "how-much-does-an-ai-receptionist-cost"],
  },
  {
    slug: "real-estate",
    name: "Real Estate Answering Service",
    seoTitle: "Real Estate Answering Service for Agents & Teams",
    seoDescription:
      "A real estate answering service that picks up sign calls and buyer inquiries 24/7, qualifies each caller, and books showings and listing appointments.",
    h1: "Real estate answering service that turns sign calls into showings",
    lead: "Buyers call about a listing while you are at another showing, at dinner, or asleep. An AI receptionist answers in your name, asks the right questions, and puts the appointment on your calendar.",
    intro: [
      "Real estate calls arrive at the worst times. A buyer sees your sign on a Saturday, a seller wonders what their home is worth on a Tuesday night, and a cooperating agent needs an answer about an offer while you are in a closing. If the phone goes to voicemail, the buyer calls the next number on the next sign.",
      "A real estate answering service has to do more than take a message. Our AI receptionist answers from the listing details you give it, asks your qualifying questions, such as timeline, financing, and whether the caller already works with an agent, and books a showing or a listing appointment. Calls that need you now, such as an offer deadline or a problem with a deal under contract, reach you right away. Teams use it as an AI receptionist for real estate across every agent's listings.",
    ],
    calls: [
      {
        call: "Sign call or online inquiry about a listing",
        ai: "Answers from the listing details you provide, asks timeline, financing, and whether they have an agent, and offers showing times",
        team: "A booked showing in the listing agent's calendar, with the caller's answers attached",
      },
      {
        call: "Homeowner asking what their home is worth",
        ai: "Takes the address, timeline, and reason for selling, without guessing at a price",
        team: "A listing appointment, or a callback request if you prefer to qualify sellers yourself",
      },
      {
        call: "Buyer who wants to start looking",
        ai: "Asks the areas, budget range, timeline, and whether they are pre-approved",
        team: "A buyer consultation on the calendar and a new contact in your CRM with the source noted",
      },
      {
        call: "Agent calling about an offer, a showing, or a deadline",
        ai: "Takes the property, the agent's details, and the deadline, and flags it as urgent",
        team: "An immediate text or call to the listing agent",
      },
      {
        call: "Client under contract with an inspection, appraisal, or closing question",
        ai: "Takes the details and passes them to their agent or transaction coordinator",
        team: "A message from a known client, marked so it is answered first",
      },
    ],
    setup: [
      {
        title: "Give it your listings",
        detail: "Address, price, beds and baths, status, and showing instructions for each active listing. It answers only from what you provide, so keeping status current stops it booking a home that is already under contract.",
      },
      {
        title: "Decide who gets each lead",
        detail: "By listing agent, by area, in rotation, or to an inside sales agent first. Leads can also go to whoever is on duty that evening or weekend.",
      },
      {
        title: "Write your qualifying questions",
        detail: "Timeline, financing, and current representation are common. Asking whether a caller already works with an agent early avoids awkward follow-up later.",
      },
      {
        title: "Connect it to your CRM and follow-up",
        detail: "Each caller is saved with the source, such as a sign call or a portal inquiry, so your follow-up starts the same day instead of when someone gets to the voicemail.",
      },
    ],
    limitsHeading: "What stays with your agents",
    limits: [
      "Pricing opinions and valuations. It books the appointment and leaves the number to the agent who has seen the home.",
      "Offers, negotiation, and contract questions. Those calls are flagged and sent to a person straight away.",
      "Anything about the people in a neighborhood or which area suits a buyer. Every caller gets the same facts about a listing and the same booking options, which matters under fair housing rules. Have your broker or counsel review the script.",
      "Texting callers afterward without their consent. Follow-up messages should follow consent and opt-out rules, so have counsel review how yours are set up.",
    ],
    compareHeading: "AI or a live real estate answering service?",
    compare: [
      "Live answering services give callers a human voice, and some specialize in real estate. They usually charge per minute or per call, and most take a message and pass it on, so the buyer still waits for a callback before anything is booked.",
      "The AI receptionist can answer several callers at once, ask the same qualifying questions every time, and book straight into an agent's calendar. It is a weaker fit if most of your calls are from existing clients who expect to reach their own agent. Look at a week of your calls to see how many were new buyers and sellers.",
    ],
    proof: {
      caseStudy: "sabra-home-buyers",
      heading: "AI seller follow-up at Sabra Home Buyers",
      detail: "Sabra Home Buyers needed outbound follow-up rather than an answering service, but the work is closely related: an AI specialist in GoHighLevel qualifies each seller on timeline, condition, motivation, and price, then books the appointment in real time.",
    },
    faqs: [
      {
        q: "How much does a real estate answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as taking messages only or qualifying callers and booking showings. We quote it after looking at your call logs.",
      },
      {
        q: "Does it work with our real estate CRM?",
        a: "Often, but it depends on what your CRM allows. Tell us which one you use and we will confirm what is possible before you commit. If it cannot be connected directly, new leads and call summaries can be sent by email or text.",
      },
      {
        q: "Can it answer questions about our listings?",
        a: "Yes, from the details you give it: price, size, status, showing instructions, and anything else you choose to share. If a caller asks something it does not know, it says so and books a callback instead of guessing.",
      },
      {
        q: "Is it for solo agents or teams?",
        a: "Both. A solo agent might use it for evenings and weekends only. A team can answer every listing in each agent's name and route leads by agent, area, or rotation.",
      },
      {
        q: "Is it the same as hiring an inside sales agent?",
        a: "It covers part of the job: an instant answer, the qualifying questions, and the appointment. Our real estate follow-up service covers the rest, which is texting and calling old leads again until they are ready.",
      },
    ],
    industry: "real-estate",
    posts: ["five-minute-rule-lead-to-human", "capture-every-lead-centralize-crm-channels", "book-more-jobs-after-hours-missed-calls"],
  },
  {
    slug: "auto-repair",
    name: "Auto Repair Answering Service",
    seoTitle: "Auto Repair Answering Service for Busy Shops",
    seoDescription:
      "An auto repair answering service that picks up while your crew is in the bays, takes the vehicle details and symptoms, and books the drop-off.",
    h1: "Auto repair answering service for calls that come in while you are under a car",
    lead: "The phone rings while your advisor is at the counter and your techs have their hands full. An AI receptionist picks up, gets the vehicle and the problem, and books the drop-off.",
    intro: [
      "A repair shop's phone is busiest when the shop is. Drop-offs in the morning and pickups in the late afternoon put customers at the counter and callers on the line at the same time, and one service advisor cannot talk to both. The caller with a grinding noise tries the next shop.",
      "An automotive answering service has to do more than write down a name and number. A useful intake has the year, make, and model, what the car is doing, whether it can be driven, and when the owner can bring it in. Our AI receptionist asks for those details, books the visit by your shop's rules, and leaves diagnosis and pricing to your people.",
    ],
    calls: [
      {
        call: "New problem: a noise, a leak, or a warning light",
        ai: "Takes year, make, model, mileage, and symptoms in the caller's own words, then offers a drop-off time",
        team: "A booked visit with intake notes the technician can read before the car arrives",
      },
      {
        call: "Car will not start, or does not feel safe to drive",
        ai: "Asks where the car is and whether everyone is safe, then follows your towing rule",
        team: "An alert with the location, the vehicle, and a callback number",
      },
      {
        call: "Oil change, tires, brakes, or scheduled maintenance",
        ai: "Books the service into the slots you set aside for quick jobs",
        team: "An appointment on the calendar and a reminder scheduled for the customer",
      },
      {
        call: "\"Is my car ready?\"",
        ai: "Takes the name and vehicle and passes the question to your advisor",
        team: "One clear message to answer instead of a string of voicemails",
      },
      {
        call: "Approving or declining an estimate",
        ai: "Transfers to the advisor, or books a callback if nobody is free",
        team: "A flagged call, so a car on a lift is not left waiting for an answer",
      },
    ],
    setup: [
      {
        title: "Set capacity by job type",
        detail: "Ten oil changes and ten diagnostics are very different days. You decide how many of each you take, and the receptionist books within those limits.",
      },
      {
        title: "List what you work on",
        detail: "Tell us the makes, services, and vehicle types you turn away, such as diesel, hybrid, or heavy trucks. Those callers hear it on the phone, not at your counter.",
      },
      {
        title: "Agree on what it may say about price",
        detail: "It can state your diagnostic fee and any fixed-price services you approve. For everything else it explains that the shop needs to see the car first.",
      },
      {
        title: "Choose when it picks up",
        detail: "Common starting points are after closing, weekends, and any call your counter has not answered after a few rings. Your number stays the same.",
      },
    ],
    limitsHeading: "What stays with your advisors and technicians",
    limits: [
      "Diagnosis over the phone. It records symptoms and does not guess at the cause.",
      "Estimates and repair approvals. A customer agreeing to spend money should be talking to your advisor.",
      "Whether a car is safe to drive. It can suggest not driving and offer your towing contact, and the judgment belongs to a technician.",
      "Comebacks and complaints. Those callers go to a person, with the call notes attached.",
    ],
    compareHeading: "AI or a live automotive answering service?",
    compare: [
      "A live answering service gives callers a human voice, which matters to customers who are stressed about a breakdown. Ask how the operators handle vehicle details, because a message that says \"car making noise, call back\" leaves your advisor to start the conversation again.",
      "An AI receptionist asks the same intake questions on every call, can answer several callers during the morning rush, and can book against your calendar. It is a weaker fit for shops where most calls are about cars already in the bay, since those need someone who can walk over and look. Check a week of your own calls to see which kind you get.",
    ],
    faqs: [
      {
        q: "How much does an auto repair answering service cost?",
        a: "Live services usually charge by the minute or by the call. Ours is a setup fee plus a monthly fee based on call volume and what the receptionist does, such as taking messages only or booking into your calendar and updating your records. We quote it after looking at your call logs.",
      },
      {
        q: "Does it connect to our shop management software?",
        a: "Often, but it depends on what your software allows. Tell us which system you run and we will confirm what is possible before you commit. If it cannot be connected directly, bookings can go to a shared calendar and call summaries to text or email.",
      },
      {
        q: "Will it quote repairs over the phone?",
        a: "Only the fixed prices you approve, such as a diagnostic fee or a standard oil change. For anything else it books the car in, so your advisor can quote after an inspection.",
      },
      {
        q: "Can it handle several calls during the morning rush?",
        a: "Yes. Each caller is answered separately, so someone calling at 8 AM does not wait behind another call or reach a busy line.",
      },
      {
        q: "Does it work for mobile mechanics and body shops?",
        a: "Yes, with different questions. A mobile mechanic needs the address and room to work around the vehicle. A body shop needs photos, insurance details, and an estimate appointment. We write the call flow around the work you do.",
      },
    ],
    industry: "automotive",
    posts: ["stop-every-simultaneous-missed-call-answering", "book-more-jobs-after-hours-missed-calls", "increase-repeat-bookings-database-reactivation-strategies"],
  },
];

export const getAnsweringPage = (slug: string) => answeringPages.find((p) => p.slug === slug);
export const answeringPagesForIndustry = (industry: string) => answeringPages.filter((p) => p.industry === industry);
