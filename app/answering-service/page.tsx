import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { answeringPages } from "@/content/answering";
import { breadcrumbLd, faqPageLd, pageMetadata, serviceItemListLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Answering Services by Industry, 24/7 With AI",
  description:
    "Answering services by industry, from HVAC, electrical, and contractors to dental, veterinary, legal, insurance, and real estate. See what gets booked.",
  path: "/answering-service",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Answering Services", path: "/answering-service" },
];

const options = [
  {
    feature: "What the caller gets",
    voicemail: "A beep and a wait",
    live: "A person who takes a message, and sometimes books",
    ai: "A conversation that ends in a booking or a handoff",
  },
  {
    feature: "Several calls at once",
    voicemail: "All go to the recording",
    live: "Depends on how many operators are free",
    ai: "Each caller is answered separately",
  },
  {
    feature: "Your calendar and CRM",
    voicemail: "Updated by hand later",
    live: "Often updated from the message",
    ai: "Written during the call",
  },
  {
    feature: "Upset or unusual callers",
    voicemail: "Many hang up",
    live: "The strongest option",
    ai: "Passed to a person under your rules",
  },
  {
    feature: "How it is usually priced",
    voicemail: "Included with your phone plan",
    live: "By the minute or by the call",
    ai: "Setup fee plus a monthly fee, with us",
  },
];

const faqs = [
  {
    q: "What is an answering service?",
    a: "It answers your business calls when you cannot: after hours, during a rush, or all day. Traditional services use live operators who take messages. An AI receptionist holds the conversation itself, books appointments, and transfers the calls that need a person.",
  },
  {
    q: "Is an answering service worth it?",
    a: "Look at your own call log. Count the calls you missed last month, estimate how many were potential customers, and multiply by what a new job or patient is worth to you. If that figure is well above the monthly cost, it is worth testing on after-hours calls first.",
  },
  {
    q: "How much does an answering service cost?",
    a: "Live services usually charge by the minute or by the call. Our AI receptionist is a setup fee plus a monthly fee that depends on call volume and what it handles. We quote it on a short call after looking at your call logs.",
  },
  {
    q: "My trade is not listed. Can you still help?",
    a: `Yes. These pages cover ${answeringPages.length} trades in detail, and the same setup can work for other businesses that take bookings by phone. Tell us which calls you get and we will say plainly whether it fits.`,
  },
];

export default function AnsweringServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceItemListLd({
            name: "Answering services by industry",
            services: answeringPages.map((p) => ({
              name: p.name,
              url: `${site.url}/answering-service/${p.slug}`,
              description: p.seoDescription,
            })),
          }),
          faqPageLd(faqs),
          breadcrumbLd(crumbs),
        ]}
      />

      <Breadcrumb items={crumbs} />

      <section className="pt-8 pb-4">
        <div className="container-page mx-auto max-w-3xl text-center">
          <p className="eyebrow">Answering services</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
            An answering service set up for the calls your trade gets
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            A plumber&apos;s urgent call and a law firm&apos;s urgent call have nothing in common. Pick your
            industry to see which calls our AI receptionist books, which it hands to your team, and how the
            rules are set.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href={site.ctaHref}>
                {site.ctaLabel}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">Choose your industry</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {answeringPages.map((p) => (
              <Link
                key={p.slug}
                href={`/answering-service/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
              >
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-3 text-muted-foreground">{p.lead}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
                  See the call rules
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold sm:text-4xl">
            Voicemail, a live answering service, or an AI receptionist
          </h2>
          <div
            className="mx-auto mt-10 relative max-w-5xl overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-border/60"
          >
            <table role="table" aria-label="Comparison of voicemail, live answering services, and an AI receptionist" className="block w-full text-left text-sm md:table">
              <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
                <tr role="row" className="border-b border-border/60">
                  <td role="cell" className="p-5" />
                  <th role="columnheader" scope="col" className="p-5 font-semibold">Voicemail</th>
                  <th role="columnheader" scope="col" className="p-5 font-semibold">Live service</th>
                  <th role="columnheader" scope="col" className="p-5 font-semibold">AI receptionist</th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block md:table-row-group">
                {options.map((row) => (
                  <tr key={row.feature} role="row" className="block border-b border-border/60 align-top last:border-0 md:table-row">
                    <th role="rowheader" scope="row" className="block px-5 pb-3 pt-5 text-base font-semibold text-foreground md:table-cell md:p-5 md:text-sm">{row.feature}</th>
                    <td role="cell" data-label="Voicemail" className="block px-5 pb-4 text-muted-foreground before:mb-0.5 before:block before:text-xs before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row.voicemail}</td>
                    <td role="cell" data-label="Live service" className="block px-5 pb-4 text-muted-foreground before:mb-0.5 before:block before:text-xs before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row.live}</td>
                    <td role="cell" data-label="AI receptionist" className="block px-5 pb-4 text-muted-foreground before:mb-0.5 before:block before:text-xs before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-muted-foreground">
            For a longer version, read our{" "}
            <Link href="/blog/ai-receptionist-vs-answering-service" className="font-semibold text-brand hover:underline">
              AI receptionist and answering service comparison
            </Link>{" "}
            or see{" "}
            <Link href="/blog/how-much-does-an-ai-receptionist-cost" className="font-semibold text-brand hover:underline">
              what decides the price
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <FAQAccordion items={faqs} heading="Answering services: common questions" />
        </div>
      </section>
    </>
  );
}
