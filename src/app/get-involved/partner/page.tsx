import type { Metadata } from "next";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { PartnerForm } from "@/components/forms/PartnerForm";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with YEGT Africa to scale youth empowerment and governance transformation across the continent. Explore partnership tiers and submit an inquiry.",
};

const tiers = [
  {
    name: "Program Partner",
    desc: "Co-design and co-deliver programs in your focus area or region.",
    icon: Icon.handshake,
  },
  {
    name: "Funding Partner",
    desc: "Fund fellowships, trainings and community initiatives at scale.",
    icon: Icon.heart,
  },
  {
    name: "Strategic Partner",
    desc: "Long-term collaboration on advocacy, research and continental impact.",
    icon: Icon.globe,
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Let's transform Africa, together."
        subtitle="We collaborate with NGOs, governments, donors, embassies and corporates who share our commitment to youth and good governance."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Partner With Us", href: "/get-involved/partner" },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Partnership Tiers</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
            Ways to partner
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <div className="flex h-full flex-col rounded-2xl border border-green-100 bg-white p-7 transition-shadow hover:shadow-lg">
                <span className="grid h-13 w-13 place-items-center rounded-xl bg-green-50 p-3 text-green-500">
                  <t.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-charcoal">{t.name}</h3>
                <p className="mt-2 text-sm text-muted">{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Current partners */}
        <Reveal className="mt-16">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted">
            Trusted by partners across the continent
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {["Unity Foundation", "AfriDev", "OpenGov", "YouthCorp", "RiseFund", "CivicLab"].map(
              (p) => (
                <div
                  key={p}
                  className="grid h-20 place-items-center rounded-xl border border-green-100 bg-white px-4 text-center text-sm font-bold text-green-700/70"
                >
                  {p}
                </div>
              )
            )}
          </div>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">
            <h2 className="text-2xl font-extrabold text-charcoal">
              Partnership inquiry
            </h2>
            <p className="mt-2 text-sm text-muted">
              Tell us about your organization and how you&apos;d like to
              collaborate. Our partnerships team will be in touch.
            </p>
            <div className="mt-6">
              <PartnerForm />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
