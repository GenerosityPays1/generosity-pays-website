"use client";

import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

const steps = [
  {
    head: "Send your last statement.",
    body: "One page. Any processor. We read it line by line and show you what you're actually being charged for.",
    meta: "~10 minutes to pull",
  },
  {
    head: "Get a plain written proposal.",
    body: "No sales deck. One page with the rate we'd offer, the hardware you'd keep, and what your monthly give-back would look like at your volume.",
    meta: "Back within one business day",
  },
  {
    head: "Switch without a gap.",
    body: "We reprogram the terminals, train whoever's at the counter, and stay on the phone through the first morning of transactions.",
    meta: "Live in 3–5 business days",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-cream-soft py-28 md:py-40 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
              How it works
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(2rem,6vw,5rem)]">
                Three steps,{" "}
                <span className="text-ink/35">no pitch deck.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-ink/70 leading-relaxed max-w-md">
                Most merchants we talk to have been overpaying for years and didn&apos;t
                know it. The process to find out is short, honest, and doesn&apos;t
                commit you to anything.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant="rule" />
        <ol>
          {steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.head}
              delay={i * 0.08}
              className="grid grid-cols-12 gap-6 md:gap-10 py-10 md:py-14 border-b border-ink/10"
            >
              <div className="col-span-12 md:col-span-5">
                <h3 className="text-2xl md:text-[30px] font-semibold tracking-tight text-ink leading-tight">
                  {step.head}
                </h3>
                <p className="mt-3 text-[12px] text-ink/40 tracking-wide">
                  {step.meta}
                </p>
              </div>
              <div className="col-span-12 md:col-span-7">
                <p className="text-ink/75 leading-relaxed text-[16px] md:text-[17px] max-w-prose">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} className="pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xl md:text-2xl font-semibold tracking-tight text-ink max-w-xl leading-snug">
            Ready to see what you&apos;re actually paying?
          </p>
          <MagneticButton href="/merchant-fee-analysis" label="Read →" variant="primary">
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
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
