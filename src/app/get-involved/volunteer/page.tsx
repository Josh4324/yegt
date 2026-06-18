import type { Metadata } from "next";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { VolunteerForm } from "@/components/forms/VolunteerForm";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Give your time and skills to YEGT Africa. Explore open volunteer roles and apply to support the movement.",
};

const roles = [
  { title: "Events & Logistics", desc: "Help plan and run summits, bootcamps and community events." },
  { title: "Content & Communications", desc: "Write, design and tell the stories of the movement." },
  { title: "Community Mobilisation", desc: "Rally and organise young people in your area." },
  { title: "Research & Policy", desc: "Support advocacy with research, briefs and analysis." },
  { title: "Tech & Digital", desc: "Build and maintain tools, platforms and digital campaigns." },
  { title: "Mentorship", desc: "Guide and coach emerging young leaders." },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Give your time. Multiply the impact."
        subtitle="Our movement runs on the energy of volunteers. Lend your skills and be part of the change you want to see."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Volunteer", href: "/get-involved/volunteer" },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <Eyebrow>Open Roles</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
              Where you can help
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {roles.map((r) => (
                <div
                  key={r.title}
                  className="rounded-2xl border border-green-100 bg-white p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-orange-50 text-orange-400">
                    <Icon.star className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-charcoal">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted">{r.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-extrabold text-charcoal">
                Volunteer application
              </h2>
              <p className="mt-2 text-sm text-muted">
                Tell us a little about you and how you&apos;d like to contribute.
              </p>
              <div className="mt-6">
                <VolunteerForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
