import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPosts } from "@/components/RelatedPosts";
import { answeringPages, getAnsweringPage } from "@/content/answering";
import { posts } from "@/content/blog";
import { getCaseStudy } from "@/content/case-studies";
import { getIndustry } from "@/content/industries";
import { breadcrumbLd, faqPageLd, pageMetadata, serviceDetailLd } from "@/lib/seo";
import { site } from "@/lib/site";

type Params = { trade: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return answeringPages.map((p) => ({ trade: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { trade } = await params;
  const page = getAnsweringPage(trade);
  if (!page) return pageMetadata({ title: "Not found", description: "", path: "/answering-service" });
  return pageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/answering-service/${page.slug}`,
  });
}

export default async function AnsweringServicePage({ params }: { params: Promise<Params> }) {
  const { trade } = await params;
  const page = getAnsweringPage(trade);
  if (!page) notFound();

  const url = `${site.url}/answering-service/${page.slug}`;
  const industry = getIndustry(page.industry);
  const caseStudy = page.proof && getCaseStudy(page.proof.caseStudy);
  const guides = page.posts
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is (typeof posts)[number] => Boolean(p));
  const others = answeringPages.filter((p) => p.slug !== page.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Answering Services", path: "/answering-service" },
    { name: page.name, path: `/answering-service/${page.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceDetailLd({ name: page.name, description: page.seoDescription, url }),
          faqPageLd(page.faqs),
          breadcrumbLd(crumbs),
        ]}
      />

      <Breadcrumb items={crumbs} />

      <section className="pt-8 pb-4">
        <div className="container-page mx-auto max-w-3xl text-center">
          <p className="eyebrow">Answering service</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{page.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{page.lead}</p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <Button asChild size="lg">
              <Link href={site.ctaHref}>
                {site.ctaLabel}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Link
              href="/services/ai-voice-receptionist"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand"
            >
              How the AI Receptionist works
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-10">
        <div className="container-page mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
          {page.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* The calls this trade gets, and where each one goes */}
      <section className="section bg-surface">
        <div className="container-page">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold sm:text-4xl">
            The calls you get, and what happens to each
          </h2>
          <div
            className="mx-auto mt-10 relative max-w-5xl overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-border/60"
          >
            <table role="table" aria-label="Call types and how each is handled" className="block w-full text-left text-sm md:table">
              <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
                <tr role="row" className="border-b border-border/60">
                  <th role="columnheader" scope="col" className="w-[28%] p-5 font-semibold">The call</th>
                  <th role="columnheader" scope="col" className="w-[40%] p-5 font-semibold">What the AI receptionist does</th>
                  <th role="columnheader" scope="col" className="p-5 font-semibold">What your team gets</th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block md:table-row-group">
                {page.calls.map((row) => (
                  <tr key={row.call} role="row" className="block border-b border-border/60 align-top last:border-0 md:table-row">
                    <th role="rowheader" scope="row" className="block px-5 pb-3 pt-5 text-base font-semibold text-foreground md:table-cell md:p-5 md:text-sm">{row.call}</th>
                    <td role="cell" data-label="What the AI receptionist does" className="block px-5 pb-4 text-muted-foreground before:mb-0.5 before:block before:text-xs before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row.ai}</td>
                    <td role="cell" data-label="What your team gets" className="block px-5 pb-4 text-muted-foreground before:mb-0.5 before:block before:text-xs before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row.team}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Setup, then limits */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">How we set it up</h2>
            <ol className="mt-8 space-y-7">
              {page.setup.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-sm font-semibold text-brand">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="mt-1 text-muted-foreground">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-fit rounded-2xl bg-surface p-7">
            <h2 className="text-xl font-semibold">{page.limitsHeading}</h2>
            <ul className="mt-5 space-y-4">
              {page.limits.map((limit) => (
                <li key={limit} className="flex items-start gap-3 text-muted-foreground">
                  <UserRound className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{page.compareHeading}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {page.compare.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {page.proof && caseStudy && (
        <section className="section pb-0 md:pb-0">
          <div className="container-page">
            <Link
              href={`/case-studies/${caseStudy.slug}`}
              className="group mx-auto block max-w-3xl rounded-2xl bg-white p-8 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
            >
              <p className="eyebrow">Case study</p>
              <h2 className="mt-3 text-2xl font-semibold">{page.proof.heading}</h2>
              <p className="mt-3 text-muted-foreground">{page.proof.detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Read the {caseStudy.client} case study
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-page">
          <FAQAccordion items={page.faqs} heading={`${page.name}: common questions`} />
        </div>
      </section>

      <RelatedPosts heading="Guides on answering calls" items={guides} className="pt-0 md:pt-0" />

      <section className="section bg-surface">
        <div className="container-page mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">Related pages</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {industry && <PillLink href={`/industries/${industry.slug}`}>{industry.name}</PillLink>}
            <PillLink href="/missed-calls">Missed Call Recovery</PillLink>
            {others.map((p) => (
              <PillLink key={p.slug} href={`/answering-service/${p.slug}`}>
                {p.name}
              </PillLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-2xl bg-white px-4 py-2 text-sm font-medium shadow-soft ring-1 ring-border/60 transition-colors hover:text-brand"
    >
      {children}
    </Link>
  );
}
