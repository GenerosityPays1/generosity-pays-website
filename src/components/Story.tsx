"use client";

import Image from "next/image";
import Link from "next/link";

const CAUSES = [
  "American Cancer Society",
  "Youth Empowerment programs",
  "Special Olympics",
  "Your chosen 501(c)(3)",
];

export default function Story() {
  return (
    <article className="relative bg-ink text-paper">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 md:pt-44 pb-20 md:pb-28 border-b border-line">
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-amber) 0%, transparent 70%)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="eyebrow text-amber">Our story</span>
            <span className="h-px w-10 bg-amber/60" aria-hidden />
          </div>
          <h1 className="display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] max-w-5xl">
            A family you can
            <br />
            <span className="amber-accent">reach on the phone.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-[18px] md:text-[20px] text-paper-dim leading-relaxed">
            Generosity Pays started because the merchant services industry had
            stopped acting like a service. We built something smaller, warmer,
            and answerable to the business on the other end of the phone.
          </p>
        </div>
      </section>

      {/* FIRST PHOTO — father & son at the tent */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="relative aspect-[16/10] md:aspect-[21/10] w-full overflow-hidden rounded-sm bg-ink-2">
            <Image
              src="/brand/team-father-son.jpg"
              alt="Father and son of Generosity Pays at the Relay For Life tent, Bakersfield, California"
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden />
          </div>
          <div className="mt-5 flex items-baseline justify-between text-[14px] text-paper-mute">
            <span>Father and son — Generosity Pays, est. California.</span>
            <span className="mono-chip text-paper-faint">RELAY FOR LIFE · BAKERSFIELD, CA</span>
          </div>
        </div>
      </section>

      {/* NARRATIVE I — Why we started */}
      <section className="py-20 md:py-28 bg-ink-1 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="mono-chip text-amber mb-4">WHY WE STARTED</div>
            <h2 className="display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.04] text-paper">
              The industry forgot the business on the{" "}
              <span className="display-serif text-paper-dim">other end.</span>
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] md:text-[19px] text-paper-dim leading-relaxed max-w-prose">
            <p>
              If you&apos;ve ever stared at a processing statement that charged
              you something called a &ldquo;non-qualified downgrade adjustment&rdquo;
              and felt vaguely robbed — this company is for you.
            </p>
            <p>
              We came up in merchant services and watched it turn into a factory:
              tiered pricing designed to be impossible to audit, fees buried behind
              acronyms, support routed overseas, relationships treated as noise.
              Your coffee shop doesn&apos;t owe your processor a PhD in card
              networks. But the model requires one.
            </p>
            <p className="text-paper">
              So we built something smaller. Interchange-plus pricing you can
              reconcile. A real person on every call. And a give-back model that
              comes out of our margin, not yours.
            </p>
          </div>
        </div>
      </section>

      {/* PAYMENTS WITH PURPOSE — split photo + causes */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-ink-2">
              <Image
                src="/brand/team-tent.jpg"
                alt="The Generosity Pays tent at Relay For Life — &lsquo;Payments with a Purpose&rsquo; printed across the canopy"
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden />
            </div>
            <p className="mt-5 text-[14px] text-paper-mute">The tent, in its natural habitat.</p>
          </div>

          <div className="lg:col-span-5">
            <div className="mono-chip text-amber mb-4">PAYMENTS WITH A PURPOSE</div>
            <h2 className="display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.08] text-paper">
              We take ten percent off the top of what we earn on your account —{" "}
              <span className="amber-accent">and we hand it to a cause.</span>
            </h2>
            <p className="mt-6 text-[17px] text-paper-dim leading-relaxed max-w-md">
              Not a round-up at checkout. Not a surcharge. A line in our own
              ledger that moves money toward the 501(c)(3) you pick, every
              month, automatically.
            </p>
            <ul className="mt-8 border-t border-line">
              {CAUSES.map((cause) => (
                <li
                  key={cause}
                  className="flex items-center justify-between py-4 border-b border-line text-[15px] text-paper"
                >
                  <span>{cause}</span>
                  <span className="mono-chip text-paper-faint">501(C)(3)</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* NARRATIVE II — How we operate */}
      <section className="py-20 md:py-28 bg-ink-1 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="mono-chip text-amber mb-4">HOW WE OPERATE</div>
            <h2 className="display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.04] text-paper">
              The person who sets you up is the person who{" "}
              <span className="display-serif text-paper-dim">picks up the phone.</span>
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] md:text-[19px] text-paper-dim leading-relaxed max-w-prose">
            <p>
              We sit down with you — in person when we can, on a call when we
              can&apos;t — and we actually learn your business. What you sell.
              How your counter runs. Who&apos;s on the schedule Saturday night.
              Where the money leaks.
            </p>
            <p>
              Then we build a solution that fits: the right hardware, the right
              rate, the right cause on the receipt. When a terminal acts up on
              a Tuesday — you call the person who set it up, not a menu tree.
            </p>
            <p className="text-paper">
              That&apos;s the whole model. A family business, running the way
              family businesses are supposed to run, in an industry that mostly
              forgot how.
            </p>
          </div>
        </div>
      </section>

      {/* AT THE BOOTH — couple photo + Relay link */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1 lg:pt-16">
            <div className="mono-chip text-amber mb-4">AT THE BOOTH</div>
            <p className="text-[18px] md:text-[20px] text-paper-dim leading-relaxed max-w-md">
              Every year, the family works a weekend at Relay For Life. We hand
              out wristbands, raffle tickets, and the occasional candy bar.
              It&apos;s how we met most of the people we now process for.
            </p>
            <Link
              href="/relay-for-life"
              className="mt-8 inline-flex items-center gap-2 text-amber hover:text-amber-bright transition-colors text-[14px] font-medium pb-1 border-b border-amber/50"
            >
              More about our Relay For Life work
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </Link>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-ink-2">
              <Image
                src="/brand/team-couple.jpg"
                alt="Two members of the Generosity Pays team at the Relay For Life booth, with the donation jar and QR code visible."
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden />
            </div>
            <p className="mt-5 text-[14px] text-paper-mute">The booth gets the real stories.</p>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative py-24 md:py-32 bg-ink-1 border-t border-line overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(232, 169, 90, 0.15) 0%, transparent 60%)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <h2 className="display text-[clamp(1.75rem,4vw,3.5rem)] max-w-2xl leading-[1.05] text-paper">
              Want to see what this looks like{" "}
              <span className="amber-accent">on your account?</span>
            </h2>
            <Link
              href="/merchant-fee-analysis"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-amber text-ink px-7 py-4 text-[14px] font-semibold hover:bg-amber-bright transition-colors shrink-0"
            >
              Send us your last statement
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
