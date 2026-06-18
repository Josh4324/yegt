import { Button } from "@/components/ui";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-green-700 px-5 text-center text-white">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
      <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" aria-hidden />
      <div className="relative">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-white/10 text-orange-300">
          <Icon.torch className="h-10 w-10" />
        </span>
        <p className="mt-8 text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          This page wandered off the map.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-green-50/85">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back to the movement.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="accent" size="lg" withArrow>
            Back to home
          </Button>
          <Button href="/contact" variant="light" size="lg">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
