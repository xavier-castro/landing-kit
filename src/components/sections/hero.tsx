import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/sections";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="page-container flex flex-col items-center pt-[clamp(3.5rem,9vw,6.75rem)] text-center">
        <div className="mx-auto flex max-w-[54rem] flex-col items-center gap-6">
          <Badge
            variant="outline"
            className="h-auto rounded-md border-[color-mix(in_srgb,var(--ring)_35%,var(--border))] bg-accent px-3 py-1.5 text-xs font-medium tracking-wide text-accent-foreground"
          >
            {hero.eyebrow}
          </Badge>

          <h1 className="max-w-[18ch] text-balance text-[clamp(2.25rem,5.6vw,4rem)] leading-[1.06] font-light tracking-[-0.025em]">
            {hero.headline}
          </h1>

          <p className="max-w-[42rem] text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {hero.subhead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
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

          <p className="text-sm text-muted-foreground/80">{hero.footnote}</p>
        </div>

        <div className="mt-[clamp(2.5rem,6vw,4.25rem)] w-full max-w-[61rem]">
          <div className="panel-shadow overflow-hidden rounded-2xl border border-border/80 bg-card">
            <div className="flex items-center gap-2 border-b border-border/80 bg-muted/60 px-4 py-3">
              <span className="size-2.5 rounded-full bg-destructive/55" />
              <span className="size-2.5 rounded-full bg-warning/55" />
              <span className="size-2.5 rounded-full bg-success/55" />
              <span className="ml-3 flex h-5.5 max-w-sm flex-1 items-center truncate rounded-full bg-muted px-3 text-[11px] text-muted-foreground/70">
                landing-kit.app
              </span>
            </div>

            <div className="grid min-h-[18rem] md:grid-cols-[12.5rem_minmax(0,1fr)]">
              <aside className="hidden flex-col gap-1 border-r border-border/80 p-3 md:flex">
                {[72, 56, 60, 48].map((width, index) => (
                  <div
                    key={width}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2.5 py-2",
                      index === 0 && "bg-accent",
                    )}
                  >
                    <span
                      className={cn(
                        "size-3.5 rounded-[4px]",
                        index === 0 ? "bg-ring" : "bg-border",
                      )}
                    />
                    <span
                      className="h-2 rounded-full bg-border"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                ))}
              </aside>

              <div className="flex min-w-0 flex-col gap-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="h-3.5 w-44 rounded-full bg-border" />
                  <span className="h-7 w-24 rounded-full bg-primary" />
                </div>
                <div className="grid flex-1 gap-4 sm:grid-cols-[1.4fr_1fr]">
                  <div className="flex min-h-40 items-end gap-2 rounded-xl border border-border/80 p-4">
                    {[42, 68, 54, 82, 64, 96, 72, 58].map((height, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${height}%`,
                          background: `var(--brand-primary-palette-${4 + (i % 4)})`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-col gap-3">
                    {[40, 46].map((labelWidth) => (
                      <div
                        key={labelWidth}
                        className="flex flex-col gap-2 rounded-xl border border-border/80 p-3.5"
                      >
                        <span
                          className="h-2 rounded-full bg-border"
                          style={{ width: `${labelWidth}%` }}
                        />
                        <span className="h-3.5 w-[70%] rounded-full bg-border" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
