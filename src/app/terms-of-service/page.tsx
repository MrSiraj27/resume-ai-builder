import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function TermsOfServicePage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Terms of Service</h1>
        <p className="text-outline text-lg">
          By using Resumora, you agree to our usage terms, account policies, and fair use rules.
        </p>
      </section>
    </MarketingPageShell>
  );
}
