import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icons";

/* ---------------- Button ---------------- */
type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "outline" | "ghost" | "light";
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
};

const variants: Record<string, string> = {
  primary: "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/20",
  accent: "bg-orange-400 text-white hover:bg-orange-500 shadow-lg shadow-orange-400/25",
  outline: "border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white",
  ghost: "text-green-600 hover:bg-green-50",
  light: "bg-white text-green-700 hover:bg-green-50 shadow-lg",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${
    size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm"
  } ${variants[variant]} ${className}`;

  const inner = (
    <>
      {children}
      {withArrow && (
        <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={cls}>
      {inner}
    </button>
  );
}

/* ---------------- Section ---------------- */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/* ---------------- Eyebrow / section label ---------------- */
export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
        dark ? "text-orange-300" : "text-orange-400"
      }`}
    >
      <span className="h-px w-6 bg-current" />
      {children}
    </span>
  );
}

/* ---------------- Page hero (interior pages) ---------------- */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-green-700 px-5 pb-16 pt-32 text-white sm:px-8 sm:pt-40">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div
        className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-green-400/30 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl">
        {breadcrumb && (
          <nav className="mb-5 flex items-center gap-2 text-sm text-green-100/80">
            {breadcrumb.map((b, i) => (
              <span key={b.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-green-200/50">/</span>}
                <Link href={b.href} className="hover:text-white">
                  {b.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-green-50/90">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
