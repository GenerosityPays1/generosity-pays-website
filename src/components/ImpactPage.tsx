"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

interface ImpactData {
  totalDonated: number;
  totalBusinesses: number;
  totalCharities: number;
  avgDonationPerMerchant: number;
  currentMonthDonated: number;
  monthlyTrend: { month: number; year: number; label: string; total: number }[];
  topMerchants: { merchantId: number; businessName: string; totalDonated: number; charityName: string }[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const fmt = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const fmtShort = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export default function ImpactPage() {
  const [data, setData] = useState<ImpactData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const res = await fetch("/api/impact");
        if (!res.ok) throw new Error("Failed to fetch");
        const json = await res.json();
        if (active) {
          setData(json);
          setLoading(false);
        }
      } catch {
        if (active) {
          setData({
            totalDonated: 0,
            totalBusinesses: 0,
            totalCharities: 0,
            avgDonationPerMerchant: 0,
            currentMonthDonated: 0,
            monthlyTrend: [],
            topMerchants: [],
          });
          setLoading(false);
        }
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  const isEmpty = !loading && data && data.totalDonated === 0;

  return (
    <div className="bg-ink text-paper">
      <HeroSection data={data} loading={loading} />
      {!isEmpty && <MetricsSection data={data} loading={loading} />}
      {!isEmpty && data && data.monthlyTrend.length > 0 && (
        <TrendSection trend={data.monthlyTrend} />
      )}
      {!isEmpty && data && data.topMerchants.length > 0 && (
        <SpotlightSection merchants={data.topMerchants} />
      )}
      <CTASection isEmpty={isEmpty ?? false} />
    </div>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */

function HeroSection({ data, loading }: { data: ImpactData | null; loading: boolean }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-ink">
      {/* Subtle radial amber glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 35%, rgba(232, 169, 90, 0.11) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10"
      >
        <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
          <span className="eyebrow text-amber">Our impact</span>
          <span className="h-px w-10 bg-amber/60" aria-hidden />
          <span className="mono-chip text-paper-mute">Updated every 5 min</span>
        </motion.div>

        <motion.div variants={fadeUpVariants}>
          <div className="display text-[clamp(3.5rem,10vw,9rem)] text-paper tabular-nums leading-[0.9]">
            {loading ? (
              <span className="inline-block h-20 w-80 bg-paper/10 rounded-lg animate-pulse" />
            ) : (
              <span className="amber-accent">
                {inView ? (
                  <CountUp
                    end={data?.totalDonated ?? 0}
                    duration={2.5}
                    prefix="$"
                    separator=","
                    decimals={2}
                  />
                ) : (
                  "$0.00"
                )}
              </span>
            )}
          </div>
          <p className="mt-4 mono-chip text-paper-dim">
            DONATED TO CAUSES · AND COUNTING
          </p>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="mt-10 max-w-2xl">
          <h1 className="display-serif text-[clamp(1.6rem,3vw,2.4rem)] text-paper-dim leading-tight">
            {data && data.totalDonated > 0
              ? `Every payment you process routes 10% of our margin to a cause. Over ${fmtShort(data.totalDonated)} routed so far.`
              : "Every payment you process routes 10% of our margin to a cause. Join a growing network of merchants using processing to fund the work that matters."}
          </h1>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Metrics ─────────────────────────────────────────────────────────────── */

function MetricsSection({ data, loading }: { data: ImpactData | null; loading: boolean }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const metrics = data
    ? [
        { label: "Total donated", chip: "LIFETIME",      value: data.totalDonated,            prefix: "$", decimals: 2 },
        { label: "Participating merchants", chip: "ACTIVE", value: data.totalBusinesses,     prefix: "",  decimals: 0 },
        { label: "Causes supported", chip: "501(c)(3)",  value: data.totalCharities,          prefix: "",  decimals: 0 },
        { label: "Average per merchant", chip: "PER ACCT", value: data.avgDonationPerMerchant, prefix: "$", decimals: 2 },
        { label: "This month", chip: "CURRENT MTD",      value: data.currentMonthDonated,     prefix: "$", decimals: 2 },
        { label: "Lifetime total", chip: "ALL-TIME",     value: data.totalDonated,            prefix: "$", decimals: 2 },
      ]
    : [];

  return (
    <section ref={ref} className="relative bg-ink py-20 md:py-28 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">By the numbers</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
              The scoreboard.<br />
              <span className="display-serif text-paper-dim">Updated with every batch.</span>
            </h2>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden"
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-ink p-7 lg:p-9 animate-pulse">
                  <div className="h-3 w-24 bg-paper/10 rounded mb-4" />
                  <div className="h-10 w-40 bg-paper/10 rounded" />
                </div>
              ))
            : metrics.map((metric, i) => (
                <motion.article
                  key={i}
                  variants={fadeUpVariants}
                  className="bg-ink p-7 lg:p-9 hover:bg-ink-1 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="mono-chip text-paper-faint">{`0${i + 1}`.slice(-2)}</span>
                    <span className="mono-chip text-amber">{metric.chip}</span>
                  </div>
                  <div className="display text-[clamp(2rem,3vw,2.8rem)] text-paper tabular-nums leading-none">
                    {inView && (
                      <CountUp
                        end={metric.value}
                        duration={2}
                        prefix={metric.prefix}
                        separator=","
                        decimals={metric.decimals}
                      />
                    )}
                  </div>
                  <div className="mt-4 pt-4 border-t border-line mono-chip text-paper-mute">
                    {metric.label.toUpperCase()}
                  </div>
                </motion.article>
              ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Monthly Trend ───────────────────────────────────────────────────────── */

function TrendSection({ trend }: { trend: ImpactData["monthlyTrend"] }) {
  const maxVal = Math.max(...trend.map((t) => t.total), 1);
  const total12mo = trend.reduce((sum, t) => sum + t.total, 0);

  return (
    <section className="relative bg-ink-1 py-20 md:py-28 border-y border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Monthly giving</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(1.8rem,3.5vw,3rem)] text-paper">
              Twelve months.<br />
              <span className="display-serif text-paper-dim">Of give-back.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 self-end text-right">
            <div className="mono-chip text-paper-faint mb-2">TRAILING 12 MONTHS</div>
            <div className="display text-[clamp(1.8rem,3vw,2.6rem)] text-amber tabular-nums leading-none">
              {fmtShort(total12mo)}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-ink border border-line rounded-sm p-7 lg:p-10"
        >
          <div className="flex items-end gap-2 sm:gap-3 justify-between" style={{ height: 240 }}>
            {trend.map((item, i) => {
              const heightPercent = (item.total / maxVal) * 100;
              return (
                <motion.div
                  key={i}
                  className="group flex flex-col items-center flex-1 max-w-20 h-full"
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  style={{ originY: 1 }}
                >
                  <div className="relative w-full flex-1 flex flex-col justify-end">
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-amber text-ink mono-chip px-2 py-[2px] rounded whitespace-nowrap transition-opacity">
                      {fmt(item.total)}
                    </div>
                    <div
                      className="w-full bg-amber/70 hover:bg-amber-bright rounded-t-[2px] transition-colors cursor-default"
                      style={{ height: `${Math.max(heightPercent, 2)}%`, minHeight: 4 }}
                    />
                  </div>
                  <p className="mt-3 mono-chip text-paper-faint whitespace-nowrap">
                    {item.label.split(" ")[0]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Merchant Spotlights ─────────────────────────────────────────────────── */

function SpotlightSection({ merchants }: { merchants: ImpactData["topMerchants"] }) {
  return (
    <section className="relative bg-ink py-20 md:py-28 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Merchant spotlight</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(1.8rem,3.5vw,3rem)] text-paper">
              Top givers<br />
              <span className="display-serif text-paper-dim">this cycle.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 self-end">
            <p className="text-[16px] text-paper-dim leading-relaxed">
              The merchants whose volume has driven the most give-back. Every
              account here chose their own cause.
            </p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden"
        >
          {merchants.map((merchant, i) => (
            <motion.article
              key={merchant.merchantId}
              variants={fadeUpVariants}
              className="bg-ink p-7 lg:p-9 hover:bg-ink-1 transition-colors"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="mono-chip text-paper-faint">{`0${i + 1}`.slice(-2)}</span>
                <span className="mono-chip text-amber truncate max-w-[60%] text-right">
                  → {merchant.charityName}
                </span>
              </div>

              <h3 className="display text-[clamp(1.1rem,1.6vw,1.45rem)] text-paper mb-5">
                {merchant.businessName}
              </h3>

              <div className="display text-[clamp(1.8rem,2.6vw,2.2rem)] text-amber tabular-nums leading-none">
                {fmt(merchant.totalDonated)}
              </div>
              <div className="mt-2 mono-chip text-paper-mute">
                ROUTED · ALL-TIME
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── CTA ─────────────────────────────────────────────────────────────────── */

function CTASection({ isEmpty }: { isEmpty: boolean }) {
  return (
    <section className="relative bg-ink py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(232, 169, 90, 0.10) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-10 bg-amber/60" aria-hidden />
            <span className="eyebrow text-amber">Add your name</span>
            <span className="h-px w-10 bg-amber/60" aria-hidden />
          </div>

          <h2 className="display text-[clamp(2rem,4.5vw,3.6rem)] text-paper">
            {isEmpty
              ? "The impact ledger "
              : "Your business "}
            <span className="display-serif amber-accent">
              {isEmpty ? "starts here." : "on this page."}
            </span>
          </h2>

          <p className="mt-8 text-[17px] text-paper-dim leading-relaxed">
            {isEmpty
              ? "We're building a network of merchants that give back with every transaction. Be among the first on this ledger."
              : "Join the merchants above. Send us your last statement and pick your cause — your line appears on this page the month we batch your first give-back."}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/merchant-fee-analysis"
              className="inline-flex items-center gap-3 rounded-full bg-amber text-ink px-7 py-4 text-[14px] font-semibold hover:bg-amber-bright transition-colors"
            >
              Send my last statement
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 rounded-full border border-paper/25 text-paper px-6 py-4 text-[14px] font-medium hover:bg-paper/5 hover:border-paper/50 transition-colors"
            >
              Talk to a human
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
