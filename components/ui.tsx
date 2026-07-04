import type { ReactNode } from "react";

/** Uppercase red section eyebrow. `tone="soft"` for dark sections. */
export function Eyebrow({
  children,
  tone = "red",
  className = "",
}: {
  children: ReactNode;
  tone?: "red" | "soft";
  className?: string;
}) {
  return (
    <span
      className={`font-heading text-[13px] font-semibold uppercase tracking-[0.16em] ${
        tone === "soft" ? "text-brand-soft" : "text-brand"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/** Section h2 with the shared type scale. */
export function H2({
  children,
  dark = false,
  balance = true,
}: {
  children: ReactNode;
  dark?: boolean;
  balance?: boolean;
}) {
  return (
    <h2
      className={`m-0 font-heading text-[clamp(30px,3.6vw,42px)] font-[650] leading-[1.12] tracking-[-0.02em] ${
        balance ? "text-balance" : ""
      } ${dark ? "text-white" : "text-navy"}`}
    >
      {children}
    </h2>
  );
}
