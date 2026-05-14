import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function PrivacyPolicyPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Privacy Policy</h1>
        <p className="text-outline text-lg">
          We collect only necessary account and resume data to provide core features securely.
        </p>
      </section>
    </MarketingPageShell>
  );
}
