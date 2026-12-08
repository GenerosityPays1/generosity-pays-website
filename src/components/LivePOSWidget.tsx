"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * LivePOSWidget — the signature moment on the home page.
 *
 * A compact merchant-style dashboard that ticks a new fake transaction
 * every ~4 seconds. Shows a running day total, running give-back total
 * (10% of processed), local time, and open/closed state. The point is
 * to show payments MOVING; never claims the numbers are real.
 */

type Card = { brand: "VISA" | "MC" | "AMEX" | "DISC"; last4: string };

type Tx = {
  id: number;
  amount: number;       // cents
  card: Card;
  merchantType: string;
  tsMs: number;
};

const CARDS: Card[] = [
  { brand: "VISA", last4: "4821" },
  { brand: "VISA", last4: "0917" },
  { brand: "MC",   last4: "5248" },
  { brand: "MC",   last4: "3374" },
  { brand: "AMEX", last4: "8003" },
  { brand: "DISC", last4: "6611" },
];

const MERCHANTS = [
  "Cafe · Bakersfield",
  "Boutique · Visalia",
  "Pizzeria · Fresno",
  "Barber · Santa Clarita",
  "Taqueria · Delano",
  "Salon · Clovis",
  "Deli · Hanford",
  "Bookstore · Ojai",
];

/* Deterministic PRNG so SSR and the first client tick both produce the
   same transaction (no hydration mismatch). Seeds are small non-zero. */
function nextTx(seed: number): Tx {
  const s1 = (seed * 2654435761) >>> 0 || 1;
  const s2 = (s1 * 48271) % 2147483647;
  const s3 = (s2 * 48271) % 2147483647;
  const s4 = (s3 * 48271) % 2147483647;
  const amountCents = 350 + (s1 % 15000);
  return {
    id: seed,
    amount: amountCents,
    card: CARDS[s2 % CARDS.length],
    merchantType: MERCHANTS[s3 % MERCHANTS.length],
    tsMs: Date.now() - (s4 % 180) * 1000,
  };
}

function fmtMoney(cents: number) {
  const dollars = cents / 100;
  return `$${dollars.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtAgo(tsMs: number, nowMs: number) {
  const diff = Math.max(0, Math.round((nowMs - tsMs) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.round(diff / 60)}m ago`;
  return `${Math.round(diff / 3600)}h ago`;
}

function isOpen(d: Date) {
  const day = d.getDay();           // 0 = Sun
  const hour = d.getHours();
  if (day === 0) return false;      // closed Sunday
  if (day === 6) return hour >= 9 && hour < 15; // Sat 9–3
  return hour >= 8 && hour < 18;    // Mon–Fri 8–6
}

export default function LivePOSWidget() {
  // Seed at 1 so the first render (SSR + first client paint) is identical.
  const [seed, setSeed] = useState(1);
  // Deterministic first 4 transactions keyed off initial seed.
  const initialTxs = useMemo(() => [
    nextTx(1), nextTx(2), nextTx(3), nextTx(4),
  ], []);
  const [txs, setTxs] = useState<Tx[]>(initialTxs);

  // Keep a client-only "now" so SSR doesn't lock a fixed time.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const tick = window.setInterval(() => {
      setNow(Date.now());
      setSeed((s) => s + 1);
    }, 4200);
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(clock);
    };
  }, []);

  useEffect(() => {
    if (seed <= 1) return;
    const tx = nextTx(seed + 100);
    setTxs((prev) => [tx, ...prev].slice(0, 4));
  }, [seed]);

  // Running day totals — deterministic for SSR, grow on client.
  const dayTotalCents = useMemo(() => {
    // SSR default baseline + each new tx adds to the running total.
    const base = 1428532;
    return base + txs.reduce((acc, tx) => acc + tx.amount, 0);
  }, [txs]);
  const giveBackCents = Math.round(dayTotalCents * 0.1);

  const latest = txs[0];
  const tzClock = now ? new Date(now) : null;
  const openNow = tzClock ? isOpen(tzClock) : true;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[color-mix(in_oklab,_var(--color-amber)_20%,_transparent)] bg-[color-mix(in_oklab,_var(--color-ink-1)_90%,_black)] backdrop-blur-sm text-paper shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
      aria-label="Live payment activity — simulated"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 border-b border-line">
        <div className="flex items-center gap-2">
          <span className="live-dot inline-block h-[7px] w-[7px] rounded-full bg-live" aria-hidden />
          <span className="mono-chip text-paper">GP · LIVE</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`mono-chip rounded-full px-2 py-[2px] ${
              openNow
                ? "bg-[color-mix(in_oklab,_var(--color-approved)_18%,_transparent)] text-approved border border-[color-mix(in_oklab,_var(--color-approved)_40%,_transparent)]"
                : "bg-[color-mix(in_oklab,_var(--color-live)_18%,_transparent)] text-live border border-[color-mix(in_oklab,_var(--color-live)_40%,_transparent)]"
            }`}
          >
            {openNow ? "OPEN" : "CLOSED"}
          </span>
          <span className="mono-chip tabular-nums text-paper-dim">
            {tzClock
              ? tzClock.toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })
              : "—"}
            <span className="caret ml-[2px] text-amber">_</span>
          </span>
        </div>
      </div>

      {/* Latest transaction — the receipt line */}
      <div className="px-5 pt-5 pb-4">
        <div className="eyebrow text-paper-faint mb-3">Last transaction</div>
        <div
          key={latest.id}
          className="receipt-line approve-flash flex items-baseline gap-3 rounded-lg -mx-2 px-2 py-1"
        >
          <span className="display text-[clamp(2.1rem,3.4vw,2.9rem)] text-paper tabular-nums">
            {fmtMoney(latest.amount)}
          </span>
          <span className="mono-chip text-approved">✓ APPROVED</span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[12.5px] text-paper-dim font-mono">
          <span>{latest.card.brand} ·· {latest.card.last4}</span>
          <span className="h-[3px] w-[3px] rounded-full bg-paper-faint" />
          <span>{latest.merchantType}</span>
          <span className="h-[3px] w-[3px] rounded-full bg-paper-faint" />
          <span>{now ? fmtAgo(latest.tsMs, now) : "just now"}</span>
        </div>
      </div>

      {/* Recent (3 line receipt scroll) */}
      <div className="px-5 pb-5">
        <div className="rule mb-3" />
        <ul className="space-y-[6px] text-[12.5px] font-mono text-paper-dim">
          {txs.slice(1).map((tx) => (
            <li
              key={tx.id}
              className="receipt-line flex items-center justify-between tabular-nums"
            >
              <span className="truncate text-paper-mute">{tx.merchantType}</span>
              <span className="flex items-center gap-2">
                <span className="text-paper">{fmtMoney(tx.amount)}</span>
                <span className="text-approved">✓</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Daily totals — give-back breakdown */}
      <div className="grid grid-cols-2 border-t border-line">
        <div className="px-5 py-4 border-r border-line">
          <div className="eyebrow text-paper-faint">Today · processed</div>
          <div className="mt-1 display text-[clamp(1.35rem,2.2vw,1.9rem)] text-paper tabular-nums">
            {fmtMoney(dayTotalCents)}
          </div>
          <div className="mt-1 mono-chip text-paper-mute">GROSS · ALL MERCHANTS</div>
        </div>
        <div className="px-5 py-4 bg-[color-mix(in_oklab,_var(--color-amber)_7%,_transparent)]">
          <div className="eyebrow text-amber">Today · given back</div>
          <div className="mt-1 display text-[clamp(1.35rem,2.2vw,1.9rem)] text-amber-bright tabular-nums">
            {fmtMoney(giveBackCents)}
          </div>
          <div className="mt-1 mono-chip text-paper-mute">10% TO CAUSES · THIS MONTH</div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-line bg-[color-mix(in_oklab,_var(--color-ink-2)_70%,_black)]">
        <span className="mono-chip text-paper-dim">NEXT STATEMENT REVIEW</span>
        <a
          href="/merchant-fee-analysis"
          className="mono-chip rounded-full bg-amber text-ink px-3 py-[6px] hover:bg-amber-bright transition-colors"
        >
          3 slots this week →
        </a>
      </div>

      {/* Small simulated disclaimer so we never mis-represent live data */}
      <p className="px-5 pb-3 pt-1 text-[10px] text-paper-faint tracking-wide">
        Simulated activity — a demonstration of how we report give-back on real accounts.
      </p>
    </div>
  );
}
