"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const mechanic = [
  {
    num: "01",
    head: "You process payments.",
    body: "Same card networks, same next-day deposits. The terminal on your counter doesn't change.",
  },
  {
    num: "02",
    head: "We take our usual margin.",
    body: "Interchange-plus, printed in plain English on your statement each month.",
  },
  {
    num: "03",
    head: "A portion of that margin goes to your cause.",
    body: "Pulled from what we earn — not added to your rate. Monthly, in writing.",
  },
];

const causes = [
  {
    name: "American Cancer Society",
    note: "Our Relay For Life team, year in and year out.",
  },
  {
    name: "Youth Empowerment",
    note: "Mentoring, education, and opportunity programs.",
  },
  {
    name: "Special Olympics",
    note: "Athletes with intellectual disabilities, nationwide.",
  },
  {
    name: "Your chosen 501(c)(3)",
    note: "Already supporting someone? We route to them instead.",
  },
];

export default function GiveBack() {
  return (
    <section
      id="give-back"
      className="relative overflow-hidden bg-ink text-cream py-28 md:py-36"
    >
      {/* Soft gold radial — barely there */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 10%, rgba(184,149,106,0.22) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-cream/15">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow text-cream/60">The Give-Back Program</span>
            </div>
            <h2 className="font-display text-cream font-normal leading-[1.02] tracking-tight text-[clamp(2rem,5vw,4.5rem)]">
              A piece of every transaction,{" "}
              <span className="font-display-italic text-gold-light">
                going somewhere that matters.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-cream/70 leading-relaxed max-w-md">
              It&apos;s not a round-up at checkout. It&apos;s not a surcharge. It&apos;s a
              line item on our side of the ledger — drawn from the margin we
              earn on your account each month.
            </p>
          </div>
        </div>

        {/* Photo + mechanic grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-16 md:pt-20">
          {/* Photo */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-sm"
            >
              <Image
                src="/brand/team-tent.jpg"
                alt="The Generosity Pays tent at Relay For Life — &lsquo;Payments with a Purpose&rsquo; printed across the canopy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            {/* Caption */}
            <div className="mt-5 flex items-baseline justify-between gap-4 text-sm text-cream/55">
              <span className="font-display-italic">
                Relay For Life · Bakersfield, CA
              </span>
              <span className="eyebrow tabular text-cream/40">
                2025 — ongoing
              </span>
            </div>
          </div>

          {/* Mechanic */}
          <div className="lg:col-span-6">
            <ol className="space-y-0">
              {mechanic.map((item, i) => (
                <motion.li
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-[auto_1fr] gap-6 py-6 border-b border-cream/10"
                >
                  <span className="ledger-num tabular text-sm text-gold-light pt-2">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-cream text-xl md:text-2xl leading-tight tracking-tight">
                      {item.head}
                    </h3>
                    <p className="mt-2 text-cream/65 leading-relaxed text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Causes strip */}
            <div className="mt-12">
              <p className="eyebrow text-cream/55 mb-5">Partner causes</p>
              <ul>
                {causes.map((cause) => (
                  <li
                    key={cause.name}
                    className="grid grid-cols-[1fr_auto] gap-6 py-4 border-b border-cream/10"
                  >
                    <div>
                      <p className="font-display text-cream text-lg leading-tight">
                        {cause.name}
                      </p>
                      <p className="mt-1 text-sm text-cream/55 leading-relaxed">
                        {cause.note}
                      </p>
                    </div>
                    <span className="eyebrow tabular text-cream/35 self-start pt-1 whitespace-nowrap">
                      501(c)(3)
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Link
                href="/relay-for-life"
                className="group inline-flex items-center gap-3 text-cream border-b border-gold pb-1 hover:text-gold-light transition-colors duration-300"
              >
                See our Relay For Life work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
