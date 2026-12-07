"use client";

import Image from "next/image";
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
      { label: "Our story", href: "/#story" },
      { label: "Give-Back Program", href: "/#give-back" },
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
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-24 pb-10">
        {/* Top editorial block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 pb-16 border-b border-ink/10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-8"
              aria-label="Generosity Pays — home"
            >
              <div className="relative h-11 w-11 overflow-hidden rounded-full border border-ink/10 bg-cream">
                <Image
                  src="/brand/logo-mark.jpg"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <span className="font-display text-2xl text-ink tracking-tight">
                Generosity Pays
              </span>
            </Link>

            <p className="font-display-italic text-ink/80 text-xl md:text-2xl leading-snug max-w-sm">
              Your payments, with a{" "}
              <span className="text-gold">purpose</span> attached.
            </p>

            <div className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
              <span className="eyebrow text-ink/45 pt-1">Call</span>
              <a
                href="tel:+16613883658"
                className="text-ink hover:text-gold-dark transition-colors tabular"
              >
                (661) 388-3658
              </a>
              <span className="eyebrow text-ink/45 pt-1">Email</span>
              <a
                href="mailto:hello@generositypays.net"
                className="text-ink hover:text-gold-dark transition-colors break-all"
              >
                hello@generositypays.net
              </a>
              <span className="eyebrow text-ink/45 pt-1">Based</span>
              <span className="text-ink/75">California · Serving merchants nationwide</span>
            </div>
          </div>

          {/* Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-ink/45 mb-5">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] text-ink/80 hover:text-gold-dark transition-colors"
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

        {/* Bottom bar */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-sm text-ink/55">
            <p>© {year} Generosity Pays. All rights reserved.</p>
            <p className="font-display-italic">A family-owned merchant services company.</p>
          </div>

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
