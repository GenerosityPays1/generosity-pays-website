"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small ink ring that follows the pointer with easing, morphs
 * to a labelled chip when the pointer is over an element marked
 * `.int-link` or `data-cursor="<label>"`. Invisible on touch
 * devices and when prefers-reduced-motion is reduce.
 *
 * Mount once at the root; this component attaches global listeners.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "linked" | "press">("default");

  useEffect(() => {
    // Respect touch + reduced motion
    const mql = window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)");
    if (mql.matches) return;

    document.body.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let dx = -100;
    let dy = -100;
    let raf = 0;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const tick = () => {
      // Dot follows closely (snappy)
      dx += (x - dx) * 0.4;
      dy += (y - dy) * 0.4;
      // Ring trails with easing
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) setVisible(true);

      // Detect interactive region by walking ancestors looking for
      // an .int-link / data-cursor / standard tags.
      const target = e.target as HTMLElement | null;
      const linked = target?.closest<HTMLElement>(
        "a, button, .int-link, [data-cursor], label, input[type='submit']"
      );
      if (linked) {
        const custom = linked.getAttribute("data-cursor");
        setLabel(custom && custom.length ? custom : null);
        setVariant("linked");
      } else {
        setLabel(null);
        setVariant("default");
      }
    };

    const onDown = () => setVariant((v) => (v === "default" ? "press" : v));
    const onUp = () => setVariant("default");
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseenter", onEnter);
      document.body.classList.remove("has-cursor");
    };
  }, [visible]);

  return (
    <div className="cursor-host pointer-events-none fixed inset-0 z-[100]" aria-hidden>
      {/* Tiny ink dot — snappy follower */}
      <div
        ref={dotRef}
        style={{ opacity: visible ? 1 : 0 }}
        className="absolute left-0 top-0 -ml-[2px] -mt-[2px] h-[4px] w-[4px] rounded-full bg-ink transition-opacity duration-200"
      />

      {/* Ring — eased follower that morphs state */}
      <div
        ref={ringRef}
        style={{ opacity: visible ? 1 : 0 }}
        className="absolute left-0 top-0 transition-opacity duration-200"
      >
        <div
          className={[
            "relative flex items-center justify-center rounded-full border transition-all duration-300 ease-out",
            variant === "linked"
              ? label
                ? "h-9 min-w-[80px] px-4 bg-ink text-cream border-ink text-[11px] tracking-[0.18em] uppercase -translate-x-1/2 -translate-y-1/2"
                : "h-10 w-10 bg-ink/0 border-ink -translate-x-1/2 -translate-y-1/2 scale-150"
              : variant === "press"
              ? "h-6 w-6 bg-ink border-ink -translate-x-1/2 -translate-y-1/2 scale-90"
              : "h-8 w-8 bg-transparent border-ink/40 -translate-x-1/2 -translate-y-1/2",
          ].join(" ")}
        >
          {label && variant === "linked" ? (
            <span className="font-medium whitespace-nowrap">{label}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
