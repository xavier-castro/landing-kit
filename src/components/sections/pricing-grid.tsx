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

export function PricingGrid() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-12 max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight">{pricing.heading}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{pricing.subhead}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "flex flex-col",
                tier.highlighted && "border-primary shadow-md",
              )}
            >
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <p className="pt-4 text-3xl font-bold tracking-tight">
                  {tier.price}
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature}>· {feature}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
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
