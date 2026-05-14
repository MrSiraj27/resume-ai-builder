import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function TemplatesPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Templates</h1>
        <p className="text-outline text-lg">
          Browse professional resume templates curated for recruiters and ATS systems.
        </p>
      </section>
    </MarketingPageShell>
  );
}
