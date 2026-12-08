"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <article className="relative bg-cream text-ink">
      {/* Hero — type only */}
      <section className="pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <Reveal className="text-[12px] text-ink/50 tracking-wide mb-5">
            Our story
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="display text-ink text-[clamp(2.5rem,7vw,6.5rem)] max-w-5xl">
              A family you can{" "}
              <span className="text-ink/35">reach on the phone.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 max-w-2xl">
            <p className="text-lg md:text-xl text-ink/70 leading-relaxed">
              Generosity Pays started because the merchant services industry had
              stopped acting like a service. We built something smaller, warmer, and
              answerable to the business on the other end of the phone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* First photo — father & son at the tent */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <Reveal className="relative aspect-[16/10] md:aspect-[21/10] w-full overflow-hidden rounded-sm bg-cream-dark">
            <Image
              src="/brand/team-father-son.jpg"
              alt="Father and son of Generosity Pays at the Relay For Life tent, Bakersfield, California"
              fill
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-5 flex items-baseline justify-between text-sm text-ink/55">
            <span>Father and son — Generosity Pays, est. California.</span>
            <span className="text-[12px] tracking-wide text-ink/40">
              Relay For Life · Bakersfield, CA
            </span>
          </Reveal>
        </div>
      </section>

      {/* Narrative block I */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-4">
              Why we started
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.04]">
                The industry forgot the business on the other end.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] md:text-[19px] text-ink/80 leading-relaxed max-w-prose">
            <Reveal delay={0.15}>
              <p>
                If you&apos;ve ever stared at a processing statement that charged
                you something called a &ldquo;non-qualified downgrade adjustment&rdquo;
                and felt vaguely robbed — this company is for you.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p>
                We came up in merchant services and watched it turn into a factory:
                tiered pricing designed to be impossible to audit, fees buried behind
                acronyms, support routed overseas, relationships treated as noise.
                Your coffee shop doesn&apos;t owe your processor a PhD in card
                networks. But the model requires one.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <p className="text-ink">
                So we built something smaller. Interchange-plus pricing you can
                reconcile. A real person on every call. And a give-back model that
                comes out of our margin, not yours.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Second photo — the tent + tagline */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream-dark">
              <Image
                src="/brand/team-tent.jpg"
                alt="The Generosity Pays tent at Relay For Life — &lsquo;Payments with a Purpose&rsquo; printed across the canopy"
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.1} className="mt-5 text-sm text-ink/55">
              The tent, in its natural habitat.
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-4">
              Payments with a Purpose
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.08]">
                We take ten percent off the top of what we earn on your account —{" "}
                <span className="text-sage">and we hand it to a cause.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-[17px] text-ink/70 leading-relaxed max-w-md">
                Not a round-up at checkout. Not a surcharge. A line in our own
                ledger that moves money toward the 501(c)(3) you pick, every
                month, automatically.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <ul className="mt-8 border-t border-ink/10">
                {[
                  "American Cancer Society",
                  "Youth Empowerment programs",
                  "Special Olympics",
                  "Your chosen 501(c)(3)",
                ].map((cause) => (
                  <li
                    key={cause}
                    className="flex items-center justify-between py-3 border-b border-ink/10 text-[15px] text-ink/80"
                  >
                    {cause}
                    <span className="text-[11px] tracking-[0.18em] uppercase text-ink/35">
                      501(c)(3)
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative block II */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-4">
              How we operate
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-ink text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.04]">
                The person who sets you up is the person who picks up the phone.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] md:text-[19px] text-ink/80 leading-relaxed max-w-prose">
            <Reveal delay={0.15}>
              <p>
                We sit down with you — in person when we can, on a call when we
                can&apos;t — and we actually learn your business. What you sell.
                How your counter runs. Who&apos;s on the schedule Saturday night.
                Where the money leaks.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p>
                Then we build a solution that fits: the right hardware, the right
                rate, the right cause on the receipt. When a terminal acts up on
                a Tuesday — you call the person who set it up, not a menu tree.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <p className="text-ink">
                That&apos;s the whole model. A family business, running the way
                family businesses are supposed to run, in an industry that mostly
                forgot how.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Third photo — couple at the booth */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1 lg:pt-16">
            <Reveal className="text-[12px] text-ink/50 tracking-wide mb-4">
              At the booth
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[18px] md:text-[20px] text-ink/80 leading-relaxed max-w-md">
                Every year, the family works a weekend at Relay For Life. We hand
                out wristbands, raffle tickets, and the occasional candy bar.
                It&apos;s how we met most of the people we now process for.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Link
                href="/relay-for-life"
                data-cursor="Read →"
                className="int-link inline-flex items-center gap-3 text-ink pb-1 border-b border-gold hover:text-gold-dark transition-colors"
              >
                More about our Relay For Life work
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

          <div className="lg:col-span-7 order-1 lg:order-2">
            <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream-dark">
              <Image
                src="/brand/team-couple.jpg"
                alt="Two members of the Generosity Pays team at the Relay For Life booth, with the donation jar and QR code visible."
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.1} className="mt-5 text-sm text-ink/55">
              The booth gets the real stories.
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-28 md:pb-40">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <Reveal className="rule" />
          <Reveal
            delay={0.1}
            className="pt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <h2 className="display text-ink text-[clamp(1.75rem,4vw,3.5rem)] max-w-2xl leading-[1.05]">
              Want to see what this looks like{" "}
              <span className="text-ink/35">on your account?</span>
            </h2>
            <Link
              href="/merchant-fee-analysis"
              data-cursor="Read →"
              className="int-link inline-flex items-center justify-center gap-3 rounded-full bg-ink text-cream px-7 py-4 text-[14px] font-medium hover:bg-sage transition-colors duration-300"
            >
              Send us your last statement
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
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
    </article>
  );
}
