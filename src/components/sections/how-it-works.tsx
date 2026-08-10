import { howItWorks } from "@/content/sections";

export function HowItWorksSection() {
  return (
    <section id="how" className="section-y bg-surface/70">
      <div className="page-container">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-ring uppercase">
            How it works
          </p>
          <h2 className="text-balance text-[clamp(1.625rem,3.2vw,2.375rem)] font-light tracking-[-0.015em]">
            {howItWorks.heading}
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            {howItWorks.subhead}
          </p>
        </div>

        <ol className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card p-8 ring-hairline"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-sans text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
