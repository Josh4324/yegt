import Link from "next/link";
import { Icon, type IconName } from "./Icons";

export function FocusCard({
  slug,
  title,
  short,
  icon,
  color,
}: {
  slug: string;
  title: string;
  short: string;
  icon: string;
  color: string;
}) {
  const IconComp = Icon[icon as IconName] ?? Icon.star;
  const accent = color === "orange";
  return (
    <Link
      href={`/our-work/${slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-green-900/10"
    >
      <span
        className={`grid h-14 w-14 place-items-center rounded-2xl transition-colors ${
          accent
            ? "bg-orange-50 text-orange-400 group-hover:bg-orange-400"
            : "bg-green-50 text-green-500 group-hover:bg-green-500"
        } group-hover:text-white`}
      >
        <IconComp className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-lg font-bold leading-snug text-charcoal">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{short}</p>
      <span
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
          accent ? "text-orange-400" : "text-green-600"
        }`}
      >
        Learn more
        <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
