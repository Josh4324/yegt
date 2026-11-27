import Link from "next/link";
import Image from "next/image";

/**
 * Brand lock-up: the emblem (public/logo-mark.png, cropped from the full
 * logo) on a white circular badge, followed by the "YEGT / AFRICA" wordmark
 * set as live text so it stays crisp at any size.
 *
 * - "light": white wordmark, for dark surfaces (transparent navbar over the
 *   hero, footer).
 * - "dark": green wordmark, for the white scrolled navbar.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      aria-label="YEGT Africa — home"
      className="group inline-flex shrink-0 items-center gap-3"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white shadow-lg shadow-black/25 ring-1 ring-black/5 transition-transform group-hover:-translate-y-0.5 sm:h-14 sm:w-14">
        <Image
          src="/logo-mark.png"
          alt=""
          width={256}
          height={256}
          preload
          sizes="56px"
          className="h-[80%] w-[80%] object-contain"
        />
      </span>
      <span aria-hidden className="flex flex-col">
        <span
          className={`font-display text-[1.7rem] font-extrabold leading-none tracking-tight sm:text-[2rem] ${
            light ? "text-white" : "text-green-700"
          }`}
        >
          YEGT
        </span>
        <span
          className={`mt-1 flex justify-between border-t pt-1 text-[0.6rem] font-semibold leading-none sm:text-[0.7rem] ${
            light ? "border-white/60 text-white" : "border-green-200 text-green-600"
          }`}
        >
          {"AFRICA".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </span>
      </span>
    </Link>
  );
}
