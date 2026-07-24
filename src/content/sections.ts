/**
 * Single source of truth for marketing copy.
 * Section components render these fields; the assistant builds its
 * system context from the same modules via `buildSiteContext()`.
 */

export type Cta = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: Cta;
  highlighted?: boolean;
};

export const site = {
  name: "Landing Kit",
  tagline: "Ship client marketing sites without the SaaS baggage.",
  description:
    "A general-purpose TanStack Start + Cloudflare landing template with shadcn chrome, Canvas marketing sections, and a first-class AI assistant grounded in your page content.",
} as const;

export const nav = {
  links: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
  ],
  primaryCta: {
    label: "Get started",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
} as const;

export const hero = {
  eyebrow: "Marketing starter",
  headline: "Launch a client landing page in an afternoon",
  subhead:
    "Composable sections, SSR by default, Cloudflare deploy, and an AI assistant that already knows your copy.",
  primaryCta: {
    label: "Talk to us",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
  secondaryCta: {
    label: "See pricing",
    href: "/pricing",
  } satisfies Cta,
} as const;

export const features: readonly Feature[] = [
  {
    title: "Route-first",
    description:
      "Add a file under src/routes and you have a new page. Home and /pricing show the pattern.",
  },
  {
    title: "Two UI seams",
    description:
      "shadcn owns chrome (nav, footer, assistant). Canvas UI owns the big marketing moments.",
  },
  {
    title: "AI that reads the page",
    description:
      "The floating assistant is grounded in the same section modules you render — no parallel brief to maintain.",
  },
];

export const socialProof = {
  heading: "Trusted by teams who ship fast",
  logos: ["Northwind", "Acme Co", "Globex", "Initech", "Umbrella"],
  testimonial: {
    quote:
      "We cloned the kit, swapped the section copy, and had a client preview on Cloudflare the same day.",
    author: "Alex Rivera",
    role: "Founder, Studio North",
  } satisfies Testimonial,
} as const;

export const ctaBand = {
  heading: "Ready when your client is",
  body: "Fork the sections, point the assistant at your product story, deploy with wrangler.",
  cta: {
    label: "Email us",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
} as const;

export const footer = {
  blurb: "General-purpose marketing shell. Not a SaaS kit. Not a docs engine.",
  links: [
    { label: "Home", href: "/" },
    { label: "Pricing", href: "/pricing" },
    { label: "Email", href: "mailto:hello@example.com" },
  ],
} as const;

export const pricing = {
  heading: "Simple pricing",
  subhead: "Static tiers for the demo — wire Stripe (or anything else) per client when you need it.",
  tiers: [
    {
      name: "Starter",
      price: "$0",
      description: "For trying the kit on a side project.",
      features: ["All sections", "SSR routes", "Assistant stub"],
      cta: { label: "Start free", href: "mailto:hello@example.com?subject=Starter" },
    },
    {
      name: "Studio",
      price: "$49",
      description: "For client work with a real brand pass.",
      features: [
        "Everything in Starter",
        "Brand token pass",
        "Priority email",
      ],
      cta: { label: "Book Studio", href: "mailto:hello@example.com?subject=Studio" },
      highlighted: true,
    },
    {
      name: "Partner",
      price: "Custom",
      description: "For agencies rolling this out across accounts.",
      features: ["Multi-site", "Shared design system", "Slack channel"],
      cta: { label: "Talk partner", href: "mailto:hello@example.com?subject=Partner" },
    },
  ] satisfies readonly PricingTier[],
} as const;

/** Plain-text brief the assistant receives as system context. */
export function buildSiteContext(): string {
  const featureLines = features
    .map((f) => `- ${f.title}: ${f.description}`)
    .join("\n");
  const tierLines = pricing.tiers
    .map(
      (t) =>
        `- ${t.name} (${t.price}): ${t.description} Features: ${t.features.join("; ")}`,
    )
    .join("\n");

  return [
    `You are the on-site assistant for ${site.name}.`,
    `Tagline: ${site.tagline}`,
    `About: ${site.description}`,
    "",
    "Hero:",
    `${hero.headline} — ${hero.subhead}`,
    "",
    "Features:",
    featureLines,
    "",
    "Social proof:",
    `"${socialProof.testimonial.quote}" — ${socialProof.testimonial.author}, ${socialProof.testimonial.role}`,
    `Logos: ${socialProof.logos.join(", ")}`,
    "",
    "Pricing tiers:",
    tierLines,
    "",
    `Primary CTA: ${hero.primaryCta.label} → ${hero.primaryCta.href}`,
    "",
    "Rules:",
    "- Answer only from this brief. If something is missing, say you don't know and suggest emailing hello@example.com.",
    "- Be concise and friendly. Prefer short paragraphs.",
    "- When relevant, point visitors to /pricing or the mailto CTAs above.",
    "- Do not invent integrations, auth, billing, or CMS features.",
  ].join("\n");
}
