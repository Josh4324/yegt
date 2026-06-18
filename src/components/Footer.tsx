import Link from "next/link";
import { site, nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { NewsletterForm } from "./forms/NewsletterForm";

const socialIcons = [
  { key: "facebook", icon: Icon.facebook, label: "Facebook" },
  { key: "instagram", icon: Icon.instagram, label: "Instagram" },
  { key: "twitter", icon: Icon.twitter, label: "X / Twitter" },
  { key: "linkedin", icon: Icon.linkedin, label: "LinkedIn" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-green-800 text-green-50">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />

      {/* Newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Stay in the movement.
            </h2>
            <p className="mt-2 max-w-md text-green-100/80">
              Get programs, opportunities and impact stories delivered to your
              inbox. No spam — just the work.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-green-100/75">
            {site.tagline}
          </p>
          <div className="mt-5 flex gap-2.5">
            {socialIcons.map(({ key, icon: I, label }) => (
              <a
                key={key}
                href={site.socials[key]}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-400"
              >
                <I className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-green-100/75 transition-colors hover:text-orange-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Get Involved
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav
              .find((n) => n.href === "/get-involved")
              ?.children?.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-green-100/75 transition-colors hover:text-orange-300"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-green-100/75">
            <li className="flex items-start gap-2.5">
              <Icon.pin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-orange-300" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon.phone className="h-4.5 w-4.5 shrink-0 text-orange-300" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon.mail className="h-4.5 w-4.5 shrink-0 text-orange-300" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-green-100/60 sm:flex-row sm:px-8">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
            <span>A non-partisan, non-profit movement.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
