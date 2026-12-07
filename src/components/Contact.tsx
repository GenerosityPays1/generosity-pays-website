"use client";

import { useState } from "react";
import Link from "next/link";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page_source: "home_contact" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send that just now.");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-cream py-28 md:py-36">
      {/* Soft gold wash bottom-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(55% 55% at 10% 100%, rgba(184,149,106,0.28) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-20 border-b border-cream/15">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold" />
              <span className="eyebrow text-cream/60">Get in touch</span>
            </div>
            <h2 className="font-display text-cream text-[clamp(2rem,5vw,4.5rem)] leading-[1.02] tracking-tight font-normal">
              Let&apos;s look at your{" "}
              <span className="font-display-italic text-gold-light">
                processing together.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-lg text-cream/70 leading-relaxed max-w-md">
              Write us a note, call directly, or send your last statement and
              we&apos;ll write the first analysis. No sales script — just the
              person who&apos;d actually run your account.
            </p>
          </div>
        </div>

        {/* Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 md:pt-20">
          {/* Direct contact — ledger */}
          <div className="lg:col-span-5">
            <div>
              <div className="grid grid-cols-[auto_1fr] gap-6 py-6 border-t border-cream/15">
                <span className="eyebrow text-cream/45 pt-2">Call</span>
                <a
                  href="tel:+16613883658"
                  className="font-display text-cream text-2xl md:text-3xl hover:text-gold-light transition-colors tabular"
                >
                  (661) 388-3658
                </a>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-6 py-6 border-t border-cream/15">
                <span className="eyebrow text-cream/45 pt-2">Email</span>
                <a
                  href="mailto:hello@generositypays.net"
                  className="font-display text-cream text-xl md:text-2xl hover:text-gold-light transition-colors break-all"
                >
                  hello@generositypays.net
                </a>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-6 py-6 border-t border-cream/15">
                <span className="eyebrow text-cream/45 pt-2">Statement</span>
                <Link
                  href="/merchant-fee-analysis"
                  className="group inline-flex items-center gap-3 text-cream border-b border-gold pb-1 self-start hover:text-gold-light transition-colors"
                >
                  Upload it for a free analysis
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

            <p className="mt-10 text-sm text-cream/55 leading-relaxed max-w-md">
              Based in California. Serving small and mid-sized merchants
              nationwide.
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-8">
                <div>
                  <label htmlFor="name" className="block eyebrow text-cream/55 mb-3">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={200}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b border-cream/20 py-3 text-lg text-cream placeholder-cream/30 outline-none focus:border-gold-light transition-colors"
                    placeholder="Jane Merchant"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block eyebrow text-cream/55 mb-3">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border-b border-cream/20 py-3 text-lg text-cream placeholder-cream/30 outline-none focus:border-gold-light transition-colors"
                    placeholder="you@yourbusiness.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block eyebrow text-cream/55 mb-3">
                    Tell us about your business
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={5000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-b border-cream/20 py-3 text-lg text-cream placeholder-cream/30 outline-none focus:border-gold-light transition-colors resize-none"
                    placeholder="A sentence or two about what you sell, how you take payments today, and what you'd like us to look at."
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-cream text-ink px-8 py-4 text-[14px] font-medium hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {status === "loading" ? "Sending…" : "Send message"}
                    {status !== "loading" && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden
                      >
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    )}
                  </button>
                  <p className="text-xs text-cream/55 leading-relaxed max-w-xs">
                    We read every message. Expect a reply within one business day.
                  </p>
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-2 border-t border-gold/40 pt-6"
                  >
                    <p className="font-display-italic text-xl text-gold-light">
                      Got it — thank you. We&apos;ll be in touch shortly.
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="mt-2 border-t border-red-400/30 pt-6"
                  >
                    <p className="text-sm text-red-300">
                      {error}{" "}
                      Or reach us directly at{" "}
                      <a href="tel:+16613883658" className="underline">
                        (661) 388-3658
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
