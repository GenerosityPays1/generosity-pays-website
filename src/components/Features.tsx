"use client";

type Service = {
  id: string;
  title: string;
  copy: string;
  detail: string;
  stat: string;
  statLabel: string;
};

const SERVICES: Service[] = [
  {
    id: "card",
    title: "Card processing",
    copy: "Transparent interchange-plus pricing. You see our markup. On the statement, not behind it.",
    detail: "Visa · Mastercard · Amex · Discover · Contactless · EMV · Keyed",
    stat: "0.3%",
    statLabel: "typical markup over interchange",
  },
  {
    id: "pos",
    title: "POS systems & terminals",
    copy: "Countertop, handheld, or full dual-screen setups — matched to the counter you actually run.",
    detail: "Clover · SkyTab · Dejavoo · Shift4 · Square — whatever fits",
    stat: "24 hr",
    statLabel: "installs available in-state",
  },
  {
    id: "online",
    title: "Online & mobile checkout",
    copy: "Hosted pages, invoicing, and an online ordering flow for the restaurant side of the house.",
    detail: "Hosted carts · PCI compliant · Invoicing · QR pay",
    stat: "3-click",
    statLabel: "checkout for return customers",
  },
  {
    id: "consult",
    title: "Statement review",
    copy: "Send us the last processor statement you got. We mark up what you were really paying.",
    detail: "Red-pen annotation · Interchange breakdown · Downgrade audit",
    stat: "72 hr",
    statLabel: "written proposal turnaround",
  },
  {
    id: "web",
    title: "Website design",
    copy: "We build the ordering page, the booking page, or the whole site — on the house for processing clients.",
    detail: "Next.js · Shopify · Squarespace handoff · Hosted & maintained",
    stat: "Free",
    statLabel: "for active merchant accounts",
  },
  {
    id: "give",
    title: "Give-back routing",
    copy: "We take 10% off the top of what we earn on your account and route it to the 501(c)(3) you pick.",
    detail: "Monthly disbursements · Receipt-ready · Causes you choose",
    stat: "10%",
    statLabel: "of our margin, not yours",
  },
];

export default function Features() {
  return (
    <section
      id="services"
      className="relative bg-ink text-paper py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 lg:mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">What we do</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4.5vw,4rem)] text-paper">
              Six things.<br />
              <span className="display-serif text-paper-dim">That's the whole list.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[17px] md:text-[18px] text-paper-dim leading-relaxed max-w-lg">
              The services most merchant companies bury in a brochure.
              Here they are, with the numbers, on one page.
            </p>
          </div>
        </div>

        {/* Services grid — dense */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              className="group relative bg-ink p-7 lg:p-9 hover:bg-ink-1 transition-colors duration-300"
            >
              {/* Big stat */}
              <div className="flex items-baseline justify-between mb-5">
                <div className="mono-chip text-paper-faint">{`0${SERVICES.indexOf(s) + 1}`.slice(-2)}</div>
                <div className="text-right">
                  <div className="display text-[clamp(1.8rem,2.8vw,2.4rem)] text-amber tabular-nums leading-none">
                    {s.stat}
                  </div>
                </div>
              </div>

              <h3 className="display text-[clamp(1.25rem,1.6vw,1.6rem)] text-paper mb-3">
                {s.title}
              </h3>
              <p className="text-[15px] text-paper-dim leading-relaxed mb-5">
                {s.copy}
              </p>

              <div className="mono-chip text-paper-mute mb-2">
                {s.statLabel}
              </div>
              <div className="pt-4 border-t border-line text-[12px] font-mono text-paper-faint leading-relaxed">
                {s.detail}
              </div>

              {/* Hover corner glyph */}
              <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber" aria-hidden>
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
