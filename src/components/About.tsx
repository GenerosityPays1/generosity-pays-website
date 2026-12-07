"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const values = [
  {
    num: "01",
    title: "Transparent",
    body: "Interchange-plus pricing you can audit, line by line. Every fee labeled in plain English. If we can't explain it, we don't charge it.",
  },
  {
    num: "02",
    title: "Personal",
    body: "The person who signs you up is the person who answers when you call. No overseas call centers. No AI gatekeepers. A phone, a name, a direct line.",
  },
  {
    num: "03",
    title: "Purposeful",
    body: "A give-back model written into every account. You pick the cause. We send the check.",
  },
];

export default function About() {
  return (
    <section id="story" className="bg-cream py-24 md:py-32 border-t border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow">Our story</span>
            </div>
            <h2 className="font-display text-ink text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight font-normal">
              Family-run on purpose,{" "}
              <span className="font-display-italic text-gold">
                not by accident.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-ink/70 leading-relaxed max-w-md">
              We started Generosity Pays because the industry we came from had
              lost the plot: hidden fees, anonymous support queues, zero
              connection to the people whose businesses it took money from.
            </p>
          </div>
        </div>

        {/* Narrative + photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-16 md:pt-20">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 text-lg md:text-xl text-ink/80 leading-relaxed"
            >
              <p>
                We sit down with you — in person when we can, on a call when we
                can&apos;t — and we actually learn your business. What you
                sell, how your counter runs, who&apos;s on the schedule
                Saturday night, where the money leaks.
              </p>
              <p className="text-ink">
                Then we build a solution that fits: the right hardware, the
                right rate, the right cause on the receipt. And when something
                breaks — on a Tuesday, on a holiday, during a rush — the
                person who set you up picks up the phone.
              </p>
              <p>
                That&apos;s the whole model. A family business, running the
                way a family business is supposed to run, in an industry that
                mostly forgot how.
              </p>
            </motion.div>

            {/* Values — tabular */}
            <div className="mt-16 border-t border-ink/10">
              {values.map((v) => (
                <div
                  key={v.num}
                  className="grid grid-cols-[auto_1fr] gap-6 md:gap-8 py-6 border-b border-ink/10"
                >
                  <span className="ledger-num tabular text-ink/40 text-sm pt-2">
                    {v.num}
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-8">
                    <h3 className="font-display text-ink text-xl tracking-tight">
                      {v.title}
                    </h3>
                    <p className="text-ink/70 leading-relaxed text-[15px]">
                      {v.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream-dark"
            >
              <Image
                src="/brand/team-couple.jpg"
                alt="Members of the Generosity Pays family team at a Relay For Life community event"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </motion.div>

            <div className="mt-5 flex items-baseline justify-between gap-4 text-sm text-ink/55">
              <span className="font-display-italic">
                At the booth, between swipes.
              </span>
              <span className="eyebrow tabular text-ink/40">
                Family-owned · California
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
