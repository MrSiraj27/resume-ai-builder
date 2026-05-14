import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/homepage/hero-section";
import { FeaturesSection } from "@/components/homepage/features-section";
import { HowItWorks } from "@/components/homepage/how-it-works";
import { CTASection } from "@/components/homepage/cta-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}