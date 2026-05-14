import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function ContactPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Contact</h1>
        <p className="text-outline text-lg">
          Need help? Reach us at support@digitalatelier.app and we will get back to you.
        </p>
      </section>
    </MarketingPageShell>
  );
}
