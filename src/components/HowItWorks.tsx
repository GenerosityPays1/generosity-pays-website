"use client";

import Link from "next/link";

const STEPS = [
  {
    n: "01",
    title: "Send your last statement",
    copy: "Upload a PDF or snap a photo of the processor statement you got last month. Thirty seconds, no form to fight with.",
    chip: "72 HR TURNAROUND",
  },
  {
    n: "02",
    title: "Get a written proposal",
    copy: "We red-pen the line items — interchange, markup, downgrades, junk fees — and send back a plain written comparison.",
    chip: "NOT A SALES CALL",
  },
  {
    n: "03",
    title: "Switch without a gap",
    copy: "If the numbers work, we ship hardware, port the merchant ID, and have you running the new setup — and the give-back — by month end.",
    chip: "SAME BATCH DEPOSIT WINDOW",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-ink-1 text-paper py-24 md:py-32 border-y border-line"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">How it works</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4.2vw,3.6rem)] text-paper">
              Three steps.<br />
              <span className="display-serif text-paper-dim">No pitch deck.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[17px] text-paper-dim leading-relaxed max-w-lg">
              The entire onboarding, from the moment you hand us the statement
              to the moment your new terminal lights up. If any step takes longer
              than it should, you call the person who set it up.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {STEPS.map((step) => (
            <article key={step.n} className="relative bg-ink-1 p-8 lg:p-10">
              <div className="flex items-start justify-between mb-10">
                <span className="display-serif text-[clamp(3.5rem,6vw,5.5rem)] text-amber leading-none">
                  {step.n}
                </span>
                <span className="mono-chip text-paper-faint pt-5">
                  STEP
                </span>
              </div>

              <h3 className="display text-[clamp(1.1rem,1.5vw,1.45rem)] text-paper mb-3">
                {step.title}
              </h3>
              <p className="text-[15px] text-paper-dim leading-relaxed mb-6">
                {step.copy}
              </p>
              <div className="pt-4 border-t border-line">
                <span className="mono-chip text-amber">{step.chip}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-5">
          <Link
            href="/merchant-fee-analysis"
            className="inline-flex items-center gap-3 rounded-full bg-amber text-ink px-7 py-4 text-[14px] font-semibold hover:bg-amber-bright transition-colors"
          >
            Send my last statement
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
          <span className="mono-chip text-paper-mute">
            Or call (661) 388-3658 · Mon–Fri · Real person
          </span>
        </div>
      </div>
    </section>
  );
}
