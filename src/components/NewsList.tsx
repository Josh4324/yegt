"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/site";
import { Icon } from "./Icons";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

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

  return (
    <div>
      {/* Controls (FR-14 search + category filters) */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === c
                  ? "bg-green-500 text-white"
                  : "border border-green-100 text-muted hover:border-green-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories…"
            className="w-full rounded-full border border-green-100 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/10"
          />
          <Icon.scale className="pointer-events-none absolute left-3.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          No stories match your search.
        </p>
      ) : (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <Link
              key={a.slug}
              href={`/news/${a.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-green-500 to-green-700">
                <div className="bg-grid absolute inset-0 opacity-40" />
                <span className="absolute left-4 top-4 rounded-full bg-orange-400 px-3 py-1 text-xs font-bold text-white">
                  {a.category}
                </span>
                <Icon.torch className="absolute bottom-4 right-4 h-10 w-10 text-white/30" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-muted">
                  {formatDate(a.date)} · {a.readTime} read
                </p>
                <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-charcoal group-hover:text-green-600">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">
                  {a.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-600">
                  Read story
                  <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
