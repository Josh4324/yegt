import type { Metadata } from "next";
import { Section, Eyebrow, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Download YEGT Africa reports, policy briefs, toolkits and governance documents.",
};

const resources = [
  { title: "2025 Annual Impact Report", category: "Reports", size: "4.2 MB", type: "PDF" },
  { title: "Youth & Governance Policy Brief", category: "Policy", size: "1.1 MB", type: "PDF" },
  { title: "Community Organising Toolkit", category: "Toolkits", size: "2.8 MB", type: "PDF" },
  { title: "Leadership Fellowship Handbook", category: "Toolkits", size: "3.5 MB", type: "PDF" },
  { title: "Governance & Registration Documents", category: "Governance", size: "0.9 MB", type: "PDF" },
  { title: "Civic Education Facilitator Guide", category: "Toolkits", size: "2.1 MB", type: "PDF" },
];

const categories = ["All", "Reports", "Policy", "Toolkits", "Governance"];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Reports, briefs & toolkits."
        subtitle="Free, downloadable resources for members, partners, researchers and anyone working to empower African youth."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
      />

      <Section className="py-16 sm:py-20">
        <div className="flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                i === 0
                  ? "bg-green-500 text-white"
                  : "border border-green-100 text-muted"
              }`}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 70}>
              <a
                href="#"
                className="group flex h-full flex-col rounded-2xl border border-green-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-green-50 text-green-500">
                    <Icon.doc className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-400">
                    {r.category}
                  </span>
                </div>
                <h3 className="mt-5 flex-1 text-lg font-bold leading-snug text-charcoal group-hover:text-green-600">
                  {r.title}
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-green-50 pt-4 text-sm text-muted">
                  <span>
                    {r.type} · {r.size}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-green-600">
                    <Icon.download className="h-4 w-4" /> Download
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
