import { buttonVariants } from "@/components/ui/button";
import { Liquid } from "@/components/canvasui/Liquid";
import { hero } from "@/content/sections";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      <Liquid
        rainbow
        drift
        interactive={false}
        velocityDissipation={0.98}
        style={{ minHeight: 420 }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 py-20 sm:py-28">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            {hero.eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            {hero.headline}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">{hero.subhead}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={hero.primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </Liquid>
    </section>
  );
}
