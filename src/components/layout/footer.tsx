import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-20 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="text-xl font-bold tracking-tighter text-white font-headline flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              Resumora
            </div>
            <p className="text-sm text-outline leading-relaxed">
              The world's most sophisticated AI-powered resume builder for modern professionals.
            </p>
          </div>
          <div>
            <h5 className="text-sm font-bold font-headline uppercase tracking-widest text-white mb-6">Product</h5>
            <ul className="flex flex-col gap-4 text-sm text-outline">
              <li><Link className="hover:text-primary transition-colors" href="/builder">AI Builder</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/templates">Templates</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/ats-scanner">ATS Scanner</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold font-headline uppercase tracking-widest text-white mb-6">Company</h5>
            <ul className="flex flex-col gap-4 text-sm text-outline">
              <li><Link className="hover:text-primary transition-colors" href="/about">About Us</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/careers">Careers</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/blog">Blog</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold font-headline uppercase tracking-widest text-white mb-6">Legal</h5>
            <ul className="flex flex-col gap-4 text-sm text-outline">
              <li><Link className="hover:text-primary transition-colors" href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/terms-of-service">Terms of Service</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-outline/50">© 2024 Resumora. Crafted for the ambitious.</p>
          <div className="flex items-center gap-6">
            <Link className="text-outline/50 hover:text-white transition-colors" href="/about">
              <span className="material-symbols-outlined">public</span>
            </Link>
            <a className="text-outline/50 hover:text-white transition-colors" href="mailto:support@resumora.app">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}