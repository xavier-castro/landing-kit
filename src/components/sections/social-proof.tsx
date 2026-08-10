import { Separator } from "@/components/ui/separator";
import { socialProof } from "@/content/sections";

export function SocialProofSection() {
  return (
    <section className="page-container pt-[clamp(2.5rem,6vw,4rem)] pb-2">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="tracking-[0.12em] text-warning" aria-hidden>
            ★★★★★
          </span>
          <span className="text-sm text-muted-foreground">
            {socialProof.rating}
          </span>
        </div>

        <div className="flex w-full flex-col items-center gap-5">
          <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground/70 uppercase">
            {socialProof.heading}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {socialProof.logos.map((logo) => (
              <li
                key={logo}
                className="font-display text-lg font-semibold tracking-wide text-muted-foreground/55"
              >
                {logo}
              </li>
            ))}
          </ul>
        </div>

        <Separator className="max-w-xs opacity-60" />

        <blockquote className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xl leading-relaxed font-light tracking-tight text-balance sm:text-2xl">
            “{socialProof.testimonial.quote}”
          </p>
          <footer className="mt-4 text-sm text-muted-foreground">
            {socialProof.testimonial.author}
            <span className="mx-1.5 text-border">·</span>
            {socialProof.testimonial.role}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
