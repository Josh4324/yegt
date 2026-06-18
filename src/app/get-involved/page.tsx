import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Become a member, partner with us, volunteer or donate — find your way to join the YEGT Africa movement.",
};

const ways = [
  {
    title: "Become a Member",
    desc: "Join a continental network of young leaders. Free, open and non-partisan — with access to training, events and opportunities.",
    href: "/get-involved/member",
    icon: Icon.users,
    accent: false,
  },
  {
    title: "Partner With Us",
    desc: "NGOs, governments, donors and corporates — collaborate with a credible, transparent youth movement to scale impact.",
    href: "/get-involved/partner",
    icon: Icon.handshake,
    accent: true,
  },
  {
    title: "Volunteer",
    desc: "Give your time and skills. From events to research to mentorship, there's a role for every passion.",
    href: "/get-involved/volunteer",
    icon: Icon.star,
    accent: false,
  },
  {
    title: "Donate",
    desc: "Fund fellowships, trainings and community initiatives. Every contribution goes directly to programs.",
    href: "/get-involved/donate",
    icon: Icon.heart,
    accent: true,
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Find your place in the movement."
        subtitle="Whether you have time, skills, resources or simply passion — there's a meaningful way for you to drive change with us."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Ways to Engage</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
            Four ways to make an impact
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 90}>
              <Link
                href={w.href}
                className={`group flex h-full flex-col rounded-3xl p-9 transition-all hover:-translate-y-1.5 ${
                  w.accent
                    ? "bg-green-600 text-white hover:shadow-xl hover:shadow-green-900/15"
                    : "border border-green-100 bg-white hover:shadow-xl"
                }`}
              >
                <span
                  className={`grid h-16 w-16 place-items-center rounded-2xl ${
                    w.accent
                      ? "bg-white/15 text-white"
                      : "bg-green-50 text-green-500"
                  }`}
                >
                  <w.icon className="h-8 w-8" />
                </span>
                <h3
                  className={`mt-6 text-2xl font-bold ${
                    w.accent ? "text-white" : "text-charcoal"
                  }`}
                >
                  {w.title}
                </h3>
                <p
                  className={`mt-3 flex-1 ${
                    w.accent ? "text-green-50/90" : "text-muted"
                  }`}
                >
                  {w.desc}
                </p>
                <span
                  className={`mt-6 inline-flex items-center gap-1.5 font-semibold ${
                    w.accent ? "text-orange-200" : "text-green-600"
                  }`}
                >
                  Get started
                  <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
