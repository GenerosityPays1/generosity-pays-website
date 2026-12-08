"use client";

import { useEffect, useRef, ReactNode, ElementType } from "react";

interface Props {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  /** Delay in seconds before the reveal animation starts. */
  delay?: number;
  /** "rule" uses the hairline draw animation; default is opacity + translateY. */
  variant?: "default" | "rule";
}

export default function Reveal({
  as,
  children,
  className = "",
  delay = 0,
  variant = "default",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "-10% 0px -5% 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = (as ?? "div") as ElementType;
  const variantClass = variant === "rule" ? "rule rule-draw" : "will-reveal";
  const styleVar =
    variant === "rule"
      ? ({ ["--draw-delay" as string]: `${delay}s` } as React.CSSProperties)
      : ({ ["--reveal-delay" as string]: `${delay}s` } as React.CSSProperties);

  return (
    <Tag ref={ref} className={`${variantClass} ${className}`} style={styleVar}>
      {children}
    </Tag>
  );
}
