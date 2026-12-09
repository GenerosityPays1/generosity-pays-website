"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import CountUp from "react-countup";
import { useInView as useInViewObserver } from "react-intersection-observer";
import {
  HiUserGroup,
  HiHeart,
  HiSparkles,
  HiLightningBolt,
  HiLocationMarker,
  HiGift,
  HiGlobeAlt,
} from "react-icons/hi";
import { IconType } from "react-icons";

/* ────────────────────────── Data ────────────────────────── */

interface SignatureElement { icon: IconType; title: string; description: string; }

const signatureElements: SignatureElement[] = [
  { icon: HiUserGroup,     title: "Celebrate survivors",   description: "Honor those who have battled cancer and celebrate their strength and courage." },
  { icon: HiHeart,         title: "Celebrate caregivers",  description: "Recognize the caregivers who provide unwavering love and support through treatment." },
  { icon: HiSparkles,      title: "Remember loved ones",   description: "The luminaria ceremony honors those we have lost and lights the way forward." },
  { icon: HiLightningBolt, title: "Fight back",             description: "Take action and commit to doing more to help end cancer for good." },
];

interface PartnershipCard { icon: IconType; title: string; description: string; }

const partnershipCards: PartnershipCard[] = [
  { icon: HiLocationMarker, title: "Visit our tent",         description: "Stop by the Generosity Pays tent to meet our team and learn about payment processing with purpose." },
  { icon: HiGift,           title: "Learn how giving works", description: "Discover how every transaction through Generosity Pays supports charitable causes at no additional cost to your business." },
  { icon: HiGlobeAlt,       title: "Join the mission",       description: "See how your business can turn everyday payments into meaningful impact for communities in need." },
];

interface Stat { value: number; suffix: string; label: string; }

const acsStats: Stat[] = [
  { value: 110, suffix: "+",  label: "Years fighting cancer" },
  { value: 31,  suffix: "",   label: "Countries worldwide" },
  { value: 1,   suffix: "M+", label: "Lives touched" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

/* ────────────────────────── Stat Counter ────────────────────────── */

function StatCounter({ stat, delay }: { stat: Stat; delay: number }) {
  const { ref, inView } = useInViewObserver({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="flex flex-col"
    >
      <div className="display text-[clamp(2.2rem,4vw,3.4rem)] text-paper tabular-nums leading-none">
        <span style={{ color: "#9B4DB0" }}>
          {inView ? <CountUp end={stat.value} duration={2.5} /> : "0"}
          <span>{stat.suffix}</span>
        </span>
      </div>
      <div className="mt-3 mono-chip text-paper-mute">{stat.label.toUpperCase()}</div>
    </motion.div>
  );
}

/* ────────────────────────── Volunteer Form ────────────────────────── */

const availabilityOptions = [
  { value: "",                 label: "Select your availability" },
  { value: "Full Day",         label: "Full Day" },
  { value: "Morning Shift",    label: "Morning Shift" },
  { value: "Afternoon Shift",  label: "Afternoon Shift" },
  { value: "Evening Shift",    label: "Evening Shift" },
  { value: "Flexible",         label: "Flexible" },
];

function VolunteerForm() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", availability: "", experience: "", notes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, page_source: window.location.pathname }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-sm border border-line bg-ink p-10 text-center min-h-[400px] flex flex-col items-center justify-center">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "rgba(155,77,176,0.2)" }}>
          <HiHeart className="h-7 w-7" style={{ color: "#9B4DB0" }} />
        </div>
        <h3 className="display text-[clamp(1.4rem,2.2vw,1.9rem)] text-paper mb-3">
          Thank you.
        </h3>
        <p className="max-w-sm text-[15px] text-paper-dim leading-relaxed">
          We&apos;ll be in touch with details about the event. We appreciate your time.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-transparent border border-line text-paper placeholder:text-paper-faint px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-line bg-ink p-7 sm:p-10 space-y-5"
    >
      <div className="flex items-center gap-3 mb-2 pb-5 border-b border-line">
        <span className="mono-chip" style={{ color: "#9B4DB0" }}>SIGN UP · RELAY FOR LIFE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="vol-name" className="mono-chip text-paper-faint block mb-2">
            FULL NAME *
          </label>
          <input id="vol-name" name="name" type="text" required maxLength={200} value={formData.name} onChange={handleChange} className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="vol-email" className="mono-chip text-paper-faint block mb-2">
            EMAIL *
          </label>
          <input id="vol-email" name="email" type="email" required maxLength={254} value={formData.email} onChange={handleChange} className={inputClass} placeholder="you@email.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="vol-phone" className="mono-chip text-paper-faint block mb-2">
            PHONE
          </label>
          <input id="vol-phone" name="phone" type="tel" maxLength={30} value={formData.phone} onChange={handleChange} className={inputClass} placeholder="(555) 123-4567" />
        </div>
        <div>
          <label htmlFor="vol-availability" className="mono-chip text-paper-faint block mb-2">
            AVAILABILITY
          </label>
          <select id="vol-availability" name="availability" value={formData.availability} onChange={handleChange} className={inputClass}>
            {availabilityOptions.map((opt) => (
              <option key={opt.value} value={opt.value} style={{ background: "#141210", color: "#F5F0E6" }}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vol-experience" className="mono-chip text-paper-faint block mb-2">
          EXPERIENCE / SKILLS
        </label>
        <textarea id="vol-experience" name="experience" rows={3} maxLength={1000} value={formData.experience} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Any relevant experience or skills..." />
      </div>

      <div>
        <label htmlFor="vol-notes" className="mono-chip text-paper-faint block mb-2">
          ADDITIONAL NOTES
        </label>
        <textarea id="vol-notes" name="notes" rows={3} maxLength={2000} value={formData.notes} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Anything else we should know..." />
      </div>

      {status === "error" && (
        <p className="mono-chip text-live pt-3 border-t border-line">× {errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-[14px] font-semibold text-paper transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: "#7B2D8E" }}
      >
        {status === "loading" ? (
          <span className="inline-flex items-center gap-2">
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Submitting…
          </span>
        ) : (
          "Sign up to volunteer"
        )}
      </button>
    </form>
  );
}

/* ====================================================================== */
/*  MAIN COMPONENT                                                        */
/* ====================================================================== */

export default function RelayForLife() {
  return (
    <div className="bg-ink text-paper">
      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Purple glow backdrops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 30%, rgba(123,45,142,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(155,77,176,0.15) 0%, transparent 60%), #0A0906",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 noise"
          aria-hidden
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
            <span className="eyebrow" style={{ color: "#9B4DB0" }}>In partnership with</span>
            <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
            <span className="mono-chip text-paper-mute">American Cancer Society</span>
          </motion.div>

          <motion.h1 variants={fadeUpVariants} className="display text-[clamp(2.6rem,6.5vw,6rem)] text-paper max-w-5xl">
            Relay For Life.
            <br />
            <span className="display-serif" style={{ color: "#9B4DB0" }}>Where every lap, every light, every life matters.</span>
          </motion.h1>

          <motion.p variants={fadeUpVariants} className="mt-8 max-w-2xl text-[17px] md:text-[19px] text-paper-dim leading-relaxed">
            Generosity Pays stands with the American Cancer Society. Visit our tent at the event, meet the family, and learn how payments can fund the cure.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#volunteer"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-[14px] font-semibold text-paper transition-colors"
              style={{ background: "#7B2D8E" }}
            >
              Sign up to volunteer
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="#about-acs"
              className="inline-flex items-center gap-3 rounded-full border border-paper/25 text-paper px-6 py-4 text-[14px] font-medium hover:bg-paper/5 hover:border-paper/50 transition-colors"
            >
              Why we partnered
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ─────────── Signature elements ─────────── */}
      <section className="relative bg-ink py-20 md:py-28 border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="eyebrow" style={{ color: "#9B4DB0" }}>The four moments</span>
                <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
              </div>
              <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
                What Relay<br />
                <span className="display-serif text-paper-dim">is built around.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 self-end">
              <p className="text-[17px] text-paper-dim leading-relaxed max-w-lg">
                Every Relay For Life event is anchored in four signature moments. Together they make the night.
              </p>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-sm overflow-hidden"
          >
            {signatureElements.map((el, i) => {
              const Icon = el.icon;
              return (
                <motion.article key={el.title} variants={fadeUpVariants} className="bg-ink p-7 lg:p-8 hover:bg-ink-1 transition-colors">
                  <div className="flex items-start justify-between mb-6">
                    <span className="mono-chip text-paper-faint">{`0${i + 1}`.slice(-2)}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: "rgba(155,77,176,0.15)" }}>
                      <Icon className="h-4.5 w-4.5" style={{ color: "#9B4DB0", width: 18, height: 18 }} />
                    </span>
                  </div>
                  <h3 className="display text-[clamp(1.1rem,1.5vw,1.35rem)] text-paper mb-3">
                    {el.title}
                  </h3>
                  <p className="text-[14.5px] text-paper-dim leading-relaxed">
                    {el.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────── About ACS ─────────── */}
      <section id="about-acs" className="relative bg-ink-1 py-20 md:py-28 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="eyebrow" style={{ color: "#9B4DB0" }}>About ACS</span>
                <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
              </div>
              <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
                A century of<br />
                <span className="display-serif text-paper-dim">fighting cancer.</span>
              </h2>
              <div className="mt-8 space-y-5 text-[16.5px] text-paper-dim leading-relaxed max-w-md">
                <p>
                  The American Cancer Society has been on the front lines for over 110 years — funding research, supporting patients, and advocating for policies that save lives.
                </p>
                <p className="text-paper">
                  Our Relay For Life team raises money to fund the work. Every dollar matters. Every lap counts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-3 gap-6 lg:gap-10 p-8 rounded-sm border border-line bg-ink">
                {acsStats.map((stat, i) => (
                  <StatCounter key={stat.label} stat={stat} delay={i * 0.15} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── Volunteer Section ─────────── */}
      <section id="volunteer" className="relative bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="eyebrow" style={{ color: "#9B4DB0" }}>Volunteer with us</span>
                <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
              </div>
              <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
                Help us run<br />
                <span className="display-serif text-paper-dim">the tent.</span>
              </h2>
              <p className="mt-6 text-[17px] text-paper-dim leading-relaxed max-w-md">
                We&apos;re looking for people to greet visitors, run activities, and keep the energy alive at the tent throughout the event. Sign up below and we&apos;ll follow up with details.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-[6px] w-[6px] rounded-full" style={{ background: "#9B4DB0" }} aria-hidden />
                  <span className="text-[15px] text-paper-dim">Full-day and shift volunteers both welcome</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-[6px] w-[6px] rounded-full" style={{ background: "#9B4DB0" }} aria-hidden />
                  <span className="text-[15px] text-paper-dim">No experience needed — we&apos;ll brief you on site</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-[6px] w-[6px] rounded-full" style={{ background: "#9B4DB0" }} aria-hidden />
                  <span className="text-[15px] text-paper-dim">T-shirt and food provided for every shift</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <VolunteerForm />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── Partnership cards ─────────── */}
      <section id="partnership" className="relative bg-ink-1 py-20 md:py-28 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="eyebrow" style={{ color: "#9B4DB0" }}>At the event</span>
                <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
              </div>
              <h2 className="display text-[clamp(2rem,4vw,3.5rem)] text-paper">
                Come find us<br />
                <span className="display-serif text-paper-dim">at the tent.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 self-end">
              <p className="text-[17px] text-paper-dim leading-relaxed max-w-lg">
                Three good reasons to stop by. Bring questions about your merchant processing, or just come say hi.
              </p>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden"
          >
            {partnershipCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.article key={card.title} variants={fadeUpVariants} className="bg-ink-1 p-8 lg:p-10 hover:bg-ink transition-colors">
                  <div className="flex items-start justify-between mb-7">
                    <span className="mono-chip text-paper-faint">{`0${i + 1}`.slice(-2)}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "rgba(155,77,176,0.15)" }}>
                      <Icon style={{ color: "#9B4DB0", width: 20, height: 20 }} />
                    </span>
                  </div>
                  <h3 className="display text-[clamp(1.15rem,1.6vw,1.45rem)] text-paper mb-4">
                    {card.title}
                  </h3>
                  <p className="text-[15px] text-paper-dim leading-relaxed">
                    {card.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────── Final CTA ─────────── */}
      <section className="relative bg-ink py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(123,45,142,0.18) 0%, transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
            <span className="eyebrow" style={{ color: "#9B4DB0" }}>Join us</span>
            <span className="h-px w-10" style={{ background: "rgba(155,77,176,0.6)" }} aria-hidden />
          </div>

          <h2 className="display text-[clamp(2rem,4.5vw,3.6rem)] text-paper">
            A walk.<br />
            <span className="display-serif" style={{ color: "#9B4DB0" }}>A night. A fight that continues.</span>
          </h2>

          <p className="mt-8 text-[17px] text-paper-dim leading-relaxed">
            Whether you walk, volunteer, or just stop by the tent — your presence funds the research that saves lives.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="#volunteer"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-[14px] font-semibold text-paper transition-colors"
              style={{ background: "#7B2D8E" }}
            >
              Sign up to volunteer
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 rounded-full border border-paper/25 text-paper px-6 py-4 text-[14px] font-medium hover:bg-paper/5 hover:border-paper/50 transition-colors"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
