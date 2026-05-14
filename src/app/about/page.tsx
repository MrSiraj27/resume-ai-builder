import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function AboutPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">About Us</h1>
        <p className="text-outline text-lg">
          Resumora helps professionals build standout resumes with modern design and AI guidance.
        </p>
      </section>
    </MarketingPageShell>
  );
}
