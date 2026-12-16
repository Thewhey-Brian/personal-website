"use client";

import { useMemo, useState } from "react";
import { allPublications } from "contentlayer/generated";

import { FilterBar } from "@/components/sections/filter-bar";
import { PublicationCard } from "@/components/publication-card";
import { PageHeading } from "@/components/sections/page-heading";

export default function PublicationsPage() {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    allPublications.forEach((pub) =>
      new Set(pub.tags).forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)),
    );
    return Array.from(counts.keys()).sort(
      (a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b),
    );
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();

    return allPublications
      .filter((pub) => {
        const matchesQuery =
          !q ||
          pub.title.toLowerCase().includes(q) ||
          pub.abstract.toLowerCase().includes(q) ||
          pub.venue.toLowerCase().includes(q);

        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.some((tag) => pub.tags.includes(tag));

        return matchesQuery && matchesTags;
      })
      .sort((a, b) => b.year - a.year);
  }, [query, selectedTags]);

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-6 sm:px-6 md:pt-14">
      <PageHeading title="Publications" count={allPublications.length} />

        <FilterBar
          query={query}
          onQueryChange={setQuery}
          placeholder="Search titles, abstracts, venues…"
          tags={allTags}
          selectedTags={selectedTags}
          onToggleTag={toggleTag}
          resultCount={items.length}
          totalCount={allPublications.length}
          noun="publications"
        />

        {items.length === 0 ? (
          <div className="border-y border-border py-20 text-center">
            <p className="text-lg text-muted-foreground">Nothing matches that.</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground/70">
              Try clearing a filter
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border border-y border-border">
            {items.map((pub) => (
              <PublicationCard key={pub.url} publication={pub} />
            ))}
          </div>
        )}
    </div>
  );
}
