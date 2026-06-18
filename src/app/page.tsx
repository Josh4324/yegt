import Link from "next/link";
import Image from "next/image";
import { focusAreas, impactStats, articles, site } from "@/lib/site";
import { Section, Eyebrow, Button } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { FocusCard } from "@/components/FocusCard";
import { Icon } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FocusAreas />
      <ImpactBand />
      <LatestNews />
      <BePartOfSomething />
      <OrganizationJsonLd />
    </>
  );
}

/* ---------------- Hero (PRD §6.2.1) ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-green-700 pt-28 text-white sm:pt-32">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-green-400/30 blur-3xl" aria-hidden />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-2 lg:pb-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-green-50">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
            {site.pill}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Empowering Youth.{" "}
            <span className="text-orange-300">Transforming</span> Governance.
            Building Africa.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-green-50/90">
            We are a youth-led, Pan-African movement equipping a generation of
            responsible young leaders to drive ethical leadership, democratic
            governance, innovation and sustainable development across the
            continent.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/get-involved/member" variant="accent" size="lg" withArrow>
              Join the Movement
            </Button>
            <Button href="/about" variant="light" size="lg">
              Learn More
            </Button>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {impactStats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-extrabold text-orange-300 sm:text-3xl">
                  <Counter value={s.value} />
                </dt>
                <dd className="mt-1 text-xs leading-tight text-green-100/80">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Hero illustration: youths + torch + Africa silhouette */}
        <div className="relative hidden lg:block">
          <HeroArt />
        </div>
      </div>

      {/* Scrolling marquee of focus keywords */}
      <div className="relative border-t border-white/10 bg-green-800/60 py-4">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-[marquee_32s_linear_infinite] items-center gap-10 whitespace-nowrap pr-10 text-sm font-semibold uppercase tracking-widest text-green-100/60">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10">
                {w}
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const marqueeWords = [
  "Good Governance",
  "Leadership",
  "Innovation",
  "Civic Engagement",
  "Entrepreneurship",
  "Advocacy",
  "Community",
  "Pan-African",
];

function HeroArt() {
  return (
    <div className="relative mx-auto aspect-square max-w-md">
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-green-500 to-green-600 shadow-2xl" />
      <div className="bg-grid absolute inset-0 rounded-[2.5rem] opacity-40" />
      {/* Africa silhouette (CC0, public/africa.png) */}
      <div className="absolute inset-0 grid place-items-center p-9" aria-hidden>
        <Image
          src="/africa.png"
          alt=""
          width={719}
          height={728}
          className="h-full w-auto opacity-20"
        />
      </div>
      {/* Torch icon, floating */}
      <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 animate-[float_6s_ease-in-out_infinite] place-items-center rounded-full bg-white text-orange-400 shadow-2xl">
        <Icon.torch className="h-14 w-14" />
      </div>
      {/* Floating stat chips */}
      <div className="absolute -left-6 top-12 rounded-2xl bg-white p-4 shadow-xl">
        <p className="text-2xl font-extrabold text-green-600">150+</p>
        <p className="text-xs text-muted">Communities</p>
      </div>
      <div className="absolute -right-6 bottom-16 rounded-2xl bg-orange-400 p-4 text-white shadow-xl">
        <p className="text-2xl font-extrabold">18</p>
        <p className="text-xs text-orange-50">Countries</p>
      </div>
    </div>
  );
}

/* ---------------- Who We Are (PRD §6.2.1) ---------------- */
function WhoWeAre() {
  return (
    <Section className="py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-3xl bg-green-700 p-10 text-white sm:p-12">
          <div className="relative">
            <Eyebrow dark>Who We Are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              A Movement for Change. A Mission for Africa.
            </h2>
            <p className="mt-5 text-green-50/90">
              YEGT Africa was established in response to the growing need for a
              transformative platform that empowers young people with leadership,
              entrepreneurship, civic consciousness and the strategic
              opportunities required to influence positive societal change.
            </p>
            <p className="mt-4 text-green-50/90">
              We believe Africa&apos;s transformation depends largely on the
              preparedness, values, participation and vision of its young
              population.
            </p>
            <Button href="/about" variant="light" className="mt-7" withArrow>
              More About Us
            </Button>
          </div>
        </Reveal>

        <div className="grid gap-5">
          <Reveal delay={80}>
            <div className="rounded-3xl border border-green-100 bg-white p-7 transition-shadow hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-green-50 text-green-500">
                <Icon.globe className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-charcoal">Our Vision</h3>
              <p className="mt-2 text-muted">
                A transformed Africa where young people are empowered, engaged,
                and leading sustainable governance and development.
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="rounded-3xl border border-orange-100 bg-white p-7 transition-shadow hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-orange-400">
                <Icon.torch className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-charcoal">Our Mission</h3>
              <p className="mt-2 text-muted">
                To empower youth, promote good governance, and drive sustainable
                development through leadership, partnerships, innovation and
                advocacy across Africa.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Focus Areas (PRD §6.2.1) ---------------- */
function FocusAreas() {
  return (
    <Section id="focus" className="py-20 sm:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>What We Do</Eyebrow>
        <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
          Our Focus Areas
        </h2>
        <p className="mt-4 text-muted">
          Six interconnected pillars guide everything we do — from grassroots
          community work to continental policy advocacy.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area, i) => (
          <Reveal key={area.slug} delay={(i % 3) * 80}>
            <FocusCard {...area} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Impact band (PRD §6.2.1) ---------------- */
function ImpactBand() {
  return (
    <section className="relative overflow-hidden bg-green-800 py-20 text-white sm:py-24">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" aria-hidden />
      <Section>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow dark>Our Impact in Action</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            One Africa. One Future.
          </h2>
          <p className="mt-4 text-green-50/85">
            Numbers tell part of the story — behind every figure are real young
            Africans leading change in their communities.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="text-center">
              <p className="text-5xl font-extrabold text-orange-300 sm:text-6xl">
                <Counter value={s.value} />
              </p>
              <p className="mt-3 text-sm font-medium text-green-50/85">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold">
            <Icon.globe className="h-4 w-4 text-orange-300" />
            Pan-African Vision · Active across 18 countries
          </span>
        </Reveal>
      </Section>
    </section>
  );
}

/* ---------------- Latest news ---------------- */
function LatestNews() {
  const latest = articles.slice(0, 3);
  return (
    <Section className="py-20 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <Eyebrow>Latest</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
            News & Stories
          </h2>
        </Reveal>
        <Button href="/news" variant="outline" withArrow>
          View all news
        </Button>
      </div>
      <div className="mt-12 grid gap-7 md:grid-cols-3">
        {latest.map((a, i) => (
          <Reveal key={a.slug} delay={i * 80}>
            <Link
              href={`/news/${a.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-green-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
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
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
                  {a.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-600">
                  Read story
                  <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Be Part of Something Bigger (PRD §6.2.1) ---------------- */
function BePartOfSomething() {
  const cards = [
    {
      title: "Become a Member",
      desc: "Join a continental network of young changemakers. Access training, events and opportunities.",
      href: "/get-involved/member",
      icon: Icon.users,
      cta: "Join now",
      accent: false,
    },
    {
      title: "Partner With Us",
      desc: "Collaborate with a credible, transparent youth movement to scale impact across Africa.",
      href: "/get-involved/partner",
      icon: Icon.handshake,
      cta: "Partner with us",
      accent: true,
    },
    {
      title: "Support Our Work",
      desc: "Your donation funds fellowships, trainings and community initiatives — not overhead.",
      href: "/get-involved/donate",
      icon: Icon.heart,
      cta: "Donate today",
      accent: false,
    },
  ];
  return (
    <Section className="pb-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Get Involved</Eyebrow>
        <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
          Be Part of Something Bigger
        </h2>
        <p className="mt-4 text-muted">
          There are many ways to join the movement. Find the one that fits you.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <Link
              href={c.href}
              className={`group flex h-full flex-col rounded-3xl p-8 transition-all hover:-translate-y-1.5 ${
                c.accent
                  ? "bg-orange-400 text-white shadow-xl shadow-orange-400/25"
                  : "border border-green-100 bg-white hover:shadow-xl"
              }`}
            >
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl ${
                  c.accent ? "bg-white/20 text-white" : "bg-green-50 text-green-500"
                }`}
              >
                <c.icon className="h-7 w-7" />
              </span>
              <h3
                className={`mt-5 text-xl font-bold ${
                  c.accent ? "text-white" : "text-charcoal"
                }`}
              >
                {c.title}
              </h3>
              <p
                className={`mt-2 flex-1 text-sm ${
                  c.accent ? "text-orange-50" : "text-muted"
                }`}
              >
                {c.desc}
              </p>
              <span
                className={`mt-5 inline-flex items-center gap-1.5 font-semibold ${
                  c.accent ? "text-white" : "text-green-600"
                }`}
              >
                {c.cta}
                <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.legalName,
    alternateName: "YEGT Africa",
    url: site.url,
    email: site.email,
    telephone: site.phone,
    slogan: site.tagline,
    sameAs: Object.values(site.socials),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
