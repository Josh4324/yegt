import type { Metadata } from "next";
import { coreValues, team, board, site } from "@/lib/site";
import { Section, Eyebrow, Button, PageHero } from "@/components/ui";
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
      <PageHero
        eyebrow="About Us"
        title="A Pan-African movement, powered by its youth."
        subtitle="We exist to build a generation of responsible African youth who lead with integrity, drive ethical governance and shape a sustainable future."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
      />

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
              <p className="mt-3 text-green-50/90">
                A transformed Africa where young people are empowered, engaged,
                and leading sustainable governance and development.
              </p>
            </Reveal>
            <Reveal delay={100} className="rounded-3xl bg-orange-400 p-9 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20">
                <Icon.torch className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold">Our Mission</h2>
              <p className="mt-3 text-orange-50">
                To empower youth, promote good governance, and drive sustainable
                development through leadership, partnerships, innovation and
                advocacy across Africa.
              </p>
            </Reveal>
          </div>
        </Section>
      </section>

      {/* Core values */}
      <Section id="values" className="py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>What We Stand For</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
            Our Core Values
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 80}>
              <div className="flex h-full gap-4 rounded-2xl border border-green-100 bg-white p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green-500 font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-charcoal">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted">{v.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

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
