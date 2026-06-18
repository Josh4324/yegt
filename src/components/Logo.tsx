import Link from "next/link";
import Image from "next/image";

/**
 * Brand logo (public/logo.png). The mark is multi-colour on a transparent
 * background and is designed for light surfaces, so on dark backgrounds
 * (the transparent navbar over a hero, or the footer) we sit it on a white
 * rounded badge to preserve its colours and contrast.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label="YEGT Africa — home"
      className="inline-flex items-center transition-transform hover:-translate-y-0.5"
    >
      <span
        className={
          variant === "light"
            ? "inline-flex rounded-xl bg-white p-1.5 shadow-sm"
            : "inline-flex"
        }
      >
        <Image
          src="/logo.png"
          alt=""
          width={132}
          height={143}
          priority
          sizes="56px"
          className="h-11 w-auto sm:h-12"
        />
      </span>
    </Link>
  );
}
