"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Give back", href: "/#give-back" },
  { label: "Story", href: "/story" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/82 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-paper text-[15px] font-semibold tracking-tight hover:text-amber-bright transition-colors"
        >
          Generosity<span className="text-amber">.</span>Pays
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mono-chip text-paper-dim hover:text-paper transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+16613883658"
            className="mono-chip text-paper-mute hover:text-paper transition-colors"
          >
            (661) 388-3658
          </a>
          <Link
            href="/merchant-fee-analysis"
            className="rounded-full bg-amber text-ink px-5 py-[9px] text-[13px] font-semibold hover:bg-amber-bright transition-colors"
          >
            Free analysis
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="md:hidden h-9 w-9 flex items-center justify-center rounded-full border border-line-strong text-paper"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {menuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-line bg-ink/95 backdrop-blur-md">
          <div className="px-6 py-6 flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="mono-chip text-paper text-[13px]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/merchant-fee-analysis"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-amber text-ink px-5 py-3 text-[13px] font-semibold"
            >
              Free statement analysis
            </Link>
            <a
              href="tel:+16613883658"
              className="mono-chip text-paper-mute"
            >
              (661) 388-3658
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
