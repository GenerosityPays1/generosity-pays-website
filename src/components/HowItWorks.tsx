"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Send us last month's statement.",
    body: "One page, any processor. We read it line by line — interchange, assessments, dues, markups — and show you exactly what you're paying and where you're being quietly charged twice.",
    annotation: "Takes about 10 minutes to pull.",
  },
  {
    num: "02",
    title: "We write you a plain proposal.",
    body: "No sales deck. One sheet with the rate we'd offer, the hardware you'd keep, the hardware you'd change, and what your monthly give-back would look like at your volume.",
    annotation: "Delivered within one business day.",
  },
  {
    num: "03",
    title: "We switch you without a gap.",
    body: "We reprogram your terminals, train whoever's at the counter, and stay on the phone for the first morning of transactions. Nothing goes down. Nothing goes offline.",
    annotation: "Typical switch: 3–5 business days.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream-soft py-24 md:py-32 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Section head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow">How it works</span>
            </div>
            <h2 className="font-display text-ink text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight font-normal">
              Three steps,{" "}
              <span className="font-display-italic text-gold">no pitch deck.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-ink/70 leading-relaxed max-w-md">
              The whole process, start to finish, before you ever decide
              whether to switch — because the alternative is more sales calls
              than most people have time for.
            </p>
          </div>
        </div>

        {/* Ledger rows */}
        <ol className="mt-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-12 gap-6 md:gap-10 py-10 md:py-14 border-b border-ink/10"
            >
              {/* Number column */}
              <div className="col-span-12 md:col-span-2 flex md:block items-baseline gap-4">
                <span className="ledger-num text-ink text-5xl md:text-6xl tabular leading-none">
                  {step.num}
                </span>
                <span className="md:hidden eyebrow text-ink/40">Step</span>
              </div>

              {/* Title column */}
              <div className="col-span-12 md:col-span-5">
                <h3 className="font-display text-ink text-2xl md:text-[32px] leading-[1.1] tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 eyebrow text-ink/40">{step.annotation}</p>
              </div>

              {/* Body column */}
              <div className="col-span-12 md:col-span-5">
                <p className="text-ink/75 text-[17px] leading-relaxed">
                  {step.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Closing CTA — on the same hairline as the steps above */}
        <div className="pt-10 md:pt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="font-display text-ink text-2xl md:text-3xl max-w-xl leading-snug">
            Ready to see what you&apos;re actually paying?
          </p>
          <Link
            href="/merchant-fee-analysis"
            className="group inline-flex items-center gap-3 rounded-full bg-ink text-cream px-7 py-4 text-[14px] font-medium hover:bg-gold hover:text-ink transition-colors duration-300 self-start md:self-auto"
          >
            Start with the statement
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
        </div>
      </div>
    </section>
  );
}
