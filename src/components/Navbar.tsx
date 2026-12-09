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
          className="inline-flex items-center gap-2.5 text-paper text-[15px] font-semibold tracking-tight hover:text-amber-bright transition-colors group"
          aria-label="Generosity Pays — home"
        >
          <svg
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden
            className="w-8 h-8 shrink-0 text-paper group-hover:text-amber-bright transition-colors"
          >
            {/* Rays */}
            <line x1="100" y1="38" x2="100" y2="6" stroke="#E8A95A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="88" y1="41" x2="80" y2="11" stroke="#E8A95A" strokeWidth="3" strokeLinecap="round" />
            <line x1="112" y1="41" x2="120" y2="11" stroke="#E8A95A" strokeWidth="3" strokeLinecap="round" />
            <line x1="76" y1="48" x2="62" y2="20" stroke="#E8A95A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="124" y1="48" x2="138" y2="20" stroke="#E8A95A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="66" y1="56" x2="48" y2="34" stroke="#E8A95A" strokeWidth="2" strokeLinecap="round" />
            <line x1="134" y1="56" x2="152" y2="34" stroke="#E8A95A" strokeWidth="2" strokeLinecap="round" />
            {/* Heart */}
            <path
              d="M100 122 C96 116 52 88 52 62 C52 40 68 30 86 40 C94 45 100 58 100 58 C100 58 106 45 114 40 C132 30 148 40 148 62 C148 88 104 116 100 122Z"
              fill="#E8A95A"
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Hand - upper stroke */}
            <path
              d="M36 130 C62 137 90 140 115 136 C140 132 162 118 180 106"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Hand - lower stroke */}
            <path
              d="M14 156 C45 150 72 164 105 164 C138 164 168 140 186 112"
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          <span>
            Generosity<span className="text-amber">.</span>Pays
          </span>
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
