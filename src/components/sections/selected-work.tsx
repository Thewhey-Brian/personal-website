"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarClock } from "lucide-react";

import { BookCall } from "@/components/booking/book-call";

import { Reveal } from "@/components/motion/reveal";
import { ProductShowcase } from "./product-showcase";
import { IndexRow, type WorkItem } from "./index-row";

/**
 * The homepage's editorial index of recent work: two groups sharing the same
 * IndexRow the /publications and /projects pages use, so the whole site reads
 * as one continuous document.
 */

function Group({
  eyebrow,
  items,
  viewAllHref,
  viewAllLabel,
}: {
  eyebrow: string;
  items: WorkItem[];
  viewAllHref: string;
  viewAllLabel: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className="mt-20 first:mt-0 md:grid md:grid-cols-[28%_1fr] md:items-start md:gap-10">
      <Reveal className="mb-5 flex items-baseline justify-between gap-4 md:sticky md:top-28 md:flex-col">
        <h2 className="text-2xl lg:text-3xl">{eyebrow}</h2>
        <Link
          href={viewAllHref}
          className="link-wipe text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {viewAllLabel}
        </Link>
      </Reveal>

      <ul className="border-b border-border">
        {items.map((item, i) => (
          <IndexRow key={item.href} item={item} index={i} />
        ))}
      </ul>
    </div>
  );
}

export type { WorkItem };

export function SelectedWork({
  products = [],
  publications,
  projects,
}: {
  products?: WorkItem[];
  publications: WorkItem[];
  projects: WorkItem[];
}) {
  return (
    <section id="work" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-24">
        <Group
          eyebrow="Publications"
          items={publications}
          viewAllHref="/publications"
          viewAllLabel="All publications →"
        />

        <ProductShowcase items={products} />

        <Group
          eyebrow="Research projects"
          items={projects}
          viewAllHref="/projects"
          viewAllLabel="All projects →"
        />

        {/* Closing invitation — the whole point of the page is that someone
            gets in touch, so it should not be buried in the footer. */}
        <Reveal className="mt-24 border-t border-border pt-12">
          <p className="max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
            What are you working on? I’d love to hear about it.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <BookCall className="group inline-flex items-center gap-2 rounded-full bg-signal px-8 py-4 text-base font-semibold text-signal-foreground transition-opacity hover:opacity-90">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              Book a 30-minute call
            </BookCall>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-base font-semibold transition-colors hover:bg-accent"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
