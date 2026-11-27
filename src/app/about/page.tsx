import type { Metadata } from "next";
import Image from "next/image";
import { coreValues, team, board, site, vision, mission } from "@/lib/site";
import { Section, Eyebrow, Button, PhotoHero, HeroHighlights } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about YEGT Africa — our story, vision, mission, core values and the team building a Pan-African youth movement for governance transformation.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* Who we are / story */}
      <Section id="who-we-are" className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
              Our story & founding context
            </h2>
            <div className="mt-5 space-y-4 text-muted">
              <p>
                YEGT Africa — the Association for Youth Empowerment and
                Governance Transformation — was established in response to the
                growing need for a transformative platform that empowers young
                people with leadership development, entrepreneurship, civic
                consciousness, innovation, capacity building and the strategic
                opportunities required to influence positive societal change.
              </p>
              <p>
                The organization believes that Africa&apos;s transformation
                depends largely on the preparedness, values, participation and
                vision of its young population. Through leadership development,
                advocacy, civic engagement, capacity building, strategic
                partnerships and community-based initiatives, we inspire and
                equip young people to become active contributors to governance,
                nation-building and sustainable development.
              </p>
              <p>
                We are a youth-led, non-partisan, non-profit movement — credible,
                modern, and proudly Pan-African.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Icon.users, label: "Youth-Led", sub: "By and for young Africans" },
                { icon: Icon.scale, label: "Non-Partisan", sub: "Independent & impartial" },
                { icon: Icon.heart, label: "Non-Profit", sub: "Mission over margin" },
                { icon: Icon.globe, label: "Pan-African", sub: "One Africa, one future" },
              ].map((b) => (
                <div
                  key={b.label}
                  className="rounded-2xl border border-green-100 bg-white p-6"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-green-500">
                    <b.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 font-bold text-charcoal">{b.label}</p>
                  <p className="text-sm text-muted">{b.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Vision & Mission */}
      <section id="vision-mission" className="bg-green-50/60 py-20 sm:py-24">
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-3xl bg-green-600 p-9 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
                <Icon.globe className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold">Our Vision</h2>
              <p className="mt-3 text-green-50/90">{vision}</p>
            </Reveal>
            <Reveal delay={100} className="rounded-3xl bg-orange-400 p-9 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20">
                <Icon.torch className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold">Our Mission</h2>
              <p className="mt-3 text-orange-50">{mission}</p>
            </Reveal>
          </div>
        </Section>
      </section>

      {/* Core values */}
      <section
        id="values"
        className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      >
        <ValuesSwoosh />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <Reveal>
              {/* `!` beats the unlayered h1–h6 rule in globals.css. */}
              <h2 className="font-condensed! text-[2.5rem] font-bold uppercase leading-none! tracking-normal! text-green-700 sm:text-6xl">
                Our <span className="text-orange-vivid">Core Values</span>
              </h2>
              <div aria-hidden className="mt-6 flex items-center">
                <span className="h-0.5 w-52 bg-green-700 sm:w-60" />
                <span className="h-2 w-2 rounded-full bg-green-700" />
              </div>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/80">
                Our values define who we are, guide our decisions, and shape
                the impact we make across Africa.
              </p>
            </Reveal>
            <Reveal delay={80} className="hidden lg:block">
              <LegalLockup />
            </Reveal>
          </div>

          <div className="mt-14 flex items-center justify-center gap-3">
            <span aria-hidden className="hidden h-px flex-1 bg-green-700 sm:block" />
            <span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-green-700 sm:block" />
            <p className="text-center font-condensed text-lg font-semibold uppercase tracking-wide text-green-700 sm:text-xl">
              The values that guide everything we do
            </p>
            <span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-green-700 sm:block" />
            <span aria-hidden className="hidden h-px flex-1 bg-green-700 sm:block" />
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {coreValues.map((v, i) => {
              const ValueIcon = Icon[v.icon];
              return (
                <Reveal
                  as="li"
                  key={v.title}
                  delay={(i % 3) * 80}
                  className="flex flex-col items-center rounded-2xl bg-cream px-5 pb-8 pt-7 text-center xl:px-4"
                >
                  <ValueBadge>
                    <ValueIcon
                      className={`h-9 w-9 ${
                        "accent" in v ? "text-orange-vivid" : "text-white"
                      }`}
                    />
                  </ValueBadge>
                  <h3 className="mt-5 font-condensed! text-xl font-semibold uppercase tracking-wide! text-green-700">
                    {i + 1}. {v.title}
                  </h3>
                  <span aria-hidden className="mt-3 h-0.5 w-10 rounded-full bg-orange-vivid" />
                  <p className="mt-4 text-sm font-medium leading-relaxed text-charcoal/80">
                    {v.desc}
                  </p>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-8">
            <figure className="relative overflow-hidden rounded-2xl bg-green-700 px-6 py-8 text-white sm:px-10 sm:py-9">
              <Icon.group
                aria-hidden
                strokeWidth={1.1}
                className="absolute -bottom-6 right-16 hidden h-44 w-44 text-white/[0.07] xl:block"
              />
              <div className="relative flex gap-5 sm:items-center sm:gap-8">
                <span
                  aria-hidden
                  className="font-condensed text-7xl font-bold leading-[0.8] text-orange-vivid sm:self-start sm:text-8xl"
                >
                  &ldquo;
                </span>
                <span aria-hidden className="hidden w-px self-stretch bg-white/35 sm:block" />
                <blockquote className="text-xl leading-snug sm:text-2xl">
                  Our values are not just words on a page;{" "}
                  <br className="hidden lg:block" />
                  <strong className="font-bold">
                    they are the principles we live by every day,
                  </strong>{" "}
                  <br className="hidden lg:block" />
                  as we{" "}
                  <strong className="font-bold text-orange-vivid">
                    empower youth, transform governance, and build Africa.
                  </strong>
                </blockquote>
                <span
                  aria-hidden
                  className="ml-auto hidden self-end font-condensed text-8xl font-bold leading-[0.45] text-orange-vivid sm:block"
                >
                  &rdquo;
                </span>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-green-50/60 py-20 sm:py-24">
        <Section>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Our People</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
              Leadership Team
            </h2>
            <p className="mt-4 text-muted">
              A team of young African professionals driving the mission forward.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 80}>
                <div className="group rounded-2xl border border-green-100 bg-white p-6 text-center transition-shadow hover:shadow-lg">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-green-500 to-green-700 text-2xl font-extrabold text-white">
                    {m.initials}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-charcoal">{m.name}</h3>
                  <p className="text-sm font-medium text-orange-400">{m.role}</p>
                  <p className="mt-3 text-sm text-muted">
                    Committed to youth empowerment and governance transformation
                    across the continent.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Board */}
          <Reveal className="mx-auto mt-20 max-w-2xl text-center">
            <h3 className="text-2xl font-extrabold text-charcoal">
              Board of Trustees & Advisory Council
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 70}>
                <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-green-100 font-bold text-green-700">
                    {m.initials}
                  </div>
                  <div>
                    <p className="font-bold leading-tight text-charcoal">{m.name}</p>
                    <p className="text-sm text-muted">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </section>

      {/* Governance / legal */}
      <Section className="py-20">
        <Reveal className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-green-100 bg-white p-9 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <Eyebrow>Transparency</Eyebrow>
            <h2 className="mt-4 text-2xl font-extrabold text-charcoal sm:text-3xl">
              Legal status & governance
            </h2>
            <p className="mt-3 text-muted">
              YEGT Africa is a registered non-profit organization operating under
              a transparent governance structure. Our registration details and
              governance documents are available for partners and donors who
              wish to review our credentials.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button href="/resources" variant="primary" withArrow>
              View governance documents
            </Button>
            <Button href="/get-involved/partner" variant="outline">
              Partner with us
            </Button>
          </div>
        </Reveal>
      </Section>

      <CallToJoin />
    </>
  );
}

export function CallToJoin() {
  return (
    <section className="relative overflow-hidden bg-green-700 py-20 text-white">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" aria-hidden />
      <Section className="relative text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl">
          Ready to help build the Africa we believe in?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-green-50/90">
          Join thousands of young Africans transforming governance and
          communities — {site.tagline}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/get-involved/member" variant="accent" size="lg" withArrow>
            Join the Movement
          </Button>
          <Button href="/contact" variant="light" size="lg">
            Get in touch
          </Button>
        </div>
      </Section>
    </section>
  );
}

/* ---------------- Hero ---------------- */
const aboutHighlights = [
  { icon: Icon.group, title: "Youth-led", desc: "Grassroots driven, impact focused" },
  { icon: Icon.africa, title: "Pan-African", desc: "One vision. Many countries." },
  { icon: Icon.shieldCheck, title: "Integrity", desc: "Ethical leadership and accountability" },
  { icon: Icon.sprout, title: "Sustainable Future", desc: "Building today for tomorrow" },
];

function AboutHero() {
  return (
    <PhotoHero
      image="/images/about-youth.jpg"
      imagePosition="center 30%"
      eyebrow="About Us"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
      ]}
      title={
        <>
          <span className="lg:block">A Pan-African</span>{" "}
          <span className="lg:block">movement,</span>{" "}
          <span className="lg:block">
            powered by its <span className="text-orange-vivid">youth.</span>
          </span>
        </>
      }
      subtitle="We exist to build a generation of responsible African youth who lead with integrity, drive ethical governance and shape a sustainable future."
    >
      <HeroHighlights items={aboutHighlights} />
    </PhotoHero>
  );
}

/* ---------------- Core values helpers ---------------- */

/** Dark-green icon disc inside a thin ring with a small dot, as in the brand poster. */
function ValueBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative grid h-24 w-24 place-items-center">
      <svg
        aria-hidden
        viewBox="0 0 96 96"
        className="absolute inset-0 h-full w-full text-green-100"
      >
        <circle cx="48" cy="48" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="80.5" cy="15.5" r="3.5" className="fill-green-600" />
      </svg>
      <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-green-700 shadow-lg shadow-green-900/20 [--icon-accent:var(--color-orange-vivid)]">
        {children}
      </span>
    </span>
  );
}

/** Emblem + wordmark + full legal name (top-right of the Core Values header). */
function LegalLockup() {
  return (
    <div className="flex items-center gap-4">
      <Image src="/logo-mark.png" alt="" width={256} height={256} className="h-20 w-20" />
      <div aria-hidden className="leading-none">
        <p className="font-display text-[2.6rem] font-extrabold leading-none tracking-tight text-green-700">
          YEGT
        </p>
        <p className="mt-1 flex justify-between font-display text-sm font-bold text-orange-vivid">
          {"AFRICA".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
      </div>
      <span aria-hidden className="h-16 w-px bg-charcoal/25" />
      <p className="max-w-[11.5rem] text-xs font-bold uppercase leading-snug tracking-wide text-charcoal">
        {site.legalName}
      </p>
    </div>
  );
}

/** Decorative orange + green sweep with an Africa silhouette (desktop only). */
function ValuesSwoosh() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-28 hidden h-52 w-[48%] lg:block"
    >
      <svg viewBox="0 0 760 240" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 0C140 80 380 130 760 80V112C420 150 200 122 0 0Z"
          className="fill-orange-vivid"
        />
        <path
          d="M90 52C260 126 470 150 760 112V240C520 236 280 170 90 52Z"
          className="fill-green-700"
        />
      </svg>
      <span
        className="absolute bottom-[6%] right-[5%] h-[46%] w-[12%] bg-green-500"
        style={{
          maskImage: "url(/africa.png)",
          WebkitMaskImage: "url(/africa.png)",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
    </div>
  );
}
