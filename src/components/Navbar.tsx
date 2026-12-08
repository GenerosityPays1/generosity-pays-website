"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Give Back", href: "/#give-back" },
  { label: "Story", href: "/story" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? "bg-cream/88 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="flex h-20 items-center justify-between gap-6">
            {/* Wordmark — small ink text only, no logo image */}
            <Link
              href="/"
              className="int-link text-[15px] font-semibold tracking-tight text-ink"
              data-cursor="Home"
              aria-label="Generosity Pays — home"
            >
              Generosity<span className="text-gold">.</span>Pays
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="int-link text-[13px] tracking-wide text-ink/70 hover:text-ink underline-slide"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/merchant-fee-analysis"
                data-cursor="Read →"
                className="int-link hidden md:inline-flex items-center gap-2 rounded-full bg-ink text-cream pl-5 pr-4 py-2.5 text-[13px] font-medium hover:bg-sage transition-colors duration-300"
              >
                Read my statement
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="int-link lg:hidden h-11 w-11 flex items-center justify-center rounded-full border border-ink/15 bg-cream/80 backdrop-blur-sm text-ink"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden
                >
                  {open ? (
                    <>
                      <path d="M6 6l12 12" />
                      <path d="M18 6L6 18" />
                    </>
                  ) : (
                    <>
                      <path d="M4 7h16" />
                      <path d="M4 17h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-30 bg-cream">
          <div className="h-full flex flex-col pt-24 px-6">
            <nav className="flex flex-col gap-0 border-t border-ink/10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-6 text-2xl font-semibold tracking-tight text-ink border-b border-ink/10"
                >
                  {link.label}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-ink/40"
                    aria-hidden
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </Link>
              ))}
              <Link
                href="/merchant-fee-analysis"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-6 text-2xl font-semibold tracking-tight text-gold-dark border-b border-ink/10"
              >
                Read my statement
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>
            </nav>

            <div className="mt-auto pb-10 flex items-center justify-between text-sm text-ink/60">
              <a href="tel:+16613883658" className="int-link hover:text-ink">
                (661) 388-3658
              </a>
              <a href="mailto:hello@generositypays.net" className="int-link hover:text-ink">
                hello@generositypays.net
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
