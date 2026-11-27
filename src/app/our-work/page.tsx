import type { Metadata } from "next";
import { focusAreas, impactStats } from "@/lib/site";
import { Section, Eyebrow, Button, PhotoHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { FocusCard } from "@/components/FocusCard";
import { Icon } from "@/components/Icons";
import { CallToJoin } from "@/app/about/page";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore YEGT Africa's six focus areas, flagship programs and measurable impact across the continent.",
};

const programs = [
  {
    name: "YEGT Leadership Fellowship",
    tag: "Leadership",
    desc: "A six-month immersive program developing 200 young leaders annually with mentorship, curriculum and project funding.",
  },
  {
    name: "Civic Tech Lab",
    tag: "Innovation",
    desc: "Hackathons and incubation building digital tools that make governance more transparent and accountable.",
  },
  {
    name: "Community Champions",
    tag: "Community",
    desc: "Grassroots initiatives mobilising young volunteers to lead sustainable projects in their communities.",
  },
  {
    name: "Policy Voices",
    tag: "Advocacy",
    desc: "Equipping youth to engage policymakers and advocate for youth-inclusive policy at national levels.",
  },
  {
    name: "Founders Accelerator",
    tag: "Entrepreneurship",
    desc: "Supporting young entrepreneurs with training, mentorship and seed connections to grow their ventures.",
  },
  {
    name: "Governance Summit",
    tag: "Governance",
    desc: "Our flagship annual convening of young leaders, policymakers and partners from across Africa.",
  },
];

// Hero pillar strip. Ring colours follow the brand sample.
const pillars = [
  { lines: ["Leadership", "Development"], icon: Icon.summit, ring: "border-green-300" },
  { lines: ["Good Governance", "& Civic Engagement"], icon: Icon.civic, ring: "border-leaf" },
  { lines: ["Entrepreneurship", "& Innovation"], icon: Icon.bulbBright, ring: "border-orange-vivid" },
  { lines: ["Community", "Development"], icon: Icon.community, ring: "border-green-300" },
  { lines: ["Policy Advocacy", "& Research"], icon: Icon.docSearch, ring: "border-orange-vivid" },
  { lines: ["Pan-African", "Collaboration"], icon: Icon.africa, ring: "border-leaf" },
];

export default function OurWorkPage() {
  return (
    <>
      <PhotoHero
        image="/images/our-work-panel.jpg"
        imagePosition="60% center"
        eyebrow="Our Work"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our Work", href: "/our-work" },
        ]}
        title={
          <>
            <span className="lg:block">Six pillars. One</span>{" "}
            <span className="lg:block">transformed continent.</span>
          </>
        }
        subtitle="From grassroots community projects to continental policy advocacy, our work equips young Africans to lead change where it matters most."
      >
        <ul
          aria-label="Our six pillars"
          className="mt-14 grid grid-cols-2 gap-y-10 sm:grid-cols-3 xl:grid-cols-6"
        >
          {pillars.map(({ lines, icon: PillarIcon, ring }, i) => (
            <li
              key={lines[0]}
              className={`flex flex-col items-center px-3 text-center ${
                i > 0 ? "xl:border-l xl:border-white/20" : ""
              }`}
            >
              <span
                className={`grid h-20 w-20 place-items-center rounded-full border-2 bg-green-950/40 backdrop-blur-sm [--icon-accent:var(--color-orange-vivid)] ${ring}`}
              >
                <PillarIcon strokeWidth={1.5} className="h-10 w-10 text-white" />
              </span>
              <p className="mt-4 font-medium leading-snug text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.6)]">
                <span className="block">{lines[0]}</span>
                <span className="block">{lines[1]}</span>
              </p>
            </li>
          ))}
        </ul>
      </PhotoHero>

      {/* Focus areas */}
      <Section id="focus-areas" className="py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Focus Areas</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
            Where we focus our energy
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <Reveal key={area.slug} delay={(i % 3) * 80}>
              <FocusCard {...area} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Programs */}
      <section id="programs" className="bg-green-50/60 py-20 sm:py-24">
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <Eyebrow>Programs</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
                Flagship programs
              </h2>
            </Reveal>
            <Button href="/get-involved/member" variant="outline" withArrow>
              Apply to a program
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-green-100 bg-white p-6 transition-shadow hover:shadow-lg">
                  <span className="inline-flex w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-400">
                    {p.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-charcoal">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </section>

      {/* Impact */}
      <section id="impact" className="relative overflow-hidden bg-green-800 py-20 text-white sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <Section>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow dark>Our Impact</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Measurable, transparent impact
            </h2>
            <p className="mt-4 text-green-50/85">
              We hold ourselves accountable to the communities we serve. Here is
              the difference we have made together.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="text-center">
                <p className="text-5xl font-extrabold text-orange-300">
                  <Counter value={s.value} />
                </p>
                <p className="mt-3 text-sm text-green-50/85">{s.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/resources" variant="accent" withArrow>
              <Icon.download className="h-4 w-4" /> Download our Annual Impact Report
            </Button>
          </Reveal>
        </Section>
      </section>

      <CallToJoin />
    </>
  );
}
