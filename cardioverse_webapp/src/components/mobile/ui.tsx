import type { ReactNode } from "react";

export function Eyebrow({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "white" }) {
  return (
    <p
      className={`text-[11px] font-semibold uppercase leading-[16.5px] tracking-[1.16px] ${
        tone === "white" ? "text-white/70" : "text-[#1b6bad]"
      }`}
    >
      {children}
    </p>
  );
}

export function Card({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white ${className}`}>
      {children}
    </section>
  );
}

export function ProgressBar({
  value,
  tone = "blue"
}: {
  value: number;
  tone?: "blue" | "red" | "amber";
}) {
  const color = tone === "red" ? "bg-[#c11828]" : tone === "amber" ? "bg-[#f59e0b]" : "bg-[#1b6bad]";

  return (
    <div className="h-1.5 rounded-full bg-[#e6eef8]">
      <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function SegmentedControl<T extends string>({
  items,
  value,
  onChange
}: {
  items: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex h-10 gap-1 rounded-2xl bg-[#edf2f8] p-1">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={`min-w-0 flex-1 rounded-xl text-xs font-semibold ${
            value === item.value
              ? "bg-white text-[#0d2b5c] shadow-[0_1px_1.5px_rgba(13,43,92,0.15)]"
              : "text-[#5c7299]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
