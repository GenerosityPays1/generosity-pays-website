"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const promises = [
  {
    stat: "100%",
    label: "Family-owned",
    note: "Every account handled by the people who started this company. The number who've been sold to a private equity firm: zero.",
  },
  {
    stat: "I+",
    label: "Interchange-plus pricing",
    note: "The network cost — the real cost — plus our markup. Printed on your statement in plain English every month.",
  },
  {
    stat: "0",
    label: "Hidden fees",
    note: "No PCI non-compliance fees. No batch fees we don't disclose. No surprise \"annual audit\" line items.",
  },
  {
    stat: "1 day",
    label: "To get your proposal back",
    note: "You send us last month's statement. One business day later, you get a plain, written proposal you can read and understand.",
  },
];

export default function Testimonials() {
  return (
    <section id="trust" className="relative bg-cream-soft py-24 md:py-32 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow">Promises in writing</span>
            </div>
            <h2 className="font-display text-ink text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight font-normal">
              Four things we will put{" "}
              <span className="font-display-italic text-gold">on paper.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-ink/70 leading-relaxed max-w-md">
              Testimonials are easy to invent. These aren&apos;t. Each one is
              in the proposal before you sign anything, and on every monthly
              statement after.
            </p>
          </div>
        </div>

        {/* Four-up ledger */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 pt-6">
          {promises.map((promise, i) => (
            <motion.li
              key={promise.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-ink/10 py-10 md:py-14 grid grid-cols-[auto_1fr] gap-8 items-start"
            >
              <span className="ledger-num tabular text-ink text-5xl md:text-6xl leading-none shrink-0 w-[112px] md:w-[140px]">
                {promise.stat}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-ink text-xl md:text-2xl leading-tight tracking-tight">
                  {promise.label}
                </h3>
                <p className="mt-3 text-ink/70 leading-relaxed text-[15px]">
                  {promise.note}
                </p>
                <span
                  aria-hidden
                  className="mt-6 block h-px w-10 bg-ink/15 group-hover:bg-gold transition-colors duration-500"
                />
              </div>
            </motion.li>
          ))}
        </ul>

        {/* Verifier footer */}
        <div className="mt-10 pt-10 border-t border-ink/10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="eyebrow text-ink/50 mb-3">Processes</p>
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
          <Link
            href="/merchant-fee-analysis"
            className="group inline-flex items-center gap-3 text-ink border-b border-gold pb-1 hover:text-gold-dark transition-colors duration-300 self-start md:self-auto"
          >
            Verify the math on your own statement
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
