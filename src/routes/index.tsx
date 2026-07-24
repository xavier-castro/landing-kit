import { createFileRoute } from "@tanstack/react-router";
import { CtaBandSection } from "@/components/sections/cta-band";
import { FeaturesSection } from "@/components/sections/features";
import { HeroSection } from "@/components/sections/hero";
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
      <FeaturesSection />
      <SocialProofSection />
      <CtaBandSection />
    </>
  );
}
