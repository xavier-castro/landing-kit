import { buttonVariants } from "@/components/ui/button";
import { ctaBand } from "@/content/sections";
import { cn } from "@/lib/utils";

export function CtaBandSection() {
  return (
    <section className="border-b bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-4 py-16 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {ctaBand.heading}
          </h2>
          <p className="max-w-xl text-primary-foreground/80">{ctaBand.body}</p>
        </div>
        <a
          href={ctaBand.cta.href}
          className={cn(
            buttonVariants({ size: "lg", variant: "secondary" }),
            "shrink-0",
          )}
        >
          {ctaBand.cta.label}
        </a>
      </div>
    </section>
  );
}
