import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnsweringPage } from "@/content/answering";
import { cn } from "@/lib/utils";

// Cards that lead to the per-trade answering service pages.
export function AnsweringLinks({ pages, heading, className }: { pages: AnsweringPage[]; heading: string; className?: string }) {
  if (pages.length === 0) return null;
  return (
    <section className={cn("section", className)}>
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold sm:text-3xl">{heading}</h2>
          <Link href="/answering-service" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
            All answering services
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className={cn("mt-8 grid gap-6 md:grid-cols-2", pages.length > 2 && "lg:grid-cols-3")}>
          {pages.map((p) => (
            <Link
              key={p.slug}
              href={`/answering-service/${p.slug}`}
              className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/60 transition-shadow hover:shadow-soft-lg"
            >
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.lead}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
                See the call rules
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
