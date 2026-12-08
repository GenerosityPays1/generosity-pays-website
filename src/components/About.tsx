"use client";

import Link from "next/link";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-cream-soft py-28 md:py-36 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
              Our story
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(2rem,5.5vw,4.25rem)]">
                A family business,{" "}
                <span className="text-ink/35">on purpose.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[17px] md:text-[18px] text-ink/80 leading-relaxed">
            <Reveal delay={0.2}>
              <p>
                We started Generosity Pays because the industry we came from had
                lost the plot: hidden fees, anonymous support queues, zero
                connection to the people whose businesses it took money from.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p>
                So we built something smaller. We sit down with you, learn your
                business, write a plain proposal, and then — when things break on
                a Tuesday — the person who set you up answers the phone.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-ink">
                That&apos;s the model. A family business running the way a
                family business is supposed to run, in an industry that mostly
                forgot how.
              </p>
            </Reveal>

            <Reveal delay={0.5} className="pt-6">
              <Link
                href="/story"
                data-cursor="Read →"
                className="int-link inline-flex items-center gap-3 text-ink pb-1 border-b border-gold hover:text-gold-dark transition-colors text-base"
              >
                Read the whole story
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
