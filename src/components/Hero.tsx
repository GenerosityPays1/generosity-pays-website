"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-cream pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* Faint grid of vertical hairlines — the first ledger cue */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, #0A0A0A 0, #0A0A0A 1px, transparent 1px, transparent 120px)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Top ledger line: eyebrow + statement no. */}
        <div className="flex items-center justify-between pb-10 border-b border-ink/10">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="eyebrow">
              A family-run merchant services company · Est. California
            </span>
          </div>
          <span className="eyebrow hidden md:inline tabular text-ink/40">
            Statement No. 01 / Payments with a purpose
          </span>
        </div>

        {/* Headline grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-16 md:pt-20">
          {/* Text column */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-ink font-normal leading-[0.98] tracking-tight text-[clamp(2.75rem,8.5vw,7rem)]">
              <span className="block rise rise-1">Your payments,</span>
              <span className="block rise rise-2">
                with a{" "}
                <span className="font-display-italic text-gold">purpose</span>
              </span>
              <span className="block rise rise-3">attached.</span>
            </h1>

            <p className="mt-10 max-w-xl text-lg md:text-xl text-ink/70 leading-relaxed rise rise-4">
              Transparent, interchange-plus processing from a family you can
              actually reach on the phone. Every month, a portion of our margin
              on your account goes to the cause you choose — at no cost added
              to your rate.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 rise rise-5">
              <Link
                href="/merchant-fee-analysis"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink text-cream pl-7 pr-5 py-4 text-[14px] font-medium hover:bg-gold hover:text-ink transition-colors duration-300"
              >
                Read my last statement
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cream/15 group-hover:bg-ink/15 transition-colors">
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
                </span>
              </Link>
              <Link
                href="#give-back"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 text-ink px-7 py-4 text-[14px] font-medium hover:border-ink hover:bg-ink hover:text-cream transition-colors duration-300"
              >
                See the give-back model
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
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </Link>
            </div>

            {/* Ledger footer row — processed networks */}
            <div className="mt-20 md:mt-24 pt-6 border-t border-ink/10 grid grid-cols-[auto_1fr] items-center gap-6 rise rise-5">
              <span className="eyebrow text-ink/50">We process</span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] tracking-[0.2em] text-ink/60 font-medium">
                <span>VISA</span>
                <span aria-hidden className="text-ink/20">·</span>
                <span>MASTERCARD</span>
                <span aria-hidden className="text-ink/20">·</span>
                <span>AMERICAN&nbsp;EXPRESS</span>
                <span aria-hidden className="text-ink/20">·</span>
                <span>DISCOVER</span>
              </div>
            </div>
          </div>

          {/* Portrait column */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream-dark">
              <Image
                src="/brand/team-father-son.jpg"
                alt="Father and son of the Generosity Pays family team under the branded Relay For Life tent"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
              {/* Warm wash to seat the photo into the palette */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,10,0) 55%, rgba(10,10,10,0.35) 100%)",
                }}
              />
            </div>

            {/* Caption plate — reads like a photo credit on a magazine spread */}
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-display-italic text-ink text-lg leading-snug">
                  &ldquo;Payments with a Purpose.&rdquo;
                </p>
                <p className="mt-1 text-sm text-ink/55">
                  Our tent at Relay For Life, California
                </p>
              </div>
              <p className="eyebrow tabular text-ink/40 whitespace-nowrap mt-1">
                2025 — ongoing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
