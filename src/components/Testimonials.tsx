"use client";

const QUOTES = [
  {
    quote:
      "They knocked $340 off my monthly processing and set up a cause donation to my daughter's dance team. First time a merchant rep ever remembered my kid's name.",
    name: "Isabel R.",
    role: "Café owner · Visalia",
    stat: "$340",
    statLabel: "cut from monthly fees",
  },
  {
    quote:
      "I'd been with the same processor for six years. Jonathan showed me on paper where the junk fees were. New system was live in three days. Phone still gets picked up.",
    name: "Marcus O.",
    role: "Boutique owner · Fresno",
    stat: "3 days",
    statLabel: "to new POS live",
  },
  {
    quote:
      "The give-back is the part my customers talk about. 'That coffee shop donates to Special Olympics.' It's become part of who we are.",
    name: "Dana L.",
    role: "Coffee roaster · Bakersfield",
    stat: "10%",
    statLabel: "every month to her cause",
  },
];

export default function Testimonials() {
  return (
    <section id="trust" className="relative bg-ink text-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Merchant voices</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4.2vw,3.6rem)] text-paper">
              In their own<br />
              <span className="display-serif text-paper-dim">words.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[17px] text-paper-dim leading-relaxed max-w-lg">
              Three operators from the Central Valley who moved to us in the last
              twelve months. We share identifying details with permission only.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {QUOTES.map((q, i) => (
            <article key={i} className="bg-ink p-8 lg:p-10 flex flex-col">
              <div className="display text-[clamp(1.6rem,2.6vw,2.2rem)] text-amber tabular-nums leading-none mb-6">
                {q.stat}
              </div>
              <div className="mono-chip text-paper-faint mb-6">{q.statLabel}</div>
              <blockquote className="text-[15.5px] text-paper leading-relaxed mb-8 flex-1">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <div className="pt-5 border-t border-line">
                <div className="text-paper text-[14.5px] font-medium">{q.name}</div>
                <div className="mono-chip text-paper-mute mt-1">{q.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
