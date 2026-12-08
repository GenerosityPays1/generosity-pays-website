"use client";

import Link from "next/link";

const COL_SERVICES = [
  { label: "Card processing", href: "/#services" },
  { label: "POS systems", href: "/#services" },
  { label: "Online ordering", href: "/#services" },
  { label: "Statement review", href: "/merchant-fee-analysis" },
  { label: "Website design", href: "/#services" },
];

const COL_COMPANY = [
  { label: "Our story", href: "/story" },
  { label: "Impact", href: "/impact" },
  { label: "Relay For Life", href: "/relay-for-life" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink text-paper border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link href="/" className="text-[20px] font-semibold tracking-tight text-paper">
              Generosity<span className="text-amber">.</span>Pays
            </Link>
            <p className="mt-4 text-[15.5px] text-paper-dim leading-relaxed max-w-sm">
              Family-owned merchant services. Honest processing, white-glove service,
              and 10% of our margin routed to the cause you pick.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-[14px] text-paper-dim">
              <a href="tel:+16613883658" className="hover:text-paper transition-colors">
                (661) 388-3658
              </a>
              <a href="mailto:hello@generositypays.com" className="hover:text-paper transition-colors">
                hello@generositypays.com
              </a>
              <span className="mono-chip text-paper-faint pt-2">
                BAKERSFIELD · CALIFORNIA
              </span>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-3">
            <div className="mono-chip text-paper-faint mb-4">Services</div>
            <ul className="space-y-3">
              {COL_SERVICES.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14.5px] text-paper-dim hover:text-paper transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <div className="mono-chip text-paper-faint mb-4">Company</div>
            <ul className="space-y-3">
              {COL_COMPANY.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14.5px] text-paper-dim hover:text-paper transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA stub */}
          <div className="lg:col-span-2">
            <div className="mono-chip text-paper-faint mb-4">Get started</div>
            <Link
              href="/merchant-fee-analysis"
              className="inline-flex items-center gap-2 rounded-full bg-amber text-ink px-5 py-3 text-[13px] font-semibold hover:bg-amber-bright transition-colors"
            >
              Free analysis
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 pt-8 border-t border-line text-[12.5px] text-paper-faint">
          <span>© {year} Generosity Pays · A family-owned California business.</span>
          <span className="mono-chip">
            POWERED BY REAL PEOPLE · ANSWERED ON THE FIRST RING
          </span>
        </div>
      </div>
    </footer>
  );
}
