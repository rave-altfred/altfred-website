import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/marketing/HeroVisual";
import { hero } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dotgrid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16 lg:py-32">
          <div className="animate-rise">
            <p className="flex items-center gap-2 font-mono text-sm text-muted">
              <span aria-hidden className="text-ink">
                &gt;
              </span>
              technology &amp; digital ventures
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {hero.subheadline}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/what-we-do" size="lg">
                Learn More
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
          <div className="hidden animate-rise lg:block">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
