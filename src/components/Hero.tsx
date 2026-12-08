"use client";

import Image from "next/image";
import Link from "next/link";
import LivePOSWidget from "./LivePOSWidget";
import MarqueeTicker from "./MarqueeTicker";

const TICKER = [
  "CARD PROCESSING",
  "POS SYSTEMS",
  "ONLINE ORDERING",
  "WEBSITE DESIGN",
  "NO HIDDEN FEES",
  "INTERCHANGE PLUS",
  "FAMILY OWNED",
  "10% TO CAUSES",
  "WHITE-GLOVE SERVICE",
  "FREE STATEMENT REVIEW",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-ink text-paper min-h-[100svh] pt-20 pb-10"
    >
      {/* Full-bleed hero photograph */}
      <div className="absolute inset-0 noise">
        <Image
          src="/brand/pos-workshop.jpg"
          alt="A hand handing a credit card to a merchant, over a leather maker's workbench — a moment of a payment being accepted"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        {/* Gradient veils for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,9,6,0.72) 0%, rgba(10,9,6,0.45) 28%, rgba(10,9,6,0.3) 55%, rgba(10,9,6,0.85) 100%)",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-y-0 left-0 w-2/3"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,9,6,0.85) 0%, rgba(10,9,6,0.2) 70%, rgba(10,9,6,0) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* Top marquee */}
      <div className="absolute top-20 left-0 right-0 z-10 border-y border-line-strong bg-[color-mix(in_oklab,_var(--color-ink)_80%,_black)]/85 backdrop-blur-sm">
        <div className="py-[10px]">
          <MarqueeTicker items={TICKER} variant="amber" speed="normal" />
        </div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 pt-[88px] md:pt-[112px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT — the headline */}
          <div className="lg:col-span-7 pt-6 lg:pt-14">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="eyebrow text-amber">Generosity Pays</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
              <span className="mono-chip text-paper-mute">Est. California</span>
            </div>

            {/* Headline */}
            <h1 className="display text-[clamp(3rem,7.4vw,7rem)] text-paper">
              Processing that
              <br />
              <span className="display-serif amber-accent"> gives back.</span>
            </h1>

            {/* Subhead */}
            <p className="mt-7 max-w-xl text-[17px] md:text-[19px] leading-relaxed text-paper-dim">
              A family-run merchant services company. We cut your processing fees,
              install the right hardware, answer the phone when you call — and
              donate 10% of what we make on your account to a cause your customers
              can see on the receipt.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/merchant-fee-analysis"
                className="inline-flex items-center gap-3 rounded-full bg-amber text-ink px-7 py-4 text-[14px] font-semibold hover:bg-amber-bright transition-colors duration-200"
              >
                Send my last statement
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-3 rounded-full border border-paper/20 text-paper px-6 py-4 text-[14px] font-medium hover:bg-paper/5 hover:border-paper/40 transition-colors duration-200"
              >
                How it works
              </Link>
              <div className="flex items-center gap-2 pl-2">
                <span className="live-dot h-[7px] w-[7px] rounded-full bg-live inline-block" aria-hidden />
                <span className="mono-chip text-paper-mute">LIVE DATA ON THE RIGHT</span>
              </div>
            </div>

            {/* Trust strip */}
            <div className="mt-12 flex items-center gap-6 text-paper-faint">
              <span className="mono-chip text-paper-mute">ACCEPTS</span>
              <div className="flex items-center gap-5 text-[11px] font-mono tracking-[0.18em] text-paper-dim">
                <span>VISA</span>
                <span aria-hidden className="h-3 w-px bg-paper/15" />
                <span>MASTERCARD</span>
                <span aria-hidden className="h-3 w-px bg-paper/15" />
                <span>AMEX</span>
                <span aria-hidden className="h-3 w-px bg-paper/15" />
                <span>DISCOVER</span>
                <span aria-hidden className="h-3 w-px bg-paper/15" />
                <span>APPLE PAY</span>
                <span aria-hidden className="h-3 w-px bg-paper/15" />
                <span>GOOGLE PAY</span>
              </div>
            </div>
          </div>

          {/* RIGHT — the live widget */}
          <div className="lg:col-span-5 lg:pt-14">
            <div className="lg:ml-auto lg:max-w-[420px]">
              <LivePOSWidget />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: scroll hint */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 mt-20">
        <div className="flex items-center gap-4">
          <span className="rule flex-1" />
          <span className="mono-chip text-paper-mute">SCROLL · WHAT WE DO</span>
          <span className="rule flex-1" />
        </div>
      </div>
    </section>
  );
}
