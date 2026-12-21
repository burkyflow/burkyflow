import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlternatingFeatureBlock } from "@/components/AlternatingFeatureBlock";
import { RelatedPosts } from "@/components/RelatedPosts";
import { relatedPosts, type TopicKey } from "@/components/BlogCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { AnsweringLinks } from "@/components/AnsweringLinks";
import { answeringPages } from "@/content/answering";
import { posts } from "@/content/blog";
import { services, getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { caseStudiesForService } from "@/content/case-studies";
import {
  pageMetadata,
  serviceDetailLd,
  faqPageLd,
  breadcrumbLd,
} from "@/lib/seo";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

// Where each service's packages, tiers, and timelines are listed.
const packagesFor: Record<string, string> = {
  "ai-voice-receptionist": "/services/automation-infrastructure#ai-voice-receptionist",
  "database-reactivation": "/services/sales-generation#database-reactivation",
  "crm-lead-systems": "/services/automation-infrastructure#crm-lead-systems",
  "workflow-automation": "/services/automation-infrastructure#business-process-automation",
  "answer-engine-optimization": "/services/automation-infrastructure#aeo-geo",
  "done-for-you": "/services/automation-infrastructure#managed-services",
};

// Chosen guides that a service page always links to, so older posts do not drop off
// as new ones publish. Services without a list show the newest posts on their topics.
const serviceGuides: Record<string, string[]> = {
  "ai-voice-receptionist": [
    "how-much-does-an-ai-receptionist-cost",
    "ai-receptionist-vs-answering-service",
    "ai-answering-service-for-small-business",
    "ai-receptionist-or-ai-agent",
    "missed-calls-are-lost-revenue",
    "book-more-jobs-after-hours-missed-calls",
    "stop-every-simultaneous-missed-call-answering",
    "automated-lead-triage-n8n-voice-ai",
  ],
};

// Blog topics that fit each service, most relevant first.
const serviceTopics: Record<string, TopicKey[]> = {
  "ai-voice-receptionist": ["calls"],
  "database-reactivation": ["crm"],
  "crm-lead-systems": ["crm", "calls"],
  "workflow-automation": ["automation", "ai"],
  "answer-engine-optimization": ["search"],
  "done-for-you": ["calls", "crm", "automation", "ai"],
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return pageMetadata({ title: "Not found", description: "", path: "/services" });
  return pageMetadata({
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.lead,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${site.url}/services/${service.slug}`;
  const related = service.relatedIndustries
    .map((slug) => getIndustry(slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const relatedCases = caseStudiesForService(service.slug);
  const others = services.filter((s) => s.slug !== service.slug);
  const guides = (serviceGuides[service.slug] ?? [])
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is (typeof posts)[number] => Boolean(p));
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceDetailLd({ name: service.name, description: service.lead, url }),
          faqPageLd(service.faqs),
          breadcrumbLd(crumbs),
        ]}
      />

      <Breadcrumb items={crumbs} />

      <section className="pt-8 pb-4">
        <div className="container-page mx-auto max-w-3xl text-center">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{service.h2}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{service.lead}</p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <Button asChild size="lg">
              <Link href={site.ctaHref}>
                {site.ctaLabel}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            {packagesFor[service.slug] && (
              <Link href={packagesFor[service.slug]} className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Compare packages and timelines
                <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* How it works, illustrated */}
      <section className="section">
        <div className="container-page">
          <AlternatingFeatureBlock
            eyebrow={service.eyebrow}
            heading="How it works"
            lead={service.intro[0]}
            steps={service.steps}
            whyItMatters={service.whyItMatters}
            illustration={service.illustration}
            side="right"
          />
        </div>
      </section>

      {/* Narrative + benefits */}
      <section className="section bg-surface">
        <div className="container-page">
          <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            {service.intro.slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {service.benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 0.06}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60">
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-muted-foreground">{b.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60">
            <p className="text-sm font-semibold uppercase tracking-wide">What you can expect</p>
            <ul className="mt-4 space-y-3">
              {service.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-brand" />
                  <span className="text-foreground">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Silo: industries this service is built for */}
      {related.length > 0 && (
        <section className="section">
          <div className="container-page">
            <h2 className="text-center text-2xl font-semibold sm:text-3xl">
              Built for these industries
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {related.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
                >
                  <h3 className="font-semibold">{industry.name}</h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    See use cases
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Silo: real client builds of this service */}
      {relatedCases.length > 0 && (
        <section className="section">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Live deployments</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                {service.name}, in production today
              </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCases.slice(0, 3).map((c) => (
                <Link
                  key={c.slug}
                  href={`/case-studies/${c.slug}`}
                  className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {c.vertical}
                  </p>
                  <h3 className="mt-2 font-semibold">{c.client}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.headline}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Read case study
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "ai-voice-receptionist" && (
        <AnsweringLinks pages={answeringPages} heading="See how it answers calls in your trade" className="bg-surface" />
      )}

      <RelatedPosts
        heading={`Guides on ${service.name.toLowerCase().replace(/^ai /, "AI ")}`}
        items={guides.length > 0 ? guides : relatedPosts(serviceTopics[service.slug] ?? [], { fill: true })}
        className={relatedCases.length > 0 && guides.length === 0 ? "pt-0 md:pt-0" : undefined}
      />

      {/* FAQ */}
      <section className="section bg-surface">
        <div className="container-page">
          <FAQAccordion items={service.faqs} heading={`${service.name}: common questions`} />
        </div>
      </section>

      {/* Other services */}
      <section className="section">
        <div className="container-page">
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">Explore more services</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.slice(0, 3).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
              >
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.lead}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Learn more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
