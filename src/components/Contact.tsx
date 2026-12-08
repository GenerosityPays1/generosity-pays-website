"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    businessName: "",
    message: "",
    phone: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not submit");
      setStatus("success");
      setForm({ name: "", email: "", businessName: "", message: "", phone: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section id="contact" className="relative bg-ink-1 text-paper py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT — pitch */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Get the analysis</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
            </div>
            <h2 className="display text-[clamp(2rem,4vw,3.4rem)] text-paper">
              Send a statement.<br />
              <span className="display-serif text-paper-dim">Get a written proposal in 72 hours.</span>
            </h2>
            <p className="mt-6 text-[17px] text-paper-dim leading-relaxed max-w-md">
              Drop a note and the processing volume you're doing. We'll reply with
              what you're actually paying — and whether we can beat it.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <span className="mono-chip text-paper-faint w-20">CALL</span>
                <a href="tel:+16613883658" className="text-paper text-[17px] font-medium hover:text-amber-bright transition-colors">
                  (661) 388-3658
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="mono-chip text-paper-faint w-20">EMAIL</span>
                <a href="mailto:hello@generositypays.com" className="text-paper text-[17px] font-medium hover:text-amber-bright transition-colors">
                  hello@generositypays.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="mono-chip text-paper-faint w-20">HOURS</span>
                <span className="text-paper-dim text-[15px]">Mon–Fri · 8 am – 6 pm PT</span>
              </div>
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-ink border border-line rounded-sm p-8 lg:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="mono-chip text-paper-faint block mb-2">YOUR NAME</label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border border-line text-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="businessName" className="mono-chip text-paper-faint block mb-2">BUSINESS</label>
                  <input
                    id="businessName"
                    name="businessName"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    className="w-full bg-transparent border border-line text-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="mono-chip text-paper-faint block mb-2">EMAIL</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border border-line text-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mono-chip text-paper-faint block mb-2">PHONE (OPTIONAL)</label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-transparent border border-line text-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mono-chip text-paper-faint block mb-2">
                  WHAT YOU'RE WORKING WITH
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Monthly processing volume, current processor, any sore spots on the statement."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border border-line text-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="pt-1 pb-1 flex items-start gap-3 border-t border-line">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber mt-[11px] shrink-0" aria-hidden>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p className="pt-[10px] text-[12.5px] text-paper-dim leading-relaxed">
                  Contact info only — we never ask for card numbers, bank details, or passwords through this site. Payment setup happens on your processor&apos;s own secure page, after we talk.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="mono-chip text-paper-mute">WE REPLY WITHIN ONE BUSINESS DAY</span>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-3 rounded-full bg-amber text-ink px-7 py-3.5 text-[13px] font-semibold hover:bg-amber-bright transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending…" : "Send"}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </button>
              </div>

              {status === "success" && (
                <p className="mono-chip text-approved pt-3 border-t border-line">
                  ✓ GOT IT. YOU&apos;LL HEAR BACK WITHIN ONE BUSINESS DAY.
                </p>
              )}
              {status === "error" && (
                <p className="mono-chip text-live pt-3 border-t border-line">
                  × {error || "COULDN'T SEND. TRY CALLING INSTEAD."}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
