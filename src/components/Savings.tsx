"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";

/**
 * Give Back — the signature interactive moment on the home page.
 *
 * A grid of tiny ink dots represents the stream of transactions on your
 * account. A small subset (the "give-back portion") glows gold and
 * migrates toward a sage anchor on the right labeled "to cause." The
 * migration auto-plays in a slow loop and accelerates on hover.
 *
 * Intentionally restrained: 54 dots total, ~5 move at any time, no bright
 * colors beyond the palette, respects prefers-reduced-motion by freezing
 * the migration (the structure stays visible, nothing animates).
 */

type Dot = {
  gx: number; // grid position
  gy: number;
};

const COLS = 9;
const ROWS = 6;
const TOTAL = COLS * ROWS;
const GIVE_RATIO = 0.1; // ~10% of transactions

export default function GiveBack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tick, setTick] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const dots: Dot[] = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, i) => ({
        gx: i % COLS,
        gy: Math.floor(i / COLS),
      })),
    []
  );

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduceMotion(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Slow auto-tick so a few dots migrate even when idle. Faster on hover.
  useEffect(() => {
    if (reduceMotion) return;
    const period = hovered ? 900 : 2200;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 9999), period);
    return () => window.clearInterval(id);
  }, [hovered, reduceMotion]);

  // Pick the migrating dots for this tick — a stable pseudo-random slice.
  // Seed with (tick + 1) so tick=0 (the SSR + initial mount value) still
  // produces a non-zero seed; a zero seed collapses the LCG to a fixed point
  // and the while-loop never terminates, hanging server render.
  const migrating = useMemo(() => {
    const giveCount = Math.max(3, Math.round(TOTAL * GIVE_RATIO));
    const set = new Set<number>();
    let seed = ((tick + 1) * 2654435761) % 2147483647 || 1;
    while (set.size < giveCount) {
      seed = (seed * 48271) % 2147483647;
      set.add(Math.abs(seed) % TOTAL);
    }
    return set;
  }, [tick]);

  return (
    <section
      id="give-back"
      className="relative bg-ink text-cream py-28 md:py-40 border-t border-ink"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-cream/50 tracking-wide mb-5">
              The give-back
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-cream text-[clamp(2rem,6vw,5rem)]">
                A line item on our side.{" "}
                <span className="text-sage-light">Not yours.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-cream/70 leading-relaxed max-w-md">
                It isn&apos;t a round-up at checkout. It isn&apos;t a surcharge. Each
                month, a portion of the margin we earn on your account goes to the
                cause you choose — automatically, at no cost added to your rate.
              </p>
            </Reveal>
          </div>
        </div>

        {/* The interactive moment */}
        <Reveal
          as="div"
          delay={0.1}
          className="relative mt-4 border border-cream/10 rounded-sm overflow-hidden"
        >
          <div
            ref={wrapRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_200px] items-stretch"
            data-cursor={hovered ? "Hover" : undefined}
          >
            {/* Left — Transactions grid */}
            <div className="relative p-10 md:p-14 min-h-[320px] md:min-h-[380px] bg-ink">
              <p className="text-[11px] tracking-[0.22em] uppercase text-cream/40 mb-6">
                Your transactions · last 30 days
              </p>

              {/* Dot grid */}
              <div
                className="relative w-full"
                style={{ aspectRatio: `${COLS} / ${ROWS}`, maxWidth: 520 }}
              >
                {dots.map((d, i) => {
                  const isMigrating = migrating.has(i);
                  // Dot grid cell size in % of parent
                  const cx = ((d.gx + 0.5) / COLS) * 100;
                  const cy = ((d.gy + 0.5) / ROWS) * 100;
                  return (
                    <span
                      key={i}
                      className="absolute h-[6px] w-[6px] md:h-[8px] md:w-[8px] -ml-[3px] -mt-[3px] md:-ml-[4px] md:-mt-[4px] rounded-full will-change-transform"
                      style={{
                        left: `${cx}%`,
                        top: `${cy}%`,
                        background: isMigrating
                          ? "var(--color-gold)"
                          : "rgba(245, 241, 232, 0.35)",
                        transform: isMigrating
                          ? "translate(120px, 0) scale(1.1)"
                          : "translate(0, 0) scale(1)",
                        transition:
                          "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.6s ease",
                      }}
                    />
                  );
                })}
              </div>

              {/* Caption under the grid */}
              <div className="mt-10 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-cream/40">
                <span>{TOTAL} swipes · representative sample</span>
                <span className="text-gold-light">{migrating.size} routed</span>
              </div>
            </div>

            {/* Middle — the diversion arrow */}
            <div className="hidden lg:flex items-center justify-center bg-ink border-l border-r border-cream/10 px-6">
              <svg
                width="48"
                height="120"
                viewBox="0 0 48 120"
                fill="none"
                aria-hidden
                className="text-sage-light/70"
              >
                <path
                  d="M4 10 Q 24 60, 44 110"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <path
                  d="M38 104 L 44 110 L 40 118"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Right — Cause anchor */}
            <div className="relative p-10 md:p-14 bg-sage text-cream min-h-[320px] md:min-h-[380px] flex flex-col justify-between">
              <p className="text-[11px] tracking-[0.22em] uppercase text-cream/70">
                To your cause
              </p>

              <div>
                <p className="text-[32px] md:text-[44px] font-semibold tracking-tight leading-none">
                  10%
                </p>
                <p className="mt-2 text-sm text-cream/80 leading-snug">
                  of our margin on your account, routed monthly to the 501(c)(3) you
                  choose.
                </p>
              </div>

              <ul className="text-[11px] text-cream/75 space-y-1.5 tracking-wide">
                <li>— American Cancer Society</li>
                <li>— Youth Empowerment</li>
                <li>— Special Olympics</li>
                <li>— Your 501(c)(3)</li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Supporting line */}
        <Reveal
          delay={0.25}
          className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <p className="text-cream/75 leading-relaxed max-w-xl">
            Same card networks. Same next-day deposits. Same terminal on your counter.
            The difference is a line of fine print your customers would want to read.
          </p>
          <Link
            href="/relay-for-life"
            data-cursor="Read →"
            className="int-link inline-flex items-center gap-3 text-cream pb-1 border-b border-sage-light hover:text-sage-light transition-colors"
          >
            See our Relay For Life work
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
    </section>
  );
}
