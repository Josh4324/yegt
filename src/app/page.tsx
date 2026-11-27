import Link from "next/link";
import { focusAreas, impactStats, articles, site, vision, mission } from "@/lib/site";
import { Section, Eyebrow, Button, PhotoBackdrop } from "@/components/ui";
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
const heroPillars = [
  { label: "Youth Led", icon: Icon.group },
  { label: "Impact Driven", icon: Icon.target },
  { label: "Africa Focused", icon: Icon.africa },
];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-green-950 text-white">
      <PhotoBackdrop src="/images/hero-youth.jpg" position="center 35%" />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28 lg:pt-44">
        {/* On phones the last pillar wraps to a centred second line, so its
            leading dot is hidden there to avoid a line starting with a dot. */}
        <ul className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-2xl border border-white/30 bg-green-950/30 px-4 py-2.5 backdrop-blur-sm sm:justify-start sm:gap-x-4 sm:rounded-full sm:px-5">
          {heroPillars.map(({ label, icon: PillarIcon }, i) => (
            <li key={label} className="flex items-center gap-x-3 sm:gap-x-4">
              {i > 0 && (
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full bg-orange-vivid ${
                    i === heroPillars.length - 1 ? "hidden sm:block" : ""
                  }`}
                />
              )}
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide sm:text-sm">
                <PillarIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                {label}
              </span>
            </li>
          ))}
        </ul>

        <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem] xl:text-6xl">
          <span className="block">Empowering Youth.</span>
          <span className="block">Transforming Governance.</span>
          <span className="block text-orange-vivid">Building Africa.</span>
        </h1>

        <span aria-hidden className="mt-7 block h-1 w-16 rounded-full bg-orange-vivid" />

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
          We are a youth-led Pan-African organization empowering young people
          to become ethical leaders, active citizens, and change-makers driving
          good governance, innovation, and sustainable development across
          Africa.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Button href="/get-involved/member" variant="vivid" size="lg" withArrow>
            Join the Movement
          </Button>
          <Button href="/about" variant="outlineLight" size="lg" withArrow>
            Learn More
          </Button>
        </div>
      </div>

      {/* Scrolling marquee of focus keywords */}
      <div className="relative border-t border-white/10 bg-black/20 py-4">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-[marquee_32s_linear_infinite] items-center gap-10 whitespace-nowrap pr-10 text-sm font-semibold uppercase tracking-widest text-green-100/60">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10">
                {w}
                <span className="h-1.5 w-1.5 rounded-full bg-orange-vivid" />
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
              <p className="mt-2 text-muted">{vision}</p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="rounded-3xl border border-orange-100 bg-white p-7 transition-shadow hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-orange-400">
                <Icon.torch className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-charcoal">Our Mission</h3>
              <p className="mt-2 text-muted">{mission}</p>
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
