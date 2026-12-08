"use client";

interface Props {
  items: string[];
  variant?: "amber" | "paper" | "subtle";
  speed?: "normal" | "fast";
  reverse?: boolean;
  separator?: string;
  className?: string;
}

/**
 * MarqueeTicker — the infinite scrolling value-prop ribbon.
 * Reads as a single continuous strip; items are split with a diamond
 * separator by default. Pauses on hover. Respects reduced motion
 * (handled in globals.css — the animation freezes).
 */
export default function MarqueeTicker({
  items,
  variant = "amber",
  speed = "normal",
  reverse = false,
  separator = "✦",
  className = "",
}: Props) {
  const list = items.flatMap((item, i) => [
    <span
      key={`item-${i}`}
      className={`mono-chip ${
        variant === "amber"
          ? "text-amber"
          : variant === "paper"
          ? "text-paper"
          : "text-paper-mute"
      }`}
    >
      {item}
    </span>,
    <span
      key={`sep-${i}`}
      className="text-paper-faint mx-6"
      aria-hidden
    >
      {separator}
    </span>,
  ]);

  // Duplicate the list so the marquee can translate -50% seamlessly.
  const tapeClass = `marquee-track${speed === "fast" ? " marquee-track-fast" : ""}${
    reverse ? " marquee-track-reverse" : ""
  }`;

  return (
    <div
      className={`marquee-wrap relative overflow-hidden whitespace-nowrap ${className}`}
      aria-hidden
    >
      <div className={tapeClass}>
        <div className="flex items-center shrink-0 pr-12">{list}</div>
        <div className="flex items-center shrink-0 pr-12">{list}</div>
      </div>
    </div>
  );
}
