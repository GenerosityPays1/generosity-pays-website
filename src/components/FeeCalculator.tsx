"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  HiCreditCard,
  HiHeart,
  HiGlobeAlt,
  HiShieldCheck,
  HiSwitchHorizontal,
  HiEye,
  HiSupport,
} from "react-icons/hi";
import { IconType } from "react-icons";

interface MissionStep { icon: IconType; title: string; description: string; }

const missionSteps: MissionStep[] = [
  { icon: HiCreditCard, title: "You process payments",      description: "Run your business as usual with reliable, high-quality payment processing." },
  { icon: HiHeart,      title: "Every transaction gives back", description: "A portion of each transaction is automatically routed to charitable causes you pick." },
  { icon: HiGlobeAlt,   title: "Real causes benefit",         description: "Your everyday transactions create meaningful impact for communities in need." },
];

interface TrustPoint { icon: IconType; label: string; detail: string; }

const trustPoints: TrustPoint[] = [
  { icon: HiShieldCheck,       label: "PCI compliant",            detail: "Industry-standard security" },
  { icon: HiSwitchHorizontal,  label: "Zero-downtime transitions", detail: "Switch without missing a batch" },
  { icon: HiEye,               label: "Transparent pricing",       detail: "Interchange-plus, no markup games" },
  { icon: HiSupport,           label: "Dedicated account support", detail: "A real person, on the first ring" },
];

const cardNetworks = ["VISA", "MASTERCARD", "AMEX", "DISCOVER"];

export default function FeeCalculator() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative bg-ink text-paper py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16"
        >
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Mission in action</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4.2vw,3.6rem)] text-paper">
              Every swipe,<br />
              <span className="display-serif text-paper-dim">a line in the ledger.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[17px] text-paper-dim leading-relaxed max-w-lg">
              Every tap, every chip, every keyed transaction — routed through infrastructure that puts a share back into the causes that matter to you.
            </p>
          </div>
        </motion.div>

        {/* Mission flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden mb-20">
          {missionSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className="bg-ink p-8 lg:p-10 hover:bg-ink-1 transition-colors"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="display-serif text-[clamp(2.4rem,4vw,3.4rem)] text-amber leading-none">
                    {`0${index + 1}`.slice(-2)}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/10">
                    <Icon className="h-5 w-5 text-amber" />
                  </span>
                </div>
                <h3 className="display text-[clamp(1.15rem,1.6vw,1.45rem)] text-paper mb-3">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-paper-dim leading-relaxed">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-sm border border-line bg-ink-1 p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-line">
            <div>
              <div className="eyebrow text-amber mb-2">Trusted by operators</div>
              <h3 className="display text-[clamp(1.35rem,2vw,1.8rem)] text-paper">
                We accept what your customers carry.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-[11px] font-mono tracking-[0.18em] text-paper-dim">
              {cardNetworks.map((network, i) => (
                <span key={network} className="flex items-center gap-5">
                  <span>{network}</span>
                  {i < cardNetworks.length - 1 && (
                    <span aria-hidden className="h-3 w-px bg-paper/15" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line mt-8 border border-line rounded-sm overflow-hidden">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                  className="bg-ink-1 p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber/15">
                      <Icon className="h-3.5 w-3.5 text-amber" />
                    </span>
                    <span className="text-[14px] font-medium text-paper">{point.label}</span>
                  </div>
                  <p className="mono-chip text-paper-mute pl-10">{point.detail.toUpperCase()}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" as const }}
          className="mt-16 flex flex-wrap items-center justify-center gap-5"
        >
          <span className="mono-chip text-paper-mute">READY TO PROCESS WITH PURPOSE?</span>
          <Link
            href="/merchant-fee-analysis"
            className="inline-flex items-center gap-3 rounded-full bg-amber text-ink px-7 py-4 text-[14px] font-semibold hover:bg-amber-bright transition-colors"
          >
            Get your free analysis
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
