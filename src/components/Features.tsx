"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    name: "Card processing",
    body: "Interchange-plus pricing for in-person, online, and keyed transactions. All four major networks, next-day funding standard.",
    items: ["Interchange-plus", "Next-day funding", "No long-term contract"],
  },
  {
    num: "02",
    name: "POS systems & terminals",
    body: "Countertop, tablet, and mobile hardware we program and ship to you — matched to how your business actually runs the counter.",
    items: ["Clover & Dejavoo", "Tablet POS", "Hardware financing"],
  },
  {
    num: "03",
    name: "Online & mobile checkout",
    body: "Hosted payment pages, virtual terminal, mobile card readers, and recurring billing — one account, every checkout.",
    items: ["Virtual terminal", "E-commerce gateways", "Mobile readers"],
  },
  {
    num: "04",
    name: "Merchant consultations",
    body: "A real person reads your statement, walks you through the fees your current processor buried, and lays out exactly what to do about it.",
    items: ["Line-by-line review", "Fee audit", "Switch plan"],
  },
  {
    num: "05",
    name: "Website design",
    body: "Clean, fast websites with payments and ordering wired in. Built by us, hosted by us, maintained by us — no handoff circus.",
    items: ["Design & build", "Payments integrated", "Hosting & care"],
  },
  {
    num: "06",
    name: "The Give-Back Program",
    body: "A portion of our monthly margin on your account is routed to the cause of your choice. Built into every account at no extra cost.",
    items: ["American Cancer Society", "Youth Empowerment", "Your 501(c)(3)"],
  },
];

export default function Features() {
  return (
    <section id="services" className="bg-cream py-24 md:py-32 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow">What we do</span>
            </div>
            <h2 className="font-display text-ink text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight font-normal">
              Six services,{" "}
              <span className="font-display-italic text-gold">one account manager.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-ink/70 leading-relaxed max-w-md">
              The person who writes your proposal is the same person who
              programs your terminal, trains your team, and answers the phone
              on a Tuesday night. No handoffs.
            </p>
          </div>
        </div>

        {/* Ledger rows */}
        <ul>
          {services.map((service, i) => (
            <motion.li
              key={service.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 border-b border-ink/10 hover:bg-cream-soft/60 transition-colors duration-300"
            >
              <div className="col-span-12 md:col-span-1">
                <span className="ledger-num text-ink/40 tabular text-base">
                  {service.num}
                </span>
              </div>

              <div className="col-span-12 md:col-span-4">
                <h3 className="font-display text-ink text-2xl md:text-[28px] leading-tight tracking-tight">
                  {service.name}
                </h3>
              </div>

              <div className="col-span-12 md:col-span-4">
                <p className="text-ink/75 text-[16px] leading-relaxed">
                  {service.body}
                </p>
              </div>

              <div className="col-span-12 md:col-span-3">
                <ul className="space-y-1.5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-2 text-[13px] text-ink/60"
                    >
                      <span
                        aria-hidden
                        className="h-px w-3 bg-gold shrink-0 translate-y-[-3px]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
