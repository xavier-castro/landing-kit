import { CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pricing } from "@/content/sections";
import { cn } from "@/lib/utils";

export function PricingGrid({
  embedded = false,
}: {
  /** When true, omit the page-level heading (e.g. home teaser). */
  embedded?: boolean;
} = {}) {
  return (
    <section
      id="pricing"
      className={cn(embedded ? "section-y" : "py-20", !embedded && "min-h-[70vh]")}
    >
      <div className="page-container">
        <div
          className={cn(
            "mb-12 flex max-w-2xl flex-col gap-3",
            embedded ? "mx-auto items-center text-center" : "items-start",
          )}
        >
          {embedded ? (
            <p className="text-xs font-semibold tracking-[0.14em] text-ring uppercase">
              Pricing
            </p>
          ) : null}
          <h1
            className={cn(
              "font-light tracking-[-0.015em]",
              embedded
                ? "text-[clamp(1.625rem,3.2vw,2.375rem)]"
                : "text-4xl sm:text-5xl",
            )}
          >
            {pricing.heading}
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            {pricing.subhead}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "rounded-2xl bg-card shadow-none ring-1 ring-border/80",
                tier.highlighted &&
                  "z-[1] ring-2 ring-ring shadow-[0_12px_32px_color-mix(in_srgb,var(--foreground)_12%,transparent)]",
              )}
            >
              <CardHeader className="gap-3">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="font-sans text-lg font-semibold">
                    {tier.name}
                  </CardTitle>
                  {tier.badge ? (
                    <Badge className="rounded-full bg-accent text-accent-foreground">
                      {tier.badge}
                    </Badge>
                  ) : null}
                </div>
                <CardDescription>{tier.description}</CardDescription>
                <p className="flex items-baseline gap-1 pt-1">
                  <span className="font-display text-4xl font-light tracking-tight">
                    {tier.price}
                  </span>
                  {tier.period ? (
                    <span className="text-sm text-muted-foreground">
                      {tier.period}
                    </span>
                  ) : null}
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon
                        className="mt-0.5 size-4 shrink-0 text-success"
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="border-t-0 bg-transparent">
                <a
                  href={tier.cta.href}
                  className={cn(
                    buttonVariants({
                      variant: tier.highlighted ? "default" : "outline",
                    }),
                    "w-full",
                  )}
                >
                  {tier.cta.label}
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
