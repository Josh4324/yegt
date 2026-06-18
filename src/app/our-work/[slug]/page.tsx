import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { focusAreas } from "@/lib/site";
import { Section, Eyebrow, Button, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CallToJoin } from "@/app/about/page";

/** Detail content for each focus area sub-page (PRD §6.2.3). */
const details: Record<
  string,
  { intro: string; activities: string[]; stories: { title: string; quote: string; who: string }[] }
> = {
  "good-governance": {
    intro:
      "We promote transparency, accountability and active citizen participation — helping young people understand how power works and how to hold it to account.",
    activities: [
      "Civic education workshops and town halls",
      "Budget-tracking and transparency campaigns",
      "Youth participation in local government forums",
      "Voter education and democratic engagement drives",
    ],
    stories: [
      {
        title: "From observer to organiser",
        quote:
          "YEGT showed me that accountability isn't someone else's job — it's mine. I now lead a budget-tracking group in my ward.",
        who: "Community organiser, Accra",
      },
    ],
  },
  "capacity-building": {
    intro:
      "We equip young people with the skills, knowledge and leadership capabilities they need to lead in their communities, careers and countries.",
    activities: [
      "Leadership fellowships and bootcamps",
      "Public speaking and communication training",
      "Mentorship pairing with experienced leaders",
      "Digital and professional skills development",
    ],
    stories: [
      {
        title: "Finding my voice",
        quote:
          "The fellowship gave me the confidence and tools to lead. A year later I'm running a youth network of 300 members.",
        who: "Fellowship alumna, Lagos",
      },
    ],
  },
  innovation: {
    intro:
      "We drive innovation and support young entrepreneurs building solutions to Africa's most pressing challenges.",
    activities: [
      "Civic-tech hackathons and innovation labs",
      "Startup incubation and mentorship",
      "Seed-stage connections and pitch support",
      "Digital skills and product training",
    ],
    stories: [
      {
        title: "An idea, made real",
        quote:
          "Our SMS budget-tracker started at a YEGT hackathon. It's now piloted by two local governments.",
        who: "Hackathon winner, Kampala",
      },
    ],
  },
  community: {
    intro:
      "We build stronger communities through sustainable, youth-led initiatives that respond to real local needs.",
    activities: [
      "Community development projects",
      "Volunteer mobilisation and coordination",
      "Local civic dialogue and problem-solving",
      "Sustainable livelihoods initiatives",
    ],
    stories: [
      {
        title: "My community, my responsibility",
        quote:
          "We cleaned the canal, then built a recycling co-op. Young people did that — with YEGT behind us.",
        who: "Community Champion, Nairobi",
      },
    ],
  },
  advocacy: {
    intro:
      "We advocate for youth inclusion and influence better, more youth-responsive policy across the continent.",
    activities: [
      "Policy research and youth-led briefs",
      "Engagement with policymakers and legislators",
      "Campaigns for youth-inclusive policy",
      "Coalition-building with civil society",
    ],
    stories: [
      {
        title: "A seat at the table",
        quote:
          "We took our policy brief to the state assembly. For the first time, young people were consulted on the youth budget.",
        who: "Policy Voices participant, Abuja",
      },
    ],
  },
  partnerships: {
    intro:
      "We build strategic partnerships and networks that multiply our impact and connect young Africans to opportunity.",
    activities: [
      "Partnerships with NGOs, government and donors",
      "Cross-border youth networks",
      "Corporate and CSR collaborations",
      "Knowledge-sharing and joint programs",
    ],
    stories: [
      {
        title: "Stronger together",
        quote:
          "Through YEGT's network I connected with partners in three countries. Our program now reaches rural communities we never could alone.",
        who: "Partner organisation lead, Kigali",
      },
    ],
  },
};

export function generateStaticParams() {
  return focusAreas.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = focusAreas.find((f) => f.slug === slug);
  if (!area) return { title: "Focus Area" };
  return { title: area.title, description: area.short };
}

export default async function FocusAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = focusAreas.find((f) => f.slug === slug);
  const detail = details[slug];
  if (!area || !detail) notFound();

  return (
    <>
      <PageHero
        eyebrow="Focus Area"
        title={area.title}
        subtitle={detail.intro}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our Work", href: "/our-work" },
          { label: area.title, href: `/our-work/${slug}` },
        ]}
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <Eyebrow>Key Activities</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
              What we do in this area
            </h2>
            <ul className="mt-6 space-y-4">
              {detail.activities.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-500 text-white">
                    <Icon.check className="h-4 w-4" />
                  </span>
                  <span className="text-muted">{a}</span>
                </li>
              ))}
            </ul>
            <Button href="/get-involved/member" variant="primary" className="mt-8" withArrow>
              Get involved in this work
            </Button>
          </Reveal>

          <Reveal delay={120}>
            <Eyebrow>Success Story</Eyebrow>
            <div className="mt-4 space-y-6">
              {detail.stories.map((s) => (
                <figure
                  key={s.title}
                  className="rounded-3xl bg-green-600 p-8 text-white"
                >
                  <Icon.star className="h-8 w-8 text-orange-300" />
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <blockquote className="mt-3 text-green-50/90">
                    “{s.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-orange-200">
                    — {s.who}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Related areas */}
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold text-charcoal">
            Explore other focus areas
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {focusAreas
              .filter((f) => f.slug !== slug)
              .map((f) => (
                <Button key={f.slug} href={`/our-work/${f.slug}`} variant="ghost">
                  {f.title}
                </Button>
              ))}
          </div>
        </div>
      </Section>

      <CallToJoin />
    </>
  );
}
