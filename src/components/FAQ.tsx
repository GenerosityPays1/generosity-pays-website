"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What does a switch actually cost me?",
    a: "Nothing. We buy out early-termination fees up to $500 and ship the new hardware at no charge. The first thing we ask for is the last statement so we can tell you in writing whether the switch makes financial sense.",
  },
  {
    q: "How is the 10% give-back routed?",
    a: "You pick a 501(c)(3). We cut a check or route an ACH on the last business day of each month, from our margin — not your settlement. Your checkout, statements and batch deposits never see it.",
  },
  {
    q: "Which processors can you run on?",
    a: "First Data/Fiserv, TSYS, Elavon, Worldpay. You pick the gateway; we stay the service layer and the point of contact when something goes wrong.",
  },
  {
    q: "What if I already have good rates?",
    a: "Then we tell you so in the written proposal. We only switch an account that comes out ahead on paper. Our reputation depends on the honest math far more than any one deal.",
  },
  {
    q: "Do you support online ordering?",
    a: "Yes — through SkyTab, Clover, or a custom Next.js build we host. For restaurant clients, a basic ordering page is included with active processing.",
  },
  {
    q: "Where are you based?",
    a: "Bakersfield, California. We do most of our in-person installs across Kern, Tulare, and Fresno counties, and remote installs anywhere in California.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-ink text-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Common questions</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
              The answers<br />
              <span className="display-serif text-paper-dim">most owners want.</span>
            </h2>
            <p className="mt-6 text-[16px] text-paper-dim leading-relaxed max-w-md">
              Not here? Call the number at the top of the page. A real person
              answers Monday through Friday.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 text-left py-6 group"
                    >
                      <span className="flex items-start gap-4">
                        <span className="mono-chip text-paper-faint pt-[6px]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className={`text-[17px] md:text-[19px] ${isOpen ? "text-paper" : "text-paper-dim"} group-hover:text-paper transition-colors`}>
                          {f.q}
                        </span>
                      </span>
                      <span
                        className={`mono-chip pt-[8px] transition-colors ${
                          isOpen ? "text-amber" : "text-paper-mute"
                        }`}
                      >
                        {isOpen ? "–" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pl-10 pr-10 pb-7 -mt-2 text-[15.5px] text-paper-dim leading-relaxed max-w-prose">
                        {f.a}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
