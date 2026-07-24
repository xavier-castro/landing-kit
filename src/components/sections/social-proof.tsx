import { socialProof } from "@/content/sections";

export function SocialProofSection() {
  return (
    <section className="border-b py-20">
      <div className="mx-auto max-w-5xl space-y-12 px-4">
        <div>
          <h2 className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {socialProof.heading}
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {socialProof.logos.map((logo) => (
              <li
                key={logo}
                className="text-lg font-semibold tracking-tight text-muted-foreground/80"
              >
                {logo}
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="mx-auto max-w-2xl text-center">
          <p className="text-xl font-medium leading-relaxed">
            “{socialProof.testimonial.quote}”
          </p>
          <footer className="mt-4 text-sm text-muted-foreground">
            {socialProof.testimonial.author} · {socialProof.testimonial.role}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
