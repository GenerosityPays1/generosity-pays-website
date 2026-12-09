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
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-paper text-[20px] font-semibold tracking-tight hover:text-amber-bright transition-colors group"
              aria-label="Generosity Pays — home"
            >
              <svg
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden
                className="w-10 h-10 shrink-0 text-paper group-hover:text-amber-bright transition-colors"
              >
                <line x1="100" y1="38" x2="100" y2="6" stroke="#E8A95A" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="88" y1="41" x2="80" y2="11" stroke="#E8A95A" strokeWidth="3" strokeLinecap="round" />
                <line x1="112" y1="41" x2="120" y2="11" stroke="#E8A95A" strokeWidth="3" strokeLinecap="round" />
                <line x1="76" y1="48" x2="62" y2="20" stroke="#E8A95A" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="124" y1="48" x2="138" y2="20" stroke="#E8A95A" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="66" y1="56" x2="48" y2="34" stroke="#E8A95A" strokeWidth="2" strokeLinecap="round" />
                <line x1="134" y1="56" x2="152" y2="34" stroke="#E8A95A" strokeWidth="2" strokeLinecap="round" />
                <path
                  d="M100 122 C96 116 52 88 52 62 C52 40 68 30 86 40 C94 45 100 58 100 58 C100 58 106 45 114 40 C132 30 148 40 148 62 C148 88 104 116 100 122Z"
                  fill="#E8A95A"
                  stroke="currentColor"
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M36 130 C62 137 90 140 115 136 C140 132 162 118 180 106"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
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
