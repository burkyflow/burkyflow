---
title: "Missed Call Text Back: Templates and Setup"
seoTitle: "Missed Call Text Back: Templates and 10DLC Setup"
date: "2027-04-13"
description: "Missed call text back, set up right: send timing, example templates for six trades, the reply flow, and the 10DLC registration that decides if texts arrive."
slug: "missed-call-text-back"
category: "Missed Calls"
tags: ["Missed Call Text Back", "SMS", "A2P 10DLC", "Small Business"]
keywords: ["missed call text back", "missed call text back template", "a2p 10dlc registration", "what is a2p 10dlc", "missed call text back software", "missed call text back service"]
faqs:
  - question: "How fast should a missed call text back go out?"
    answer: "Aim for under a minute after the call rings out. In GoHighLevel the text follows the incoming call timeout, and HighLevel suggests 10 to 20 seconds for that timeout. A longer timeout makes the text late. A shorter one can cut off staff who were reaching for the phone."
  - question: "What should a missed call text back message say?"
    answer: "Five parts: your business name, a line about the missed call, one question, a clear next step, and an opt-out line such as \"Reply STOP to opt out.\" Keep it under 160 plain characters, with no emoji or curly quotes, so it sends as one segment. Leave out offers and promotions."
  - question: "Do I need 10DLC registration for missed call text back?"
    answer: "If you text from a US local 10-digit number through a business texting platform, yes. Carriers expect that traffic to be registered, and Twilio blocks texts from local numbers that are not linked to an approved campaign. Toll-free numbers go through toll-free verification instead. Either way, finish it before you switch the feature on."
  - question: "Can missed call text back book the appointment by itself?"
    answer: "Only if the reply flow does the booking. The first text just starts the conversation. A booking link, a person, or an AI Receptionist has to finish the job. If nobody watches the replies and nothing books, the text buys you time and nothing more."
  - question: "Why do I get a text when I miss a call to a business?"
    answer: "The business uses missed call text back. When your call to its line goes unanswered, its phone system texts you from the number you dialed so you do not have to call again. You can reply to say what you need, or reply STOP and the texts from that business should end."
  - question: "Can you text back a number you don't know?"
    answer: "If an unknown number just called your business, a short reply about that call is closer to a conversation than to marketing. Keep the text about the call, name your business and honor STOP. Do not add that number to promotions unless the person agrees to them separately. Rules depend on the situation, so have counsel review your setup."
image: "/images/blog/missed-call-text-back.webp"
---

Missed call text back is an automation that sends a text to anyone whose call to your business goes unanswered, usually within a minute of the call ringing out. The text names your business, asks what the caller needs, and starts a conversation that can book the job before the caller tries someone else. This guide covers timing, example templates for six trades, the reply flow, and the registration step that decides whether the text arrives at all.

## What missed call text back is, and what it is not

The automation watches your business line for calls that ring out, go to voicemail, or arrive after hours. When it spots one, it texts the caller from the number they dialed. The goal is to keep the conversation alive by text until someone can reply or call back.

It only starts after a call is missed, so it backs up answering and does not replace it. It handles routine requests well: a quote, a booking, a question about hours. It is a poor fit for emergencies and for callers who never text. For those, a person or an [AI Receptionist](/services/ai-voice-receptionist) answering the call is the better fit, and the text catches what slips through. We built that answering layer for [Troy Plumbing](/case-studies/troy-plumbing), whose evening and weekend callers would not leave voicemail.

## When to send the text

A late text arrives after the caller has moved on, so speed matters more than polish.

1. **Send within a minute.** In GoHighLevel, the text goes out after the incoming call timeout. HighLevel suggests setting it to [10 to 20 seconds](https://help.gohighlevel.com/support/solutions/articles/48001239140-where-and-how-to-configure-the-missed-call-text-back-feature). Longer makes the text late. Shorter can cut off staff who were about to pick up.
2. **Send one text per missed call thread.** HighLevel's help article (updated September 2026) says the basic setting texts on every missed call, even when the same caller tries several times in a short window. Its fix is the workflow recipe with a wait step or a tag filter, so the second call does not trigger a second text.
3. **Write a separate after-hours version.** Tell the caller honestly when you will reply. Do not promise a callback in ten minutes at 11 p.m.
4. **Skip known spam.** Robocalls get a friendly text too, so tag spam and blocked numbers and exclude them. The [spam shield we built for ARIK Services](/case-studies/arik-services) goes a step further and blocks known spam before the call connects.
5. **Test the forwarding.** If your carrier's voicemail picks up first, the system never sees a missed call.

If most of your missed calls come at night, the text is only half the answer. We cover the rest in [how to book more jobs after hours](/blog/book-more-jobs-after-hours-missed-calls).

## Missed Call Text Back Templates by Trade

A good text has five parts:

1. Your business name.
2. A line about the missed call.
3. One question, not three.
4. A next step: reply, a keyword, or a link.
5. An opt-out line, such as "Reply STOP to opt out."

Watch the length too. One text segment holds 160 characters in the standard GSM-7 character set. A single emoji, or a curly quote pasted from a word processor, switches the whole message to a different encoding with a [70-character limit](https://www.twilio.com/docs/glossary/what-sms-character-limit). Longer texts split into several segments, and Twilio bills each one, even when the phone shows a single message.

A labeled example, not a client result: a shop sends 8 text backs a week with a 140-character plain template, so 8 segments. Add one emoji and each text needs 3 segments, because a split UCS-2 text carries 67 characters per segment. The same week now bills 24.

Every template below is example copy to edit for your business, each under 160 plain characters with the opt-out line. Your platform may add words: GoHighLevel's [SMS compliance settings](https://help.gohighlevel.com/support/solutions/articles/155000004684-configure-sms-compliance-settings) can add sender details and opt-out language to a first text that lacks them. Send yourself a test and count what arrives.

| Trade | When | Example text | Characters |
|---|---|---|---|
| Home services | Business hours | Hi, this is Acme Plumbing and Air. Sorry we missed your call. Is it a repair, tune-up or quote? If water is leaking now, reply URGENT. Reply STOP to opt out. | 157 |
| Home services | After hours | Acme Plumbing and Air here. We are closed and reply from 7 a.m. What do you need? If water is leaking now, reply URGENT. Reply STOP to opt out. | 143 |
| Electrician or contractor | Business hours | Hi, this is Acme Electric. Sorry we missed your call. Is this for a new estimate or an open job? Reply here and we will text a time. Reply STOP to opt out. | 155 |
| Dental or med spa | Business hours | Hi, this is Acme Dental. Sorry we missed your call. Do you want to book, reschedule or ask a question? Just reply here. Reply STOP to opt out. | 142 |
| Dental or med spa | After hours | Acme Dental here. We are closed and reply from 8 a.m. Reply BOOK for a booking link. For a medical emergency, call 911. Reply STOP to opt out. | 142 |
| Law firm intake | After hours | Acme Law here. Our office is closed. Reply with a good time to call tomorrow. Please do not send case details by text. Reply STOP to opt out. | 141 |
| Real estate | Business hours | Hi, this is Sam at Acme Realty. Sorry I missed your call. Are you buying or selling, and which property is it about? Reply STOP to opt out. | 139 |
| Auto repair or dealership service | Business hours | Hi, this is Acme Auto service. Sorry we missed you. Reply 1 to book service, 2 for a repair update, 3 for a recall question. Reply STOP to opt out. | 147 |

For any trade, the after-hours version swaps the apology for an honest time you will reply, as the home services and dental rows show.

### Notes by trade

- **Home services:** a leak or a dead furnace cannot wait for a morning text. Only offer URGENT if someone on call will act on it, and send those replies straight to that person. Our [HVAC page](/answering-service/hvac) shows how urgent calls get answered instead of texted.
- **Dental, med spa and law firms:** keep clinical details and case details out of the text, and give no legal advice by text. A dental or med spa text should point after-hours emergencies to 911, not a text thread. More on covering a busy front desk on our [dental page](/answering-service/dental).
- **Auto repair or dealership service:** numbered replies sort bookings, repair updates and recall questions. Route sales leads to a separate flow, so the service text stays about the car in the bay. Our post on [dealership missed calls](/blog/dealership-missed-calls-voicemail-leak) covers why those calls leak.

## What happens after they reply

Jobs get booked or lost in how you handle the reply. A sound reply flow looks like this:

1. The caller replies.
2. A keyword or the reply's intent picks the branch: book, urgent, question, wrong number, or STOP.
3. Routine requests get a booking link, or a hand-off to a person or an AI Receptionist.
4. Urgent replies alert the on-call person right away.
5. A contact and a pipeline stage are created in your CRM, so nothing lives only on one phone.
6. If there is no reply, one follow-up goes out. Then it stops.
7. The automation stops the moment the person books or calls.

Without step 7, a customer who already booked keeps getting texts. And replies left in an unwatched inbox only move the problem somewhere else. This flow is part of the [CRM and lead systems](/services/crm-lead-systems) we build.

## Why A2P 10DLC registration decides whether texts arrive

US carriers filter or block business texts sent from local numbers that are not registered for A2P 10DLC. A text back on an unregistered number can look switched on in your software while the caller never receives it. Twilio, which powers many business texting tools, blocks these messages and logs error 30034, "Message from an Unregistered Number" ([Twilio](https://www.twilio.com/docs/api/errors/30034)).

### What is A2P 10DLC?

A2P means application to person: texts sent by software, not typed by hand on a phone. 10DLC means a standard 10-digit local number. Carriers require businesses that send this kind of traffic to [register it](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc). Registration tells carriers who is sending, what you send, and how people agreed to receive it.

The steps, as general principles:

1. **The brand: who is sending.** Use your exact legal business name and tax ID as they appear on official records, with current contact details and a live website that matches. In GoHighLevel this sits under Settings > Phone System > Trust Center ([HighLevel help](https://help.gohighlevel.com/support/solutions/articles/155000002380)).
2. **The campaign: what you send and how people agree.** You give the use case, sample messages that match your real text back, a description of how people opt in, and how STOP and HELP work.
3. **Link the number.** Each sending number is attached to the approved campaign.
4. **Wait for review.** The Campaign Registry and the carriers review it. Twilio says standard campaign reviews take [up to 5 business days](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc/quickstart). It can run longer during busy periods or after a rejection.
5. **Test after approval.** Call your own line from a mobile phone, let it ring out, and check that the text arrives and your reply lands in the CRM.

Rejections follow patterns. Twilio's [30924](https://www.twilio.com/docs/api/errors/30924) page says the sign-up wording must say what the texts are about and how often you send. It must include "Message and data rates may apply" and explain how to opt out. The same page says your business name and help instructions are also required and have their own error codes. Twilio also flags a text consent box that starts already checked ([30925](https://www.twilio.com/docs/api/errors/30925)), and a message flow that does not describe every way people sign up ([30909](https://www.twilio.com/docs/api/errors/30909)).

Because review takes time, start 10DLC registration well before launch day. Toll-free numbers use a separate path called [toll-free verification](https://www.twilio.com/docs/messaging/compliance/toll-free/console-onboarding), and Twilio says they cannot text US numbers until it is done. If you are on GoHighLevel, the registration fees are covered in [what GoHighLevel costs](/blog/what-is-gohighlevel).

## Consent, STOP and the line between a reply and marketing

The [CTIA Messaging Principles](https://api.ctia.org/wp-content/uploads/2023/05/230523-CTIA-Messaging-Principles-and-Best-Practices-FINAL.pdf) are the wireless industry's texting guidance. They sort business texts into conversational, informational and promotional, with a different level of consent for each. A short text about a call the person just made is closer to a conversation than to marketing. But a missed call is not agreement to promotional texts. CTIA notes that adding a call to action, such as a coupon code, may move a text into the promotional group. So:

- Keep the text back about the call. No offers, no coupons.
- Name your business in every text.
- Honor STOP right away, every time.
- Get separate written consent before any promotional text.

Have counsel review your consent wording and setup, including any patient or legal intake texts.

## Why your text back never arrived

When a caller says "I never got a text," check these in order.

| Symptom | Likely cause | Fix |
|---|---|---|
| Text shows as failed or blocked | Number not registered, or campaign not yet approved | Finish registration and attach the number to the campaign |
| No text was ever created | Feature off on that number, or a workflow and the basic setting conflicting | Turn on one method only and test it |
| Text came from an unexpected number, or failed | The dialed number (often a pooled or call-tracking number) cannot send texts, so HighLevel falls back to another eligible number or logs the failure | Set a texting-capable number as the sender |
| Caller is on a landline | Most landlines cannot receive texts | Rely on a callback or answering for these calls |
| Contact never gets texts | Contact opted out or is on Do Not Disturb | Respect it; the system is working as designed |
| No trigger at all | The call was answered, by a person or by voicemail on another device | Make sure your carrier's voicemail does not pick up first |

Links can also cause trouble. CTIA guidance (section 5.3.2) says senders who shorten links should use a shortener dedicated to their own business. Use a full link on your own domain, or a branded short domain.

## Build it yourself or have it done for you

Missed call text back software is built into GoHighLevel and many business phone systems. In GoHighLevel the path is Settings > Phone System > Voice > Voicemail & Missed Call Text Back, or you can build it from HighLevel's workflow recipe for more control. If you use a workflow, make sure only one of the two sends the text. The SMS setting does not send WhatsApp messages; HighLevel has a separate Missed Call WhatsApp Back feature for that.

Whichever way you go, ask any provider these questions first:

- Is the number and its registration in my business name?
- Who handles registration if it is rejected?
- Who reads the replies, and how fast?
- How do repeat callers, spam and STOP replies get handled?
- Can I take my number and contacts with me if I leave?

If you would rather hand it off, a missed call text back service covers the build, the registration and the reply flow. That is what our [done-for-you missed call recovery](/missed-calls) does, with an AI Receptionist answering first when you want calls picked up rather than texted. When you [contact us](/contact), tell us which number your callers dial and what sends your texts today, so the first conversation starts from your real setup.
