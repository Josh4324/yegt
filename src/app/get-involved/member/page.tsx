import type { Metadata } from "next";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { MembershipForm } from "@/components/forms/MembershipForm";

export const metadata: Metadata = {
  title: "Become a Member",
  description:
    "Join YEGT Africa — a free, open and non-partisan movement of young African leaders. Sign up to access training, events and opportunities.",
};

const benefits = [
  "Access to leadership trainings, fellowships and bootcamps",
  "Invitations to events, summits and the annual convening",
  "A continental network of like-minded young leaders",
  "Opportunities, scholarships and program announcements",
  "A voice in advocacy campaigns and policy engagement",
  "Recognition and certificates for active participation",
];

export default function MemberPage() {
  return (
    <>
      <PageHero
        eyebrow="Become a Member"
        title="Join the movement. Free, open and for you."
        subtitle="Membership is open to any young African and any person who shares YEGT Africa's vision. There is no fee — only a genuine commitment to creating lasting impact."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Become a Member", href: "/get-involved/member" },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <Eyebrow>Why Join</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
              Membership benefits
            </h2>
            <ul className="mt-6 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-500 text-white">
                    <Icon.check className="h-4 w-4" />
                  </span>
                  <span className="text-muted">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-green-50 p-6">
              <p className="font-bold text-green-700">Eligibility</p>
              <p className="mt-1 text-sm text-muted">
                Young Africans on the continent and in the diaspora, committed
                to ethical leadership, good governance, and sustainable
                development.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-extrabold text-charcoal">
                Membership application
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fill in your details and you&apos;ll receive a confirmation email
                to complete your sign-up.
              </p>
              <div className="mt-6">
                <MembershipForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
