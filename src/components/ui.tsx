import Link from "next/link";
import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Icon } from "./Icons";

/* ---------------- Button ---------------- */
type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?:
    | "primary"
    | "accent"
    | "vivid"
    | "outline"
    | "outlineLight"
    | "ghost"
    | "light";
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
};

const variants: Record<string, string> = {
  primary: "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/20",
  accent: "bg-orange-400 text-white hover:bg-orange-500 shadow-lg shadow-orange-400/25",
  vivid: "bg-orange-vivid text-white hover:bg-orange-vivid-dark shadow-lg shadow-orange-vivid/30",
  outline: "border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white",
  outlineLight: "border-2 border-white/80 text-white hover:bg-white hover:text-green-900",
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

/* ---------------- Photo backdrop (photo heroes) ---------------- */
/**
 * A photo pinned to the right of a hero that melts into the deep-green
 * section behind it (left, top and bottom fades). On small screens it sits
 * behind the text under a dark overlay. The parent section needs
 * `relative isolate overflow-hidden bg-green-950`.
 */
export function PhotoBackdrop({
  src,
  position = "center",
  className = "lg:w-[72%]",
  sizes = "(min-width: 1024px) 72vw, 100vw",
  height,
}: {
  src: string;
  /** CSS object-position, e.g. "center 35%". */
  position?: string;
  /** Width of the photo area on large screens. */
  className?: string;
  sizes?: string;
  /** Cap the photo's height (CSS length) for tall sections; it fades out at the bottom. */
  height?: string;
}) {
  return (
    <div
      aria-hidden
      className={`absolute inset-y-0 right-0 -z-10 w-full ${className}`}
      style={height ? { bottom: "auto", height } : undefined}
    >
      <Image
        src={src}
        alt=""
        fill
        preload
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-green-950/80 lg:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-green-950 from-0% via-green-950/55 via-35% to-transparent to-75% lg:block" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-green-950/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-green-950 to-transparent" />
    </div>
  );
}

/* ---------------- Photo hero (interior pages with a photo) ---------------- */
/**
 * Deep-green interior hero with a blended photo: breadcrumb, orange eyebrow,
 * large headline and subtitle. `children` renders below the subtitle (e.g. a
 * highlights strip). Use `<span className="lg:block">` in `title` to set
 * desktop line breaks.
 */
export function PhotoHero({
  image,
  imagePosition,
  photoHeight,
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  children,
}: {
  image: string;
  imagePosition?: string;
  /** See PhotoBackdrop `height` — use when `children` make the hero tall. */
  photoHeight?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-green-950 text-white">
      <PhotoBackdrop
        src={image}
        position={imagePosition}
        className="lg:w-[70%]"
        sizes="(min-width: 1024px) 70vw, 100vw"
        height={photoHeight}
      />

      <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pt-40 lg:pb-16">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm text-white/75"
          >
            {breadcrumb.map((b, i) => {
              const last = i === breadcrumb.length - 1;
              return (
                <span key={b.href} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden className="text-white/40">
                      /
                    </span>
                  )}
                  {last ? (
                    <span aria-current="page" className="text-white/90">
                      {b.label}
                    </span>
                  ) : (
                    <Link href={b.href} className="hover:text-white">
                      {b.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <p className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-orange-vivid">
          <span aria-hidden className="h-0.5 w-8 bg-current" />
          {eyebrow}
        </p>

        <h1 className="mt-5 max-w-5xl text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}

/* ---------------- Hero highlights strip ---------------- */
// Hairline dividers for the 1-, 2- and 4-column layouts (designed for 4 items).
const highlightBorders = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t xl:border-l xl:border-t-0",
  "border-t sm:border-l xl:border-t-0",
];

/** Frosted strip of four orange-icon highlights, for use inside <PhotoHero>. */
export function HeroHighlights({
  items,
  className = "mt-14",
}: {
  items: {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    title?: string;
    desc: string;
  }[];
  className?: string;
}) {
  return (
    <ul
      className={`grid overflow-hidden rounded-2xl border border-white/20 bg-green-950/45 backdrop-blur-md sm:grid-cols-2 xl:grid-cols-4 ${className}`}
    >
      {items.map(({ icon: ItemIcon, title, desc }, i) => (
        <li
          key={title ?? desc}
          className={`flex items-center gap-5 border-white/15 px-6 py-6 xl:gap-4 xl:px-5 xl:py-8 ${highlightBorders[i] ?? "border-t"}`}
        >
          <ItemIcon
            strokeWidth={1.4}
            className="h-12 w-12 shrink-0 text-orange-vivid"
          />
          <div>
            {title && <p className="font-semibold text-white">{title}</p>}
            <p
              className={
                title
                  ? "mt-1 text-sm leading-snug text-white/75"
                  : "text-[0.95rem] leading-snug text-white/85"
              }
            >
              {desc}
            </p>
          </div>
        </li>
      ))}
    </ul>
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
