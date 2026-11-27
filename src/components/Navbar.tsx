"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet whenever navigation occurs.
  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // Lock scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Every page opens with a dark green hero, so while the header is
  // transparent (not scrolled) it renders in "light" mode for contrast.
  // Once scrolled it sits on a white background and switches to dark text.
  const light = !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Logo variant={light ? "light" : "dark"} />

        {/* Desktop nav */}
        <ul className="hidden items-center lg:flex xl:gap-1">
          {nav.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                className={`relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition-colors xl:px-4 ${
                  light
                    ? isActive(item.href)
                      ? "text-white"
                      : "text-white/85 hover:text-white"
                    : isActive(item.href)
                      ? "text-green-600"
                      : "text-charcoal/80 hover:text-green-600"
                }`}
              >
                {item.label}
                {item.children && (
                  <Icon.chevron className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                )}
                {isActive(item.href) && (
                  <span
                    aria-hidden
                    className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-orange-vivid xl:inset-x-4"
                  />
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-green-100 bg-white p-2 shadow-xl shadow-green-900/5">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-green-50"
                      >
                        <span className="block text-sm font-semibold text-charcoal">
                          {child.label}
                        </span>
                        {child.desc && (
                          <span className="block text-xs text-muted">
                            {child.desc}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Persistent CTA (FR-02) */}
        <div className="flex items-center gap-2">
          <Link
            href="/get-involved/member"
            className="hidden shrink-0 rounded-full bg-orange-vivid px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-vivid/30 transition-all hover:bg-orange-vivid-dark hover:-translate-y-0.5 sm:inline-flex"
          >
            Join the Movement
          </Link>

          {/* Hamburger (FR-03, < 1024px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
              light
                ? "border-white/30 bg-white/10 text-white"
                : "border-green-100 bg-white text-green-700"
            }`}
          >
            {mobileOpen ? (
              <Icon.close className="h-5 w-5" />
            ) : (
              <Icon.menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-x-0 top-[72px] z-40 origin-top overflow-y-auto bg-white px-5 pb-10 pt-2 transition-all duration-300 sm:top-[80px] lg:hidden ${
          mobileOpen
            ? "max-h-[calc(100vh-72px)] opacity-100 sm:max-h-[calc(100vh-80px)]"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="divide-y divide-green-50">
          {nav.map((item) => (
            <li key={item.href} className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  className={`flex-1 py-3 text-base font-semibold ${
                    isActive(item.href) ? "text-green-600" : "text-charcoal"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    onClick={() =>
                      setOpenGroup((g) => (g === item.href ? null : item.href))
                    }
                    className="grid h-9 w-9 place-items-center text-green-600"
                  >
                    <Icon.chevron
                      className={`h-4 w-4 transition-transform ${
                        openGroup === item.href ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
              {item.children && openGroup === item.href && (
                <ul className="mb-2 ml-1 space-y-1 border-l-2 border-green-100 pl-4">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="block py-2 text-sm text-muted hover:text-green-600"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link
          href="/get-involved/member"
          className="mt-5 flex w-full items-center justify-center rounded-full bg-orange-vivid px-5 py-3.5 text-base font-bold text-white shadow-lg hover:bg-orange-vivid-dark"
        >
          Join the Movement
        </Link>
      </div>
    </header>
  );
}
