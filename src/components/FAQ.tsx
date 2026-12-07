"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    q: "Does the give-back cost me anything?",
    a: "No. The give-back comes out of our margin on your account — not out of your rate. You pay a competitive, transparent interchange-plus rate. Each month, we route a portion of what we earn to the cause you chose. It's a line item on our side of the ledger, not yours.",
  },
  {
    q: "Which causes can I support?",
    a: "By default we route to three causes close to this family: the American Cancer Society (where we've worked Relay For Life for years), Youth Empowerment programs, and the Special Olympics. If you already support a specific 501(c)(3), we'll route your share there instead.",
  },
  {
    q: "How is your pricing actually structured?",
    a: "Interchange-plus. That means you see the real card-network cost on your statement, plus our transparent markup — no bundled tiers, no obscured surcharges, no mystery fees. You can reconcile every dollar against what the networks published that month.",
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
    a: "Someone on this team — someone who already knows your account, your hardware, and your name. No overseas call centers, no interactive voice menus, no AI gatekeepers. The number we give you is the number that rings a person's cell.",
  },
  {
    q: "What businesses do you work with?",
    a: "Small and mid-sized businesses across retail, restaurants, salons, services, and e-commerce. In-person counters, online checkouts, and mobile — we cover all three on one account.",
  },
  {
    q: "You also build websites?",
    a: "Yes — professional websites with payments and online ordering integrated cleanly. One team designs it, builds it, hosts it, and takes care of it. If you're already getting your card processing from us, website design is often the simplest second step.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-24 md:py-32 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow">The common questions</span>
            </div>
            <h2 className="font-display text-ink text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight font-normal">
              Honest answers,{" "}
              <span className="font-display-italic text-gold">no fine print.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-ink/70 leading-relaxed max-w-md">
              The questions merchants ask us most — answered the same way we
              answer them at your counter.
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="max-w-4xl mx-auto pt-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-ink/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-start justify-between gap-6 py-7 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="grid grid-cols-[auto_1fr] gap-6 items-baseline">
                    <span className="ledger-num tabular text-ink/40 text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-ink text-xl md:text-2xl leading-tight tracking-tight group-hover:text-gold-dark transition-colors">
                      {faq.q}
                    </h3>
                  </div>

                  <span
                    aria-hidden
                    className={`mt-2 shrink-0 h-7 w-7 rounded-full border border-ink/20 flex items-center justify-center transition-all duration-500 ${
                      isOpen
                        ? "bg-ink text-cream border-ink rotate-45"
                        : "text-ink/50 group-hover:border-gold group-hover:text-gold"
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

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-[auto_1fr] gap-6 pb-7">
                        <span className="w-6" aria-hidden />
                        <p className="pr-12 text-ink/70 leading-relaxed text-[16px] md:text-[17px]">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
