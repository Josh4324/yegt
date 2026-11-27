"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/site";
import { Icon } from "./Icons";
import { NewsletterForm } from "./forms/NewsletterForm";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** The "Stay Connected" card sits after this many stories (first row on xl). */
const NEWSLETTER_AFTER = 4;

/**
 * Category tabs + search + story cards, styled for the dark News hero
 * (rendered inside <PhotoHero>).
 */
export function NewsList({ articles }: { articles: Article[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = articles.filter((a) => {
    const matchCat = active === "All" || a.category === active;
    const matchQuery =
      !query ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });
  const newsletterAt = Math.min(NEWSLETTER_AFTER, filtered.length);

  return (
    <div className="mt-12">
      {/* Controls (FR-14 search + category filters) */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === c
                  ? "bg-orange-vivid text-white"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {c === "All" ? "All Stories" : c}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories…"
            aria-label="Search stories"
            className="w-full rounded-full border border-white/20 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none backdrop-blur-sm placeholder:text-white/50 focus:border-orange-vivid focus:ring-2 focus:ring-orange-vivid/30"
          />
          <Icon.search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {filtered.length === 0 && (
          <p className="flex items-center justify-center rounded-xl border border-white/15 bg-green-950/60 p-8 text-center text-white/70 sm:col-span-1 lg:col-span-2 xl:col-span-4">
            No stories match your search.
          </p>
        )}
        {filtered.map((a, i) => (
          <Fragment key={a.slug}>
            {i === newsletterAt && <StayConnected />}
            <StoryCard article={a} />
          </Fragment>
        ))}
        {newsletterAt === filtered.length && <StayConnected />}
      </div>
    </div>
  );
}

function StoryCard({ article: a }: { article: Article }) {
  return (
    <Link
      href={`/news/${a.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/15 bg-green-950/70 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-white/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-green-600 to-green-800">
        {a.image ? (
          <Image
            src={a.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-lg">
              <Image
                src="/logo-mark.png"
                alt=""
                width={256}
                height={256}
                sizes="44px"
                className="h-[80%] w-[80%] object-contain"
              />
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-green-400 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white">
            {a.category}
          </span>
          <span className="text-xs text-white/75">{formatDate(a.date)}</span>
        </div>
        <div className="mt-4 flex flex-1 justify-between gap-3">
          <h3 className="line-clamp-4 font-semibold text-white">{a.title}</h3>
          <Icon.arrow className="h-5 w-5 shrink-0 self-end text-white transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function StayConnected() {
  return (
    <div className="flex flex-col rounded-xl border border-white/15 bg-green-950/70 p-6 backdrop-blur-md">
      <h3 className="text-2xl font-bold text-white">Stay Connected</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/80">
        Subscribe to our newsletter for the latest updates, stories and
        opportunities.
      </p>
      <div className="mt-auto pt-6">
        <NewsletterForm stacked />
      </div>
    </div>
  );
}
