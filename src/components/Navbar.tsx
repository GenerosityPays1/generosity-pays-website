"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Give Back", href: "/#give-back" },
  { label: "Our Story", href: "/#story" },
  { label: "Fee Analysis", href: "/merchant-fee-analysis" },
  { label: "Relay For Life", href: "/relay-for-life" },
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
          scrolled
            ? "bg-cream/90 backdrop-blur-md border-b border-ink/8"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex h-20 items-center justify-between gap-6">
            {/* Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Generosity Pays — home"
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-ink/10 bg-cream">
                <Image
                  src="/brand/logo-mark.jpg"
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-display text-[22px] leading-none tracking-tight text-ink">
                Generosity Pays
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-[14px] text-ink/75 hover:text-ink transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/merchant-fee-analysis"
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink text-cream pl-5 pr-4 py-2.5 text-[13px] font-medium hover:bg-gold hover:text-ink transition-colors duration-300"
              >
                Read my statement
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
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
                className="lg:hidden h-11 w-11 flex items-center justify-center rounded-full border border-ink/15 bg-cream/80 backdrop-blur-sm text-ink hover:border-ink/30 transition-colors"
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
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-30 bg-cream"
          >
            <div className="h-full flex flex-col pt-24 px-6">
              <nav className="flex flex-col gap-1 border-t border-ink/10">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-ink/10"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-5 font-display text-2xl text-ink"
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
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto pb-10 space-y-6">
                <Link
                  href="/merchant-fee-analysis"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-ink text-cream px-6 py-4 text-sm font-medium"
                >
                  Read my statement
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </Link>
                <div className="flex items-center justify-between text-sm text-ink/60">
                  <a href="tel:+16613883658" className="hover:text-ink">
                    (661) 388-3658
                  </a>
                  <a href="mailto:hello@generositypays.net" className="hover:text-ink">
                    hello@generositypays.net
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
