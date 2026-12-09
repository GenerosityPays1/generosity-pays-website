"use client";

import { useState, useRef, FormEvent, ChangeEvent, DragEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiCheck, HiExclamation, HiUpload, HiDocument } from "react-icons/hi";

const benefits = [
  "Line-by-line statement review",
  "Hidden fee identification",
  "Written proposal, not a sales call",
  "Give-back routing plan for your 501(c)(3)",
  "No obligation, no credit pull",
];

const flags = [
  "Non-qualified surcharges",
  "Tiered-pricing markups",
  "Monthly service fees",
  "PCI non-compliance fees",
  "Batch processing fees",
  "Hidden processor markups",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const listItem = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function MerchantFeeAnalysis() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    monthlyVolume: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = ".pdf,.png,.jpg,.doc,.docx";

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }

  function handleDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  }

  function removeFile() {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const body = new FormData();
      body.append("name", formData.name);
      body.append("business_name", formData.businessName);
      body.append("email", formData.email);
      body.append("phone", formData.phone);
      body.append("monthly_volume", formData.monthlyVolume);
      body.append("lead_type", "fee_analysis");
      body.append("page_source", window.location.pathname);
      if (file) body.append("statement", file);

      const res = await fetch("/api/leads", { method: "POST", body });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || data.message || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setFormData({ name: "", businessName: "", email: "", phone: "", monthlyVolume: "" });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const inputClasses =
    "w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-amber-dim focus:outline-none focus:ring-2 focus:ring-amber/30 transition-shadow";

  return (
    <>
      {/* ──────────────── DARK TOP STRIP ──────────────── */}
      <section className="relative bg-ink text-paper pt-28 md:pt-32 pb-16 md:pb-20 print:hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 15% 100%, rgba(232, 169, 90, 0.10) 0%, transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="eyebrow text-amber">Free statement analysis</span>
              <span className="h-px w-10 bg-amber/60" aria-hidden />
              <span className="mono-chip text-paper-mute">72-HOUR TURNAROUND</span>
            </div>
            <h1 className="display text-[clamp(2.2rem,5vw,4.4rem)] text-paper">
              Send us your statement.
              <br />
              <span className="display-serif amber-accent">We'll tell you what you're actually paying.</span>
            </h1>
            <p className="mt-6 text-[17px] text-paper-dim leading-relaxed max-w-2xl">
              Upload your last processor statement. We red-pen the line items — interchange, markups, downgrades,
              junk fees — and send back a plain-English written proposal. Not a sales call.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ──────────────── LIGHT SHEET BODY ──────────────── */}
      <section className="min-h-screen bg-warm pt-14 pb-24 print:pt-0 print:pb-0 text-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-14">
            {/* LEFT COLUMN - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                encType="multipart/form-data"
                className="rounded-lg bg-white border border-gray-200 p-7 sm:p-10 shadow-[0_30px_60px_-30px_rgba(10,9,6,0.15)]"
              >
                <div className="flex items-center gap-3 mb-7 pb-5 border-b border-gray-200">
                  <span className="mono-chip" style={{ color: "#A8893F" }}>STEP 01 · STATEMENT</span>
                  <span className="text-[11px] text-gray-400 tracking-wider">NO CREDIT PULL</span>
                </div>

                <input type="hidden" name="leadType" value="fee_analysis" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fee-name" className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                      Your name <span className="text-red-500">*</span>
                    </label>
                    <input id="fee-name" name="name" type="text" required value={formData.name} onChange={handleInputChange} placeholder="Full name" className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="fee-business" className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                      Business name <span className="text-red-500">*</span>
                    </label>
                    <input id="fee-business" name="businessName" type="text" required value={formData.businessName} onChange={handleInputChange} placeholder="Business DBA" className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="fee-email" className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input id="fee-email" name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="you@business.com" className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="fee-phone" className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input id="fee-phone" name="phone" type="tel" required value={formData.phone} onChange={handleInputChange} placeholder="(555) 123-4567" className={inputClasses} />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="fee-volume" className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                    Monthly card volume <span className="text-red-500">*</span>
                  </label>
                  <input id="fee-volume" name="monthlyVolume" type="number" required value={formData.monthlyVolume} onChange={handleInputChange} placeholder="e.g. 50000" className={inputClasses} />
                  <p className="mt-2 text-xs text-gray-400">
                    Approximate monthly volume processed. Used to size the right analysis.
                  </p>
                </div>

                {/* File Upload */}
                <div className="mt-7">
                  <label className="mb-2 block text-[11px] font-semibold text-gray-600 uppercase tracking-[0.18em]">
                    Upload processing statement <span className="text-gray-400 font-normal normal-case tracking-normal">(optional, but speeds up turnaround)</span>
                  </label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative cursor-pointer rounded-md border-2 border-dashed p-8 text-center transition-colors ${
                      isDragging
                        ? "border-amber-dim bg-amber-dim/5"
                        : file
                        ? "border-gray-400 bg-gray-50"
                        : "border-gray-300 hover:border-amber-dim/60 hover:bg-gray-50"
                    }`}
                    style={{ borderColor: isDragging ? "#B88744" : undefined }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={acceptedTypes}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {file ? (
                      <div className="flex flex-col items-center gap-2">
                        <HiDocument className="h-10 w-10" style={{ color: "#A8893F" }} />
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile();
                          }}
                          className="mt-1 text-xs font-medium text-red-500 hover:text-red-700 transition-colors uppercase tracking-wider"
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <HiUpload className="h-10 w-10 text-gray-400" />
                        <p className="text-sm font-medium text-gray-700">
                          Drag and drop your statement, or <span style={{ color: "#A8893F" }}>browse</span>
                        </p>
                        <p className="text-xs text-gray-400">PDF, PNG, JPG, DOC, or DOCX · up to 10 MB</p>
                      </div>
                    )}
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 w-full rounded-full px-6 py-4 text-[14px] font-semibold text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ background: "#E8A95A" }}
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting…
                    </span>
                  ) : (
                    "Send my statement"
                  )}
                </motion.button>

                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
                  >
                    ✓ Got it. Your statement is in. A written proposal lands in your inbox within 72 hours.
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    × {errorMessage}
                  </motion.div>
                )}

                {/* Privacy note */}
                <div className="mt-6 pt-5 border-t border-gray-200 flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#A8893F", marginTop: 3, flexShrink: 0 }} aria-hidden>
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <p className="text-[12.5px] text-gray-500 leading-relaxed">
                    Processor statements show merchant totals, not cardholder data. We don&apos;t collect card numbers, passwords, or banking details through this page.
                  </p>
                </div>
              </form>
            </motion.div>

            {/* RIGHT COLUMN - Benefits */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-2"
            >
              <div className="space-y-10 lg:sticky lg:top-24">
                <div>
                  <div className="mono-chip mb-5" style={{ color: "#A8893F" }}>
                    WHAT YOU GET
                  </div>
                  <motion.ul className="space-y-3" variants={staggerContainer} initial="hidden" animate="visible">
                    {benefits.map((benefit) => (
                      <motion.li key={benefit} variants={listItem} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(232,169,90,0.15)" }}>
                          <HiCheck className="h-4 w-4" style={{ color: "#A8893F" }} />
                        </span>
                        <span className="text-[15.5px] text-gray-700 leading-snug">{benefit}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                <div>
                  <div className="mono-chip mb-5" style={{ color: "#A8893F" }}>
                    WHAT WE LOOK FOR
                  </div>
                  <motion.ul className="space-y-3" variants={staggerContainer} initial="hidden" animate="visible">
                    {flags.map((flag) => (
                      <motion.li key={flag} variants={listItem} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100">
                          <HiExclamation className="h-4 w-4 text-amber-600" />
                        </span>
                        <span className="text-[15.5px] text-gray-700 leading-snug">{flag}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                <motion.div
                  custom={2}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className="rounded-md border-l-4 bg-white p-6 shadow-sm"
                  style={{ borderColor: "#E8A95A" }}
                >
                  <p className="mono-chip mb-2" style={{ color: "#A8893F" }}>
                    QUESTIONS?
                  </p>
                  <p className="mb-4 text-[15px] text-gray-700 leading-relaxed">
                    Call the number and a real person answers. Mon–Fri, 8–6 PT.
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="tel:+16613883658"
                      className="text-[16px] font-semibold text-gray-900 hover:text-gray-700 transition-colors"
                    >
                      (661) 388-3658
                    </a>
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold uppercase tracking-[0.18em] transition-colors"
                      style={{ color: "#A8893F" }}
                    >
                      Send a note instead →
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
