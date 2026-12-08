"use client";

import Link from "next/link";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Card processing", href: "/#services" },
      { label: "POS systems", href: "/#services" },
      { label: "Online & mobile", href: "/#services" },
      { label: "Website design", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Story", href: "/story" },
      { label: "Give Back", href: "/#give-back" },
      { label: "Relay For Life", href: "/relay-for-life" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Common questions", href: "/#faq" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Free fee analysis", href: "/merchant-fee-analysis" },
      { label: "Admin", href: "/admin/login" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cream text-ink border-t border-ink/10">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-ink/10">
          <div className="lg:col-span-5">
            <Link
              href="/"
              data-cursor="Home"
              className="int-link text-[15px] font-semibold tracking-tight text-ink"
            >
              Generosity<span className="text-gold">.</span>Pays
            </Link>

            <p className="mt-6 text-ink/70 text-[17px] leading-snug max-w-sm">
              A family-run merchant services company in California. Processing that
              answers the phone — and gives back by default.
            </p>

            <div className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[14px]">
              <span className="text-ink/40 pt-1 text-[12px] tracking-wide">Call</span>
              <a href="tel:+16613883658" className="int-link text-ink hover:text-gold-dark tabular-nums">
                (661) 388-3658
              </a>
              <span className="text-ink/40 pt-1 text-[12px] tracking-wide">Email</span>
              <a href="mailto:hello@generositypays.net" className="int-link text-ink hover:text-gold-dark break-all">
                hello@generositypays.net
              </a>
              <span className="text-ink/40 pt-1 text-[12px] tracking-wide">Based</span>
              <span className="text-ink/75">
                California · Serving merchants nationwide
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[12px] text-ink/40 tracking-wide mb-5">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="int-link text-[15px] text-ink/80 hover:text-gold-dark transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-ink/55">
          <p>
            © {year} Generosity Pays. All rights reserved. · A family-owned
            merchant services company.
          </p>
          <div className="flex items-center gap-5 text-[11px] tracking-[0.22em] text-ink/40 font-medium">
            <span>VISA</span>
            <span aria-hidden className="h-3 w-px bg-ink/15" />
            <span>MASTERCARD</span>
            <span aria-hidden className="h-3 w-px bg-ink/15" />
            <span>AMEX</span>
            <span aria-hidden className="h-3 w-px bg-ink/15" />
            <span>DISCOVER</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
