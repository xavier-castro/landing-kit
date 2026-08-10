import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { features } from "@/content/sections";

export function FeaturesSection() {
  return (
    <section id="features" className="section-y">
      <div className="page-container">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-ring uppercase">
            Features
          </p>
          <h2 className="text-balance text-[clamp(1.625rem,3.2vw,2.375rem)] font-light tracking-[-0.015em]">
            Built for the way real teams work
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            Three seams that stay out of your way — routes, chrome, and an
            assistant that already knows the brief.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="ring-hairline rounded-2xl bg-card shadow-none ring-0"
            >
              <CardHeader className="gap-2">
                <CardTitle className="font-sans text-lg font-semibold tracking-tight">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-[0.9375rem] leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
