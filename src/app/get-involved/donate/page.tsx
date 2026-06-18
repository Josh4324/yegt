import type { Metadata } from "next";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { DonateForm } from "@/components/forms/DonateForm";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support YEGT Africa. Your donation funds leadership fellowships, capacity-building trainings and community initiatives — not overhead.",
};

const impact = [
  { amount: "$25", desc: "Sponsors a young person's place at a leadership workshop." },
  { amount: "$50", desc: "Funds civic-education materials for a community group." },
  { amount: "$100", desc: "Supports a fellow through a month of the leadership program." },
  { amount: "$250", desc: "Helps run a full community development day." },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Your gift builds Africa's next generation of leaders."
        subtitle="Every donation goes directly to programs that empower young Africans. We publish an annual impact report so you can see exactly what your support achieves."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Donate", href: "/get-involved/donate" },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <Eyebrow>Your Impact</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
              What your donation does
            </h2>
            <div className="mt-6 space-y-4">
              {impact.map((i) => (
                <div
                  key={i.amount}
                  className="flex items-center gap-5 rounded-2xl border border-green-100 bg-white p-5"
                >
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-green-500 text-lg font-extrabold text-white">
                    {i.amount}
                  </span>
                  <p className="text-muted">{i.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-green-50 p-6">
              <Icon.scale className="h-6 w-6 shrink-0 text-green-500" />
              <p className="text-sm text-muted">
                <span className="font-bold text-green-700">100% transparent.</span>{" "}
                Payments are processed securely by PCI-DSS compliant gateways. No
                card data is ever stored on our site.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <DonateForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
