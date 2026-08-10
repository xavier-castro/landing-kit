import { createFileRoute } from "@tanstack/react-router";
import { CtaBandSection } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq";
import { FeaturesSection } from "@/components/sections/features";
import { HeroSection } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { PricingGrid } from "@/components/sections/pricing-grid";
import { SocialProofSection } from "@/components/sections/social-proof";
import { site } from "@/content/sections";
import { seo } from "@/utils/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...seo({
        title: `${site.name} | ${site.tagline}`,
        description: site.description,
      }),
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <SocialProofSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingGrid embedded />
      <FaqSection />
      <CtaBandSection />
    </>
  );
}
