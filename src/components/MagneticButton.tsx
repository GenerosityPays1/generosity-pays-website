"use client";

import Link from "next/link";
import {
  MouseEvent as ReactMouseEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface Props {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  label?: string; // cursor label when hovered
  className?: string;
  /** Pull distance in px — how far the content shifts toward the cursor. */
  pull?: number;
  /** Activation radius in px — inside this distance from the center the pull fires. */
  radius?: number;
}

/**
 * A pill button (or link) that subtly pulls toward the cursor within
 * a small activation radius, then springs back on leave. Honors
 * prefers-reduced-motion by disabling the pull entirely.
 */
export default function MagneticButton({
  href,
  children,
  variant = "primary",
  label,
  className = "",
  pull = 10,
  radius = 90,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduceMotion(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const handleMove = useCallback(
    (e: ReactMouseEvent<HTMLAnchorElement>) => {
      if (reduceMotion) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        el.style.transform = "translate3d(0, 0, 0)";
        return;
      }
      const falloff = 1 - dist / radius;
      const tx = (dx / radius) * pull * falloff;
      const ty = (dy / radius) * pull * falloff;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    },
    [pull, radius, reduceMotion]
  );

  const reset = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
    setActive(false);
  }, []);

  const base =
    "relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[14px] font-medium transition-[background,color,box-shadow] duration-300 will-change-transform";
  const variants = {
    primary:
      "bg-ink text-cream hover:bg-sage hover:text-cream",
    ghost:
      "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  } as const;

  return (
    <Link
      ref={ref}
      href={href}
      data-cursor={label ?? undefined}
      className={`${base} ${variants[variant]} ${className}`}
      style={{
        transition:
          "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease, color 0.3s ease",
      }}
      onMouseEnter={() => setActive(true)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      <span
        className={`inline-flex items-center gap-3 transition-transform duration-500 ${
          active ? "translate-x-[-2px]" : ""
        }`}
      >
        {children}
      </span>
    </Link>
  );
}
