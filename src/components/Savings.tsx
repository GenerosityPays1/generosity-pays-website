"use client";

import Image from "next/image";
import Link from "next/link";
import MarqueeTicker from "./MarqueeTicker";

const CAUSES = [
  "AMERICAN CANCER SOCIETY",
  "YOUTH EMPOWERMENT",
  "SPECIAL OLYMPICS",
  "LOCAL FOOD BANKS",
  "RELAY FOR LIFE",
  "YOUR 501(c)(3)",
];

/**
 * Give-back section — second big moment after the hero.
 *
 * Full-bleed photo backdrop (barista + card tap), warm veil, massive
 * "10%" display number on the left, written-out routing explanation on
 * the right, and a cause-name marquee at the bottom.
 */
export default function Savings() {
  return (
    <section
      id="give-back"
      className="relative bg-ink text-paper py-24 md:py-36 overflow-hidden"
    >
      {/* Backdrop photo — darker treatment */}
      <div className="absolute inset-0">
        <Image
          src="/brand/pos-counter.jpg"
          alt="A customer handing a credit card to a shopkeeper standing at a POS stand"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,9,6,0.96) 0%, rgba(10,9,6,0.85) 45%, rgba(10,9,6,0.7) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT — the big number */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="eyebrow text-amber">The give-back</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>

            <div className="relative inline-flex items-start">
              <span className="display text-[clamp(8rem,22vw,20rem)] text-amber-bright leading-[0.82] tracking-[-0.06em]">
                10
              </span>
              <span className="display text-[clamp(3rem,7vw,6rem)] text-amber mt-4 ml-1 leading-none">
                %
              </span>
            </div>

            <p className="mt-2 mono-chip text-paper-mute">
              OF OUR MARGIN · EVERY MONTH · TO A CAUSE YOU PICK
            </p>

            <div className="mt-10 max-w-md space-y-5 text-[16.5px] text-paper-dim leading-relaxed">
              <p>
                Not a round-up at checkout. Not a surcharge your customers see.
                A line on our side of the ledger that moves money toward the
                501(c)(3) you choose, every month, automatically.
              </p>
              <p className="text-paper">
                Your checkout stays normal. Your statements stay clean. The
                cause on the receipt — that one's up to you.
              </p>
            </div>
          </div>

          {/* RIGHT — the receipt-styled breakdown */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
            <div className="rounded-xl border border-amber/25 bg-ink-1/75 backdrop-blur-sm p-7 lg:p-8 font-mono">
              <div className="flex items-center justify-between mb-5">
                <span className="mono-chip text-amber">GP · GIVE-BACK LEDGER</span>
                <span className="mono-chip text-paper-mute">MONTHLY</span>
              </div>

              <ul className="space-y-[10px] text-[13.5px]">
                {[
                  ["Processing revenue", "$14,285.00", "100%"],
                  ["— Interchange & network fees", "($9,428.10)", "-66%"],
                  ["— Our overhead", "($3,428.40)", "-24%"],
                  ["— Our margin", "$1,428.50", "10%"],
                  ["— Routed to your cause", "$142.85", "10% of margin"],
                ].map(([label, amt, pct]) => (
                  <li key={label} className="flex items-baseline justify-between gap-3 tabular-nums">
                    <span className="text-paper-mute">{label}</span>
                    <span className="flex items-baseline gap-3">
                      <span className="text-paper">{amt}</span>
                      <span className="w-20 text-right text-paper-faint text-[11px]">{pct}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-5 border-t border-amber/30 flex items-baseline justify-between">
                <span className="mono-chip text-amber">YOUR CAUSE RECEIVES</span>
                <span className="display tabular-nums text-amber-bright text-[22px]">
                  $142.85/mo
                </span>
              </div>

              <p className="mt-4 text-[11px] text-paper-faint tracking-wide">
                Sample math on an average small-merchant month. Real numbers scale with your volume — every statement shows the exact figure routed.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-amber text-amber px-5 py-3 text-[13px] font-semibold hover:bg-amber hover:text-ink transition-colors"
              >
                Pick my cause
              </Link>
              <Link
                href="/story"
                className="mono-chip text-paper-dim hover:text-paper transition-colors"
              >
                Read the story →
              </Link>
            </div>
          </div>
        </div>

        {/* Cause marquee */}
        <div className="mt-20 border-y border-line-strong py-4">
          <MarqueeTicker items={CAUSES} variant="amber" speed="normal" separator="◆" />
        </div>
      </div>
    </section>
  );
}
