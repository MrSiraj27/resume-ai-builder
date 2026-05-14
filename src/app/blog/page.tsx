import { MarketingPageShell } from "@/components/layout/marketing-page-shell";

export default function BlogPage() {
  return (
    <MarketingPageShell>
      <section className="max-w-4xl mx-auto px-8 py-28">
        <h1 className="text-4xl font-bold font-headline mb-4">Blog</h1>
        <p className="text-outline text-lg">
          Read writing tips, hiring insights, and resume strategy guides from our team.
        </p>
      </section>
    </MarketingPageShell>
  );
}
