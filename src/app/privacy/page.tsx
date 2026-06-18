import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Section, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How YEGT Africa collects, uses and protects your personal data, in compliance with the NDPA and GDPR.",
};

const sections = [
  {
    h: "Introduction",
    p: `This Privacy Policy explains how ${site.legalName} ("YEGT Africa", "we") collects, uses and protects your personal data when you use our website. We are committed to handling your data in compliance with the Nigeria Data Protection Act (NDPA) and the GDPR where applicable.`,
  },
  {
    h: "Information we collect",
    p: "We collect information you provide directly — such as your name, email, phone number and country — when you become a member, subscribe to our newsletter, make a donation, or contact us. We also collect limited analytics data about how the site is used.",
  },
  {
    h: "How we use your data",
    p: "We use your data to process membership and donations, send communications you have opted into, respond to inquiries, and improve our programs and website. We never sell your personal data.",
  },
  {
    h: "Payment data",
    p: "All payments are processed by PCI-DSS compliant gateways (Paystack, Flutterwave, Stripe). We do not store your card details on our servers.",
  },
  {
    h: "Cookies",
    p: "We use cookies to enable core functionality and, with your consent, to understand site usage. You can manage your preferences at any time through the cookie banner.",
  },
  {
    h: "Your rights",
    p: "You have the right to access, correct or delete your personal data, and to withdraw consent at any time. To exercise these rights, contact us using the details below.",
  },
  {
    h: "Contact",
    p: `For any privacy-related questions, email us at ${site.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Your trust matters. Here's how we handle and protect your personal data."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy" },
        ]}
      />
      <Section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-extrabold text-charcoal">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
            </div>
          ))}
          <p className="text-sm text-muted">Last updated: June 2026</p>
        </div>
      </Section>
    </>
  );
}
