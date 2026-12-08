"use client";

import Reveal from "./Reveal";

const promises = [
  {
    head: "Family-owned.",
    body: "Started by, run by, and answered by the same people. No PE acquisition on the horizon.",
  },
  {
    head: "Interchange-plus.",
    body: "The real network cost, plus our transparent markup. You can reconcile every dollar against what Visa and Mastercard published that month.",
  },
  {
    head: "No hidden fees.",
    body: "No surprise PCI non-compliance fees. No batch fees we didn't disclose. No mystery \"annual audit\" line items.",
  },
  {
    head: "One business day.",
    body: "You send us a statement. We send you a written proposal by the next working day. That's the whole SLA.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="promise"
      className="relative bg-cream py-28 md:py-36 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
              In writing
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(2rem,6vw,4.5rem)]">
                Four promises.{" "}
                <span className="text-ink/35">All four, on paper.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-ink/70 leading-relaxed max-w-md">
                Testimonials are easy to invent. These aren&apos;t. Every one is in
                the proposal before you sign, and on every monthly statement after.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant="rule" />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16">
          {promises.map((p, i) => (
            <Reveal
              as="li"
              key={p.head}
              delay={(i % 2) * 0.08}
              className="py-10 md:py-12 border-b border-ink/10"
            >
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-ink leading-tight">
                {p.head}
              </h3>
              <p className="mt-3 text-ink/70 leading-relaxed text-[15px] max-w-prose">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
