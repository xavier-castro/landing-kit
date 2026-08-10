import { buttonVariants } from "@/components/ui/button";
import { ctaBand } from "@/content/sections";
import { cn } from "@/lib/utils";

export function CtaBandSection() {
  return (
    <section className="section-y pt-0">
      <div className="page-container">
        <div className="panel-shadow relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 70% 80% at 85% 20%, color-mix(in srgb, var(--ring) 55%, transparent), transparent 60%)",
            }}
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <h2 className="text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] font-light tracking-[-0.02em] text-primary-foreground">
              {ctaBand.heading}
            </h2>
            <p className="max-w-xl text-base text-primary-foreground/75 sm:text-lg">
              {ctaBand.body}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={ctaBand.cta.href}
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "shrink-0",
                )}
              >
                {ctaBand.cta.label}
              </a>
              <a
                href={ctaBand.secondaryCta.href}
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
                )}
              >
                {ctaBand.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
