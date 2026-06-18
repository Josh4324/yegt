import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, site } from "@/lib/site";
import { Section, Button } from "@/components/ui";
import { Icon } from "@/components/Icons";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: "article" },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const url = `${site.url}/news/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: site.name },
    description: article.excerpt,
  };

  return (
    <>
      <article>
        {/* Article hero */}
        <header className="relative overflow-hidden bg-green-700 px-5 pb-14 pt-32 text-white sm:px-8 sm:pt-40">
          <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-3xl">
            <nav className="mb-5 flex items-center gap-2 text-sm text-green-100/80">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="text-green-200/50">/</span>
              <Link href="/news" className="hover:text-white">News</Link>
            </nav>
            <span className="rounded-full bg-orange-400 px-3 py-1 text-xs font-bold">
              {article.category}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              {article.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-green-50/85">
              <span className="flex items-center gap-2">
                <Icon.users className="h-4 w-4" /> {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Icon.calendar className="h-4 w-4" /> {formatDate(article.date)}
              </span>
              <span>{article.readTime} read</span>
            </div>
          </div>
        </header>

        {/* Featured image band */}
        <div className="relative -mt-px aspect-[21/9] w-full overflow-hidden bg-gradient-to-br from-green-500 to-green-700">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <Icon.torch className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-white/20" />
        </div>

        {/* Body */}
        <Section className="py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-xl font-medium leading-relaxed text-charcoal">
              {article.excerpt}
            </p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {article.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Share buttons (FR-15) */}
            <div className="mt-10 flex items-center gap-3 border-t border-green-100 pt-8">
              <span className="text-sm font-bold text-charcoal">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="grid h-10 w-10 place-items-center rounded-full border border-green-100 text-green-700 hover:bg-green-50"
              >
                <Icon.twitter className="h-4 w-4" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-green-100 text-green-700 hover:bg-green-50"
              >
                <Icon.facebook className="h-4 w-4" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-green-100 text-green-700 hover:bg-green-50"
              >
                <Icon.linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Section>
      </article>

      {/* Related */}
      <section className="bg-green-50/60 py-16">
        <Section>
          <h2 className="text-2xl font-extrabold text-charcoal">Related stories</h2>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/news/${a.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] bg-gradient-to-br from-green-500 to-green-700">
                  <div className="bg-grid absolute inset-0 opacity-40" />
                  <span className="absolute left-4 top-4 rounded-full bg-orange-400 px-3 py-1 text-xs font-bold text-white">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="line-clamp-2 font-bold text-charcoal group-hover:text-green-600">
                    {a.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
                    {a.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/news" variant="outline" withArrow>
              Back to all news
            </Button>
          </div>
        </Section>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
