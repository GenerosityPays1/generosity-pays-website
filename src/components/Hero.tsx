"use client";

import Link from "next/link";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-cream min-h-[92vh] md:min-h-[96vh] flex items-end overflow-hidden pt-32 pb-16 md:pb-24"
    >
      <div className="relative mx-auto max-w-[1360px] w-full px-6 lg:px-10">
        {/* Small label top-left — just three words, no eyebrow tracking */}
        <div className="absolute top-32 md:top-36 left-6 lg:left-10 text-[12px] text-ink/50 tracking-wide">
          <Reveal delay={0.1} as="span" className="inline-block">
            A family-run merchant services company. California.
          </Reveal>
        </div>

        {/* Display headline */}
        <div className="max-w-5xl">
          <h1 className="display text-ink text-[clamp(3rem,10.5vw,9.5rem)]">
            <Reveal as="span" className="block overflow-hidden">
              <span className="block">Processing that</span>
            </Reveal>
            <Reveal as="span" delay={0.1} className="block overflow-hidden">
              <span className="block">answers the phone.</span>
            </Reveal>
          </h1>

          <Reveal delay={0.35} className="mt-10 max-w-xl">
            <p className="text-lg md:text-xl text-ink/70 leading-relaxed">
              Transparent, interchange-plus pricing. A real person on every call. And each
              month, part of our margin on your account goes to the cause you choose —
              at no cost added to your rate.
            </p>
          </Reveal>

          <Reveal delay={0.5} className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <MagneticButton
              href="/merchant-fee-analysis"
              label="Read →"
              variant="primary"
            >
              Read my last statement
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
            </MagneticButton>

            <Link
              href="#give-back"
              data-cursor="Scroll"
              className="int-link inline-flex items-center justify-center gap-2 text-ink/70 hover:text-ink px-5 py-4 text-[14px] group transition-colors"
            >
              <span className="underline-slide pb-[2px]">See how the give-back works</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-500 group-hover:translate-y-0.5"
                aria-hidden
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </Link>
          </Reveal>
        </div>

        {/* Ledger line at bottom — a single quiet rule that draws in */}
        <Reveal variant="rule" delay={0.75} className="mt-20 md:mt-28" />

        {/* Tiny meta row — like a single line of fine print */}
        <Reveal delay={0.85} className="mt-6 flex flex-wrap items-center justify-between gap-y-3 gap-x-8 text-[12px] text-ink/50">
          <span>Est. California — family-run from day one.</span>
          <span className="tabular-nums">
            Interchange-plus · No long-term contracts · Visa Mastercard Amex Discover
          </span>
        </Reveal>
      </div>
    </section>
  );
}
