import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function AtsScannerPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">ATS Scanner</h1>
        <p className="text-outline text-lg">
          Analyze your resume for ATS compatibility and improve match quality before applying.
        </p>
      </section>
    </MarketingPageShell>
  );
}
