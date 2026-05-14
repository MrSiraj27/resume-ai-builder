import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function CookiePolicyPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Cookie Policy</h1>
        <p className="text-outline text-lg">
          Cookies are used to keep sessions secure, remember preferences, and improve product performance.
        </p>
      </section>
    </MarketingPageShell>
  );
}
