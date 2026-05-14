"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LoginModal } from "@/components/auth/LoginModal";
import { useAuth } from "@/components/auth/AuthProvider";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "Process" },
  { href: "/#cta", label: "Get Started" },
  { href: "/builder", label: "Builder" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      // ignore
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-1/2 -translate-x-1/2 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline-variant/20 h-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-full flex items-center justify-between">
        <Link href="/" className="text-lg sm:text-xl font-bold tracking-tighter text-white font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          <span className="hidden sm:inline">Resumora</span>
          <span className="sm:hidden">Resumora</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-widest uppercase font-label transition-colors ${link.href === "/builder" && pathname === "/builder" ? "text-primary font-semibold border-b-2 border-primary-500 pb-1" : "text-outline hover:text-white hover:bg-white/5 px-3 py-1 rounded-lg"}`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-widest uppercase font-label transition-colors text-outline hover:text-white hover:bg-white/5 px-3 py-1 rounded-lg"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:flex items-center gap-2 text-sm text-outline">
                {user.displayName || user.email?.split("@")[0]}
              </span>
              <Link href="/builder">
                <Button className="bg-gradient-primary px-6 py-2 rounded-full text-sm font-semibold text-white active:scale-95 transition-transform">Builder</Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex gap-1 text-outline hover:text-white"
                onClick={handleSignOut}
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Button className="bg-gradient-primary px-6 py-2 rounded-full text-sm font-semibold text-white active:scale-95 transition-transform" onClick={() => setShowLoginModal(true)}>
              Get Started
            </Button>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <Button
            size="sm"
            className="bg-gradient-primary px-4 py-2 rounded-full text-xs font-semibold text-white"
            onClick={() => setShowLoginModal(true)}
          >
            Start
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="h-9 w-9 rounded-md border border-outline-variant/40 bg-surface-container-low flex items-center justify-center"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed top-16 inset-x-0 z-40 md:hidden bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/20 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm tracking-wide uppercase font-label text-outline hover:text-white px-2 py-2 rounded-md hover:bg-white/5"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <button
              type="button"
              className="w-full text-left text-sm tracking-wide uppercase font-label text-outline hover:text-white px-2 py-2 rounded-md hover:bg-white/5"
              onClick={() => {
                setIsOpen(false);
                handleSignOut();
              }}
            >
              Sign Out
            </button>
          )}
        </div>
      )}

      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
    </>
  );
}
