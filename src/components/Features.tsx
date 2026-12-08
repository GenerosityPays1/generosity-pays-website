"use client";

import { useState } from "react";
import Reveal from "./Reveal";

interface Service {
  name: string;
  tagline: string;
  body: string;
  detail: string[];
}

const services: Service[] = [
  {
    name: "Card processing",
    tagline: "Interchange-plus, next-day funding.",
    body: "In-person, online, and keyed transactions on one account. Every fee readable, every network cost printed on your statement.",
    detail: ["Interchange-plus pricing", "Next-day funding", "No long-term contract"],
  },
  {
    name: "POS systems & terminals",
    tagline: "Countertop, tablet, mobile.",
    body: "Hardware we program and ship to you, matched to how your counter actually runs. Not a pre-boxed bundle.",
    detail: ["Clover & Dejavoo", "Tablet POS", "Hardware financing"],
  },
  {
    name: "Online & mobile checkout",
    tagline: "One account, every checkout.",
    body: "Hosted payment pages, virtual terminal, mobile readers, recurring billing — all on one statement, one point of contact.",
    detail: ["Virtual terminal", "E-commerce gateways", "Mobile readers"],
  },
  {
    name: "Merchant consultations",
    tagline: "A real person reads your statement.",
    body: "No sales script. We walk you through the fees your current processor buried and lay out exactly what to do.",
    detail: ["Line-by-line review", "Fee audit", "Switch plan"],
  },
  {
    name: "Website design",
    tagline: "Built here, hosted here, cared for here.",
    body: "Clean, fast websites with payments and ordering wired in. One team designs, builds, and maintains it — no handoff circus.",
    detail: ["Design & build", "Payments integrated", "Hosting & care"],
  },
  {
    name: "Give-back routing",
    tagline: "A line item on our side, not yours.",
    body: "A portion of our monthly margin on your account is routed to the 501(c)(3) you choose. Printed on your statement, every month.",
    detail: ["American Cancer Society", "Youth Empowerment", "Your 501(c)(3)"],
  },
];

export default function Features() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative bg-cream py-28 md:py-40 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Head — just the label and a plain line of copy. No eyebrow. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
              What we do
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(2rem,6vw,5rem)]">
                Six things.{" "}
                <span className="text-ink/35">That&apos;s the whole list.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-ink/70 leading-relaxed max-w-md">
                The person who writes your proposal is the same person who programs your
                terminal, trains your team, and answers at 8pm when something feels off.
                No handoffs.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Hover-reveal rows */}
        <Reveal variant="rule" />
        <ul>
          {services.map((service, i) => {
            const isActive = active === i;
            return (
              <li
                key={service.name}
                className={`group relative border-b border-ink/10 transition-colors duration-500 ${
                  isActive ? "bg-cream-soft" : ""
                }`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive((cur) => (cur === i ? null : cur))}
              >
                <div
                  className="grid grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 transition-transform duration-500"
                  style={{ transform: isActive ? "translateX(8px)" : "translateX(0)" }}
                >
                  <div className="col-span-12 md:col-span-5">
                    <h3 className="text-2xl md:text-[30px] font-semibold tracking-tight text-ink leading-tight">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-ink/50">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="col-span-12 md:col-span-7 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-start">
                    <p className="text-ink/75 leading-relaxed text-[16px] max-w-prose">
                      {service.body}
                    </p>

                    {/* Detail chips revealed on hover */}
                    <ul
                      className={`flex flex-col md:items-end gap-1.5 text-[12px] text-ink/60 transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0 md:opacity-30"
                      }`}
                    >
                      {service.detail.map((d) => (
                        <li key={d} className="whitespace-nowrap">
                          <span className="text-ink/30">— </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Hover line — a gold rule that peels in from the left */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-[2px] bg-gold origin-top transition-transform duration-500"
                  style={{
                    transform: isActive ? "scaleY(1)" : "scaleY(0)",
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
