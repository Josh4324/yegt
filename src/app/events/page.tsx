import type { Metadata } from "next";
import { events } from "@/lib/site";
import { Section, Eyebrow, Button, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past events from YEGT Africa — summits, bootcamps, webinars and community days across the continent.",
};

function fmt(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-GB", { day: "2-digit" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
    full: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

function EventRow({
  e,
}: {
  e: (typeof events)[number];
}) {
  const date = fmt(e.date);
  const isUpcoming = e.status === "upcoming";
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-green-100 bg-white p-6 transition-shadow hover:shadow-lg sm:flex-row sm:items-center">
      <div
        className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl text-center ${
          isUpcoming ? "bg-green-500 text-white" : "bg-green-50 text-green-700"
        }`}
      >
        <span className="text-2xl font-extrabold leading-none">{date.day}</span>
        <span className="text-xs font-bold uppercase">{date.month}</span>
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-bold text-charcoal">{e.title}</h3>
          {isUpcoming && (
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-400">
              Upcoming
            </span>
          )}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Icon.calendar className="h-4 w-4" /> {date.full}
          </span>
          <span className="flex items-center gap-1.5">
            <Icon.pin className="h-4 w-4" /> {e.location}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted">{e.description}</p>
      </div>
      {isUpcoming && (
        <Button href="/contact" variant="accent" className="shrink-0">
          Register / RSVP
        </Button>
      )}
    </div>
  );
}

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Where the movement comes together."
        subtitle="From flagship summits to local bootcamps and online webinars — find an event near you and join in."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
        ]}
      />

      <Section className="py-16 sm:py-20">
        <Reveal>
          <Eyebrow>Upcoming</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
            Upcoming events
          </h2>
        </Reveal>
        <div className="mt-8 space-y-5">
          {upcoming.map((e, i) => (
            <Reveal key={e.slug} delay={i * 70}>
              <EventRow e={e} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <Eyebrow>Archive</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-charcoal">
            Past events
          </h2>
        </Reveal>
        <div className="mt-8 space-y-5">
          {past.map((e, i) => (
            <Reveal key={e.slug} delay={i * 70}>
              <EventRow e={e} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
