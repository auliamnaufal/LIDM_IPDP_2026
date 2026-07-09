"use client";

import { useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { validateLeadPlacement } from "@/lib/wavemap";

const leads = ["RA", "LA", "RL", "LL", "V1", "V2", "V3", "V4", "V5", "V6"] as const;

export default function WaveMapPage() {
  const [activeLead, setActiveLead] = useState<(typeof leads)[number]>("RA");
  const [placed, setPlaced] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("Pilih lead, lalu ketuk area anatomi yang sesuai.");

  return (
    <MobileAppShell active="wavemap">
      <section className="flex h-full flex-col">
        <header className="border-b border-[rgba(13,43,92,0.1)] px-4 pb-3 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[1.16px] text-[#1b6bad]">
            WAVEMAP · Simulasi Penempatan Lead
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#0d2b5c]">
            Tempatkan: <span className="text-[#c11828]">{activeLead}</span>
            <span className="pl-1 text-xs font-normal text-[#5c7299]">— Pergelangan tangan kanan</span>
          </p>
          <div className="mt-2 flex items-center gap-1">
            <span className="pr-1 text-[9px] text-[#5c7299]">{progress}/10</span>
            {leads.map((lead, index) => (
              <span
                key={lead}
                className={`h-1 flex-1 rounded-full ${index < progress ? "bg-[#1b6bad]" : "bg-[#d4dee8]"}`}
              />
            ))}
          </div>
        </header>

        <button
          type="button"
          data-testid="body-diagram"
          className="flex min-h-[430px] flex-1 items-center justify-center py-2"
          onClick={() => {
            const result = validateLeadPlacement({ leadId: activeLead, point: { x: 38, y: 208 } });
            setPlaced(true);
            setProgress((current) => Math.max(current, 1));
            setMessage(result.hint);
          }}
        >
          <BodyDiagram activeLead={activeLead} placed={placed} />
        </button>

        <section className="border-t border-[rgba(13,43,92,0.1)] px-3 py-2">
          <p className="sr-only" aria-live="polite">{message}</p>
          <div className="flex justify-center gap-1.5">
            {leads.slice(0, 4).map((lead) => (
              <LeadButton key={lead} lead={lead} activeLead={activeLead} onClick={() => setActiveLead(lead)} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-center gap-1.5">
            {leads.slice(4).map((lead) => (
              <LeadButton key={lead} lead={lead} activeLead={activeLead} onClick={() => setActiveLead(lead)} compact />
            ))}
          </div>
        </section>

        <section className="border-t border-[rgba(13,43,92,0.1)] px-4 py-3">
          <button
            type="button"
            disabled={!placed}
            className="h-11 w-full rounded-2xl bg-[#0d2b5c] text-sm font-semibold text-white disabled:bg-[#9baabd]"
          >
            Evaluasi Penempatan
          </button>
        </section>
      </section>
    </MobileAppShell>
  );
}

function LeadButton({
  lead,
  activeLead,
  compact = false,
  onClick
}: {
  lead: (typeof leads)[number];
  activeLead: (typeof leads)[number];
  compact?: boolean;
  onClick: () => void;
}) {
  const active = lead === activeLead;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${compact ? "h-9 w-9" : "h-9 w-11"} rounded-xl border-2 text-[10px] font-bold ${
        active ? "border-[#0d2b5c] bg-[#0d2b5c] text-white" : "border-[#d4dee8] bg-white text-[#0d2b5c]"
      }`}
    >
      {lead}
    </button>
  );
}

function BodyDiagram({ activeLead, placed }: { activeLead: string; placed: boolean }) {
  return (
    <svg viewBox="0 0 230 395" className="h-[395px] w-[230px]" aria-label="body lead placement diagram">
      <ellipse cx="115" cy="24" rx="20" ry="22" fill="#e4eef7" stroke="#9ab1ca" />
      <path d="M108 46h14v14h-14z" fill="#e4eef7" stroke="#9ab1ca" />
      <path d="M75 62q40-10 80 0l15 38 6 96-32 12H86l-32-12 6-96z" fill="#e4eef7" stroke="#9ab1ca" />
      <path d="M60 82 45 118l-8 76 10 24 14-4 7-92 8-35zM170 82l15 36 8 76-10 24-14-4-7-92-8-35z" fill="#e4eef7" stroke="#9ab1ca" />
      <path d="M86 208 75 378h14l23-170zM144 208l23 170h14l-11-170z" fill="#e4eef7" stroke="#9ab1ca" />
      <line x1="115" y1="64" x2="115" y2="200" stroke="#9ab1ca" strokeDasharray="4 4" opacity=".35" />
      <line x1="82" y1="136" x2="148" y2="136" stroke="#9ab1ca" strokeDasharray="4 4" opacity=".25" />
      <text x="118" y="198" fontSize="6" fill="#8aa1bd">Sternum</text>
      <text x="144" y="78" fontSize="5" fill="#8aa1bd">MCL</text>
      {placed ? (
        <g>
          <circle cx="45" cy="150" r="11" fill="#c11828" opacity=".12" stroke="#c11828" strokeDasharray="4 3" />
          <text x="38" y="153" fontSize="8" fill="#c11828" fontWeight="700">{activeLead}</text>
        </g>
      ) : (
        <circle cx="45" cy="150" r="11" fill="none" stroke="#c11828" strokeDasharray="4 3" opacity=".35" />
      )}
    </svg>
  );
}
