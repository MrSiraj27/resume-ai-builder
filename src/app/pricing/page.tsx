import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function PricingPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Pricing</h1>
        <p className="text-outline text-lg">
          Choose a plan that fits your career stage, from free starter tools to premium features.
        </p>
      </section>
    </MarketingPageShell>
  );
}
