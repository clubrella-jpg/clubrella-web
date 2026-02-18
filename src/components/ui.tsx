import Link from "next/link";
import { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
      {children}
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-club-line bg-[rgba(121,255,182,0.08)] px-3 py-1 text-xs text-club-text">
      {children}
    </span>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition will-change-transform";
  const primary =
    "bg-club-neon text-[#052019] shadow-glow hover:shadow-glowStrong hover:brightness-110 active:scale-[0.98]";
  const ghost =
    "border border-club-line bg-[rgba(8,26,24,0.40)] text-club-text hover:bg-[rgba(8,26,24,0.65)]";
  return (
    <Link className={`${base} ${variant === "primary" ? primary : ghost}`} href={href}>
      {children}
    </Link>
  );
}

export function Card({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-club-line bg-club-card p-5 shadow-[0_0_0_1px_rgba(121,255,182,0.05)]">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-club-line bg-[rgba(121,255,182,0.08)]">
        {icon}
      </div>
      <div className="text-base font-semibold">{title}</div>
      <div className="mt-1 text-sm text-club-muted">{desc}</div>
    </div>
  );
}
