import type { Metadata } from "next";
import { articles } from "@/lib/site";
import { Section, PageHero } from "@/components/ui";
import { NewsList } from "@/components/NewsList";

export const metadata: Metadata = {
  title: "News & Stories",
  description:
    "The latest news, stories and updates from the YEGT Africa movement — programs, events, partnerships and the young people leading change.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Stories"
        title="The latest from the movement."
        subtitle="Updates, stories and reflections from across our programs, events and the communities we serve."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "News & Stories", href: "/news" },
        ]}
      />
      <Section className="py-16 sm:py-20">
        <NewsList articles={articles} />
      </Section>
    </>
  );
}
