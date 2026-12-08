"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Does the give-back cost me anything?",
    a: "No. The give-back comes out of our margin on your account — not out of your rate. You pay a competitive, transparent interchange-plus rate. Each month we route a portion of what we earn to the cause you chose. It's a line item on our side of the ledger, not yours.",
  },
  {
    q: "Which causes can I support?",
    a: "By default we route to three causes close to this family: the American Cancer Society (where we've worked Relay For Life for years), Youth Empowerment programs, and the Special Olympics. If you already support a specific 501(c)(3), we'll route your share there instead.",
  },
  {
    q: "How is your pricing actually structured?",
    a: "Interchange-plus. You see the real card-network cost on your statement, plus our transparent markup. No bundled tiers, no obscured surcharges, no mystery fees. You can reconcile every dollar against what Visa and Mastercard published that month.",
  },
  {
    q: "Will I have to replace my current hardware?",
    a: "Most of the time, no. Modern terminals are reprogrammable, and we handle the reprogramming. If your hardware is end-of-life or the wrong tool for how you actually run, we'll tell you why and show you the math on replacement or financing.",
  },
  {
    q: "How long does switching take?",
    a: "Typical account: 3–5 business days from signed paperwork to live processing. We handle the setup, the terminal config, and we stay on the phone through your first morning of real transactions. No gap, no downtime.",
  },
  {
    q: "Who actually picks up the phone?",
    a: "Someone on this team — someone who already knows your account, your hardware, and your name. No overseas call centers, no interactive voice menus, no AI gatekeepers. The number we give you is a real person's cell.",
  },
  {
    q: "What businesses do you work with?",
    a: "Small and mid-sized businesses across retail, restaurants, salons, services, and e-commerce. In-person counters, online checkouts, and mobile — all on one account.",
  },
  {
    q: "You also build websites?",
    a: "Yes — professional websites with payments and online ordering integrated cleanly. One team designs it, builds it, hosts it, and takes care of it. If you're already processing with us, website design is often the simplest second step.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-cream py-28 md:py-36 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
              The common questions
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(2rem,5.5vw,4.5rem)]">
                Honest answers.{" "}
                <span className="text-ink/35">No fine print.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-ink/70 leading-relaxed max-w-md">
                The questions merchants ask us most — answered the same way we
                answer them at your counter.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant="rule" />
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-ink/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="int-link group flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? "Close" : "Open"}
                >
                  <h3 className="text-lg md:text-[22px] font-semibold tracking-tight text-ink leading-tight group-hover:text-gold-dark transition-colors">
                    {faq.q}
                  </h3>
                  <span
                    aria-hidden
                    className={`mt-2 shrink-0 h-7 w-7 rounded-full border border-ink/20 flex items-center justify-center transition-all duration-500 ${
                      isOpen
                        ? "bg-ink text-cream border-ink rotate-45"
                        : "text-ink/50"
                    }`}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-[15px] md:text-[16px] text-ink/70 leading-relaxed max-w-prose">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
