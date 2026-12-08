"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";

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
    <section
      id="contact"
      className="relative overflow-hidden bg-ink text-cream py-28 md:py-40"
    >
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Reveal className="text-[12px] text-cream/50 tracking-wide mb-5">
              Get in touch
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-cream text-[clamp(2rem,6vw,5rem)]">
                Let&apos;s look at your{" "}
                <span className="text-sage-light">processing together.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-cream/70 leading-relaxed max-w-md">
                Write us a note, call directly, or send your last statement and we&apos;ll
                write the first analysis. No sales script — just the person who&apos;d
                actually run your account.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left — direct contact */}
          <div className="lg:col-span-5">
            <Reveal variant="rule" className="bg-cream/15" />
            <div className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-6 py-8">
              <span className="text-[12px] text-cream/40 tracking-wide pt-2">Call</span>
              <a
                href="tel:+16613883658"
                data-cursor="Call"
                className="int-link text-2xl md:text-3xl font-semibold tracking-tight text-cream hover:text-sage-light transition-colors tabular-nums"
              >
                (661) 388-3658
              </a>
              <span className="text-[12px] text-cream/40 tracking-wide pt-2">Email</span>
              <a
                href="mailto:hello@generositypays.net"
                data-cursor="Email"
                className="int-link text-xl md:text-2xl font-semibold tracking-tight text-cream hover:text-sage-light transition-colors break-all"
              >
                hello@generositypays.net
              </a>
              <span className="text-[12px] text-cream/40 tracking-wide pt-2">
                Statement
              </span>
              <Link
                href="/merchant-fee-analysis"
                data-cursor="Read →"
                className="int-link inline-flex items-center gap-3 text-cream border-b border-gold pb-1 self-start hover:text-gold-light transition-colors"
              >
                Upload it for a free analysis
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
            </div>

            <p className="mt-10 text-sm text-cream/55 leading-relaxed max-w-md">
              Based in California. Serving small and mid-sized merchants nationwide.
            </p>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-8">
                <Field
                  label="Your name"
                  id="name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Jane Merchant"
                  autoComplete="name"
                  maxLength={200}
                  required
                />
                <Field
                  label="Email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="you@yourbusiness.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
                <div>
                  <label htmlFor="message" className="block text-[12px] text-cream/50 tracking-wide mb-3">
                    Tell us about your business
                  </label>
                  <textarea
                    id="message"
                    required
                    maxLength={5000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-b border-cream/20 py-3 text-lg text-cream placeholder-cream/30 outline-none focus:border-sage-light transition-colors resize-none"
                    placeholder="A sentence or two about what you sell, how you take payments today, and what you'd like us to look at."
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    data-cursor={status === "loading" ? undefined : "Send →"}
                    className="int-link inline-flex items-center justify-center gap-3 rounded-full bg-cream text-ink px-8 py-4 text-[14px] font-medium hover:bg-sage hover:text-cream transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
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
                  <div role="status" aria-live="polite" className="mt-2 border-t border-sage-light/40 pt-6">
                    <p className="text-xl font-semibold tracking-tight text-sage-light">
                      Got it — thank you. We&apos;ll be in touch shortly.
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <div role="alert" className="mt-2 border-t border-red-400/30 pt-6">
                    <p className="text-sm text-red-300">
                      {error} Or reach us directly at{" "}
                      <a href="tel:+16613883658" className="underline">
                        (661) 388-3658
                      </a>.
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

interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
  type?: string;
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  autoComplete,
  maxLength,
  required,
  type = "text",
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] text-cream/50 tracking-wide mb-3">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        required={required}
        className="w-full bg-transparent border-b border-cream/20 py-3 text-lg text-cream placeholder-cream/30 outline-none focus:border-sage-light transition-colors"
      />
    </div>
  );
}
