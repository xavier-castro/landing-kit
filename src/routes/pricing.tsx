import { createFileRoute } from "@tanstack/react-router";
import { PricingGrid } from "@/components/sections/pricing-grid";
import { pricing, site } from "@/content/sections";
import { seo } from "@/utils/seo";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      ...seo({
        title: `Pricing | ${site.name}`,
        description: pricing.subhead,
      }),
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return <PricingGrid />;
}
