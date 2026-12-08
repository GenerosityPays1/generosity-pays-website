"use client";

import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="relative bg-ink-1 text-paper py-24 md:py-32 border-y border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">About the family</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
              A small shop,<br />
              <span className="display-serif text-paper-dim">built to answer the phone.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pl-10">
            <div className="space-y-6 text-[17px] text-paper-dim leading-relaxed">
              <p>
                Generosity Pays is run by the Guzmán family out of California's
                Central Valley. We came up in merchant services the way every
                good rep does — by watching the big processors stack fees on
                owners who never had the time to read the statement.
              </p>
              <p className="text-paper">
                So we built a different shop. Interchange-plus, written out.
                White-glove service that doesn't vanish after the first month.
                A monthly line on our side of the ledger routed to a 501(c)(3)
                you pick — not a surcharge your customers pay.
              </p>
              <p>
                That is the whole model. The business grows when the merchants
                grow. The causes get funded when we both do.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/story"
                className="inline-flex items-center gap-3 rounded-full border border-paper/25 text-paper px-6 py-3 text-[13px] font-medium hover:bg-paper/5 hover:border-paper/50 transition-colors"
              >
                Read the full story
              </Link>
              <Link
                href="/relay-for-life"
                className="mono-chip text-amber hover:text-amber-bright transition-colors"
              >
                Our Relay For Life team →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
