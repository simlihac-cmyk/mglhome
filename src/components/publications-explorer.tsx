"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useDeferredValue, useState } from "react";

import { CopyButton } from "@/components/copy-button";
import type { PublicationEntry } from "@/lib/bibtex";
import { cn } from "@/lib/utils";

type PublicationsExplorerProps = {
  entries: PublicationEntry[];
  labels: {
    search: string;
    filterByYear: string;
    filterByTopic: string;
    allYears: string;
    allTopics: string;
    archive: string;
    featuredPublications: string;
    noResults: string;
    copyBibtex: string;
    copyCitation: string;
    copied: string;
    doi: string;
    pubmed: string;
    journal: string;
    placeholder: string;
  };
  citationByKey: Record<string, string>;
};

export function PublicationsExplorer({ entries, labels, citationByKey }: PublicationsExplorerProps) {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const [topic, setTopic] = useState("all");
  const deferredSearch = useDeferredValue(search);

  const years = Array.from(new Set(entries.map((entry) => String(entry.year)).filter((value) => value !== "0"))).sort(
    (a, b) => Number(b) - Number(a),
  );
  const topics = Array.from(new Set(entries.flatMap((entry) => entry.topics))).sort();
  const featured = entries.filter((entry) => entry.featured);
  const query = deferredSearch.trim().toLowerCase();
  const filtered = entries.filter((entry) => {
    const matchesYear = year === "all" || String(entry.year) === year;
    const matchesTopic = topic === "all" || entry.topics.includes(topic);
    const haystack = [
      entry.title,
      entry.journal,
      entry.authors.join(" "),
      entry.note,
      entry.topics.join(" "),
      String(entry.year),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesSearch = query.length === 0 || haystack.includes(query);

    return matchesYear && matchesTopic && matchesSearch;
  });

  const grouped = filtered.reduce<Record<string, PublicationEntry[]>>((accumulator, entry) => {
    const key = entry.year > 0 ? String(entry.year) : "Undated";
    accumulator[key] ??= [];
    accumulator[key].push(entry);
    return accumulator;
  }, {});

  const groupedYears = Object.keys(grouped).sort((a, b) => {
    if (a === "Undated") return 1;
    if (b === "Undated") return -1;
    return Number(b) - Number(a);
  });

  return (
    <div className="space-y-9">
      <div className="surface-card-soft rounded-[1.8rem] p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_160px_200px]">
          <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
            {labels.search}
            <input
              className="focus-ring rounded-2xl border border-[color:var(--color-border)] bg-white px-4 py-2.5 text-[0.95rem] text-[var(--color-ink)]"
              placeholder="RNA, Salmonella, ibsC-sibC"
              type="search"
              value={search}
              onChange={(event) => startTransition(() => setSearch(event.target.value))}
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
            {labels.filterByYear}
            <select
              className="focus-ring rounded-2xl border border-[color:var(--color-border)] bg-white px-4 py-2.5 text-[0.95rem] text-[var(--color-ink)]"
              value={year}
              onChange={(event) => setYear(event.target.value)}
            >
              <option value="all">{labels.allYears}</option>
              {years.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
            {labels.filterByTopic}
            <select
              className="focus-ring rounded-2xl border border-[color:var(--color-border)] bg-white px-4 py-2.5 text-[0.95rem] text-[var(--color-ink)]"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            >
              <option value="all">{labels.allTopics}</option>
              {topics.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {featured.length ? (
        <section>
          <h2 className="subsection-title">{labels.featuredPublications}</h2>
          <div className="mt-6 grid gap-6">
            {featured.map((entry) => (
              <PublicationCard key={entry.key} citation={citationByKey[entry.key] ?? ""} entry={entry} labels={labels} prominent />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="subsection-title">{labels.archive}</h2>
        {groupedYears.length ? (
          <div className="mt-5 space-y-8">
            {groupedYears.map((yearGroup) => (
              <div key={yearGroup}>
                <div className="mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                  <span className="card-title leading-none">{yearGroup}</span>
                  <div className="h-px translate-y-px bg-[color:var(--color-border)]" />
                </div>
                <div className="grid gap-5">
                  {grouped[yearGroup]!.map((entry) => (
                    <PublicationCard key={entry.key} citation={citationByKey[entry.key] ?? ""} entry={entry} labels={labels} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="surface-card rounded-[2rem] p-8 text-base text-[color:var(--color-body)]">{labels.noResults}</div>
        )}
      </section>
    </div>
  );
}

function PublicationCard({
  entry,
  labels,
  citation,
  prominent = false,
}: {
  entry: PublicationEntry;
  labels: PublicationsExplorerProps["labels"];
  citation: string;
  prominent?: boolean;
}) {
  return (
    <article className={cn("surface-card rounded-[2rem] p-6", prominent && "md:grid md:grid-cols-[minmax(0,1fr)_220px] md:gap-6")}>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {entry.placeholder ? <span className="badge">{labels.placeholder}</span> : null}
          {entry.topics.map((topic) => (
            <span
              key={topic}
              className="inline-flex rounded-full border border-[color:var(--color-border)] px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--color-muted-ink)]"
            >
              {topic}
            </span>
          ))}
        </div>

        <h3 className="card-title mt-4">
          {entry.url ? (
            <a className="link-accent transition-colors hover:text-[var(--color-crimson)]" href={entry.url} rel="noreferrer" target="_blank">
              {entry.title}
            </a>
          ) : (
            entry.title
          )}
        </h3>

        <p className="body-copy-sm mt-3 text-[color:var(--color-body)]">{citation}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <CopyButton copiedLabel={labels.copied} label={labels.copyBibtex} text={entry.rawBibtex} />
          <CopyButton copiedLabel={labels.copied} label={labels.copyCitation} text={citation} />
          {entry.doi ? (
            <a
              className="focus-ring inline-flex items-center rounded-full border border-[color:var(--color-border)] px-3 py-1.5 text-sm font-medium text-[var(--color-body)] transition-colors hover:border-[color:var(--color-crimson)] hover:text-[var(--color-crimson)]"
              href={`https://doi.org/${entry.doi}`}
              rel="noreferrer"
              target="_blank"
            >
              {labels.doi}
            </a>
          ) : null}
          {entry.pmid ? (
            <a
              className="focus-ring inline-flex items-center rounded-full border border-[color:var(--color-border)] px-3 py-1.5 text-sm font-medium text-[var(--color-body)] transition-colors hover:border-[color:var(--color-crimson)] hover:text-[var(--color-crimson)]"
              href={`https://pubmed.ncbi.nlm.nih.gov/${entry.pmid}/`}
              rel="noreferrer"
              target="_blank"
            >
              {labels.pubmed}
            </a>
          ) : null}
        </div>
      </div>

      {entry.figure ? (
        <div className="mt-6 md:mt-0">
          <div className="surface-card-soft overflow-hidden rounded-[1.6rem] p-3">
            <Image alt="" className="w-full rounded-[1.2rem]" height={180} src={entry.figure} width={260} />
          </div>
        </div>
      ) : null}
    </article>
  );
}
