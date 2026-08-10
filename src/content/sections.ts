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
  period?: string;
  description: string;
  features: string[];
  cta: Cta;
  highlighted?: boolean;
  badge?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Step = {
  title: string;
  description: string;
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
    { label: "How it works", href: "/#how" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  primaryCta: {
    label: "Get started",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
  secondaryCta: {
    label: "Sign in",
    href: "mailto:hello@example.com?subject=Sign%20in",
  } satisfies Cta,
} as const;

export const hero = {
  eyebrow: "Confident · Precise · Human",
  headline: "Launch a client landing page in an afternoon",
  subhead:
    "Composable sections, SSR by default, Cloudflare deploy, and an AI assistant that already knows your copy.",
  primaryCta: {
    label: "Talk to us",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
  secondaryCta: {
    label: "See how it works",
    href: "/#how",
  } satisfies Cta,
  footnote: "Free plan · No credit card · Afternoon setup",
} as const;

export const socialProof = {
  rating: "Rated 4.9/5 by teams who ship",
  heading: "Trusted by teams at",
  logos: ["Northwind", "Acme Co", "Globex", "Initech", "Umbrella"],
  testimonial: {
    quote:
      "We cloned the kit, swapped the section copy, and had a client preview on Cloudflare the same day.",
    author: "Alex Rivera",
    role: "Founder, Studio North",
  } satisfies Testimonial,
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

export const howItWorks = {
  heading: "Up and running in three steps",
  subhead: "No migration plan. No install weekend. Connect, customize, launch.",
  steps: [
    {
      title: "Connect",
      description:
        "Clone the kit, drop in your brand tokens, and point the env at your AI provider.",
    },
    {
      title: "Make it yours",
      description:
        "Edit src/content/sections.ts once — the page and the assistant both pick it up.",
    },
    {
      title: "Launch",
      description:
        "pnpm deploy ships to Cloudflare Workers. Preview URLs for every client branch.",
    },
  ] satisfies readonly Step[],
} as const;

export const faq = {
  heading: "Your questions, answered",
  subhead: "Straight answers. No vague superlatives.",
  items: [
    {
      question: "What is Landing Kit?",
      answer:
        "A general-purpose TanStack Start + Cloudflare marketing template with shadcn chrome, Canvas marketing sections, and an AI assistant grounded in your page content.",
    },
    {
      question: "How long does it take to get started?",
      answer:
        "Most teams ship a client preview the same afternoon. There is nothing heavy to install — clone, swap copy, deploy.",
    },
    {
      question: "Can I try it before committing?",
      answer:
        "Yes. Start on the free tier, fork the sections, and upgrade only when a client needs a full brand pass.",
    },
    {
      question: "How does pricing work?",
      answer:
        "Plans scale with how you use the kit. Start free, move to Studio for client brand work, and talk to us about Partner for multi-site rollouts.",
    },
    {
      question: "What about the AI assistant?",
      answer:
        "It reads the same content modules that power the page. Point OPENAI_API_KEY at any OpenAI-compatible provider and it answers from your brief only.",
    },
  ] satisfies readonly FaqItem[],
} as const;

export const ctaBand = {
  heading: "Ready when your client is",
  body: "Fork the sections, point the assistant at your product story, deploy with wrangler.",
  cta: {
    label: "Email us",
    href: "mailto:hello@example.com?subject=Landing%20Kit",
  } satisfies Cta,
  secondaryCta: {
    label: "View pricing",
    href: "/pricing",
  } satisfies Cta,
} as const;

export const footer = {
  blurb: "General-purpose marketing shell. Not a SaaS kit. Not a docs engine.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "Email", href: "mailto:hello@example.com" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "How it works", href: "/#how" },
        { label: "Get started", href: "mailto:hello@example.com?subject=Landing%20Kit" },
      ],
    },
  ],
  links: [
    { label: "Home", href: "/" },
    { label: "Pricing", href: "/pricing" },
    { label: "Email", href: "mailto:hello@example.com" },
  ],
} as const;

export const pricing = {
  heading: "Plans that scale with you",
  subhead: "Start free. Upgrade only when it earns it.",
  tiers: [
    {
      name: "Starter",
      price: "$0",
      period: "/ mo",
      description: "For trying the kit on a side project.",
      features: ["All sections", "SSR routes", "Assistant stub", "Community support"],
      cta: {
        label: "Start for free",
        href: "mailto:hello@example.com?subject=Starter",
      },
    },
    {
      name: "Studio",
      price: "$49",
      period: "/ mo",
      description: "For client work with a real brand pass.",
      features: [
        "Everything in Starter",
        "Brand token pass",
        "Priority email",
        "Design system handoff",
      ],
      cta: {
        label: "Book Studio",
        href: "mailto:hello@example.com?subject=Studio",
      },
      highlighted: true,
      badge: "Most popular",
    },
    {
      name: "Partner",
      price: "Custom",
      description: "For agencies rolling this out across accounts.",
      features: ["Multi-site", "Shared design system", "Slack channel", "Onboarding workshop"],
      cta: {
        label: "Talk partner",
        href: "mailto:hello@example.com?subject=Partner",
      },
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
  const faqLines = faq.items
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join("\n\n");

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
    "How it works:",
    ...howItWorks.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.description}`),
    "",
    "Social proof:",
    `"${socialProof.testimonial.quote}" — ${socialProof.testimonial.author}, ${socialProof.testimonial.role}`,
    `Logos: ${socialProof.logos.join(", ")}`,
    "",
    "Pricing tiers:",
    tierLines,
    "",
    "FAQ:",
    faqLines,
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
