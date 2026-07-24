import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { features } from "@/content/sections";

export function FeaturesSection() {
  return (
    <section id="features" className="border-b py-20">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="mb-10 text-3xl font-bold tracking-tight">
          Built for client work
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
