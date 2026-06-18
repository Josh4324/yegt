import type { Metadata } from "next";
import { site, faqs } from "@/lib/site";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { ContactForm } from "@/components/forms/ContactForm";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with YEGT Africa. Send us a message, find our contact details, or read answers to frequently asked questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk. We'd love to hear from you."
        subtitle="Whether you're a young person, a partner, a journalist or a supporter — reach out and our team will respond."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <Section className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Contact details */}
          <Reveal>
            <Eyebrow>Reach Us</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
              Contact details
            </h2>
            <div className="mt-6 space-y-4">
              <ContactItem icon={<Icon.pin className="h-5 w-5" />} label="Address" value={site.address} />
              <ContactItem
                icon={<Icon.phone className="h-5 w-5" />}
                label="Phone"
                value={site.phone}
                href={`tel:${site.phone.replace(/\s/g, "")}`}
              />
              <ContactItem
                icon={<Icon.mail className="h-5 w-5" />}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />
            </div>

            {/* Socials */}
            <div className="mt-8">
              <p className="text-sm font-bold text-charcoal">Follow the movement</p>
              <div className="mt-3 flex gap-2.5">
                {[
                  { href: site.socials.facebook, I: Icon.facebook, l: "Facebook" },
                  { href: site.socials.instagram, I: Icon.instagram, l: "Instagram" },
                  { href: site.socials.twitter, I: Icon.twitter, l: "X" },
                  { href: site.socials.linkedin, I: Icon.linkedin, l: "LinkedIn" },
                ].map(({ href, I, l }) => (
                  <a
                    key={l}
                    href={href}
                    aria-label={l}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full bg-green-500 text-white transition-colors hover:bg-orange-400"
                  >
                    <I className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-green-100">
              <div className="relative grid h-56 place-items-center bg-green-50">
                <div className="bg-grid absolute inset-0 opacity-30" />
                <div className="relative text-center text-green-700">
                  <Icon.pin className="mx-auto h-10 w-10" />
                  <p className="mt-2 font-bold">{site.address}</p>
                  <p className="text-sm text-muted">Interactive map embed</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-extrabold text-charcoal">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fill in the form and we&apos;ll route your message to the right
                team.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <section className="bg-green-50/60 py-16 sm:py-20">
        <Section>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq items={faqs} />
          </div>
        </Section>
      </section>
    </>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-green-100 bg-white p-5 transition-shadow hover:shadow-sm">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-500">
        {icon}
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-muted">
          {label}
        </p>
        <p className="mt-0.5 font-semibold text-charcoal">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}
