import type { ReactNode } from "react";

type HeroPanelProps = {
  eyebrow: string;
  title: string;
  supportingText: string;
  aside?: ReactNode;
};

export function HeroPanel({
  eyebrow,
  title,
  supportingText,
  aside
}: HeroPanelProps) {
  return (
    <div className="rounded-[36px] bg-slate-950 p-8 text-white">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-200">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
            {supportingText}
          </p>
        </div>
        {aside ? <div className="lg:text-right">{aside}</div> : null}
      </div>
    </div>
  );
}
