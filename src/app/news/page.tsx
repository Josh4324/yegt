import type { Metadata } from "next";
import { articles } from "@/lib/site";
import { PhotoHero } from "@/components/ui";
import { NewsList } from "@/components/NewsList";

export const metadata: Metadata = {
  title: "News & Stories",
  description:
    "The latest news, stories and updates from the YEGT Africa movement — programs, events, partnerships and the young people leading change.",
};

export default function NewsPage() {
  return (
    <PhotoHero
      image="/images/news-speaker.jpg"
      imagePosition="center 30%"
      photoHeight="60rem"
      eyebrow="News & Stories"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "News & Stories", href: "/news" },
      ]}
      title={
        <>
          <span className="lg:block">The latest from</span>{" "}
          <span className="lg:block">
            the movement<span className="text-orange-vivid">.</span>
          </span>
        </>
      }
      subtitle="Updates, stories and reflections from across our programs, events and the communities we serve."
    >
      <NewsList articles={articles} />
    </PhotoHero>
  );
}
