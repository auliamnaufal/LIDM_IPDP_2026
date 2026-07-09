"use client";

import { type MouseEvent, useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { BodyDiagram } from "@/components/wavemap/body-diagram";
import {
  WAVEMAP_VIEWBOX,
  type WavemapLeadId,
  type WavemapPoint,
  wavemapTargets
} from "@/content/wavemap";
import { mapPointerToViewBox, validateLeadPlacement } from "@/lib/wavemap";

const leads = Object.keys(wavemapTargets) as WavemapLeadId[];

export default function WaveMapPage() {
  const [activeLead, setActiveLead] = useState<WavemapLeadId>("RA");
  const [pendingPoint, setPendingPoint] = useState<WavemapPoint | null>(null);
  const [placements, setPlacements] = useState<Partial<Record<WavemapLeadId, WavemapPoint>>>({});
  const [message, setMessage] = useState("Pilih elektroda, lalu ketuk area anatomi yang sesuai.");
  const progress = Object.keys(placements).length;
  const target = wavemapTargets[activeLead];

  function selectLead(lead: WavemapLeadId) {
    setActiveLead(lead);
    setPendingPoint(null);
    setMessage(
      placements[lead]
        ? `${lead} sudah ditempatkan. Pilih elektroda lain atau ketuk ulang untuk berlatih.`
        : wavemapTargets[lead].hint
    );
  }

  function placeElectrode(event: MouseEvent<HTMLButtonElement>) {
    const point = mapPointerToViewBox(
      event,
      event.currentTarget.getBoundingClientRect(),
      WAVEMAP_VIEWBOX
    );
    setPendingPoint(point);
    setMessage(`Titik ${activeLead} dipilih. Tekan “Evaluasi penempatan” untuk memeriksa.`);
  }

  function evaluatePlacement() {
    if (!pendingPoint) {
      return;
    }

    const result = validateLeadPlacement({ leadId: activeLead, point: pendingPoint });
    setMessage(result.hint);

    if (!result.correct) {
      return;
    }

    const nextPlacements = { ...placements, [activeLead]: pendingPoint };
    const nextLead = leads.find((lead) => !nextPlacements[lead]);
    setPlacements(nextPlacements);
    setPendingPoint(null);

    if (nextLead) {
      setActiveLead(nextLead);
      setMessage(`${result.hint} Selanjutnya, tempatkan elektroda ${nextLead}.`);
    } else {
      setMessage("Semua 10 elektroda berhasil ditempatkan sesuai anatomi ECG 12-lead standar.");
    }
  }

  return (
    <MobileAppShell active="wavemap">
      <section className="flex min-h-full flex-col">
        <header className="border-b border-[rgba(13,43,92,0.1)] bg-white px-4 pb-3 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[1.16px] text-[#1b6bad]">
            WAVEMAP · Simulasi Penempatan Elektroda
          </p>
          <p className="mt-1 text-sm font-bold text-[#0d2b5c]">
            Tempatkan elektroda <span className="text-[#c11828]">{activeLead}</span>
          </p>
          <p className="mt-0.5 text-[11px] leading-4 text-[#5c7299]">{target.location}</p>
          <div className="mt-2 flex items-center gap-1">
            <span className="pr-1 text-[9px] font-semibold text-[#5c7299]">{progress}/10</span>
            {leads.map((lead) => (
              <span
                key={lead}
                className={`h-1 flex-1 rounded-full ${placements[lead] ? "bg-[#1b6bad]" : "bg-[#d4dee8]"}`}
              />
            ))}
          </div>
        </header>

        <section className="bg-[radial-gradient(circle_at_50%_30%,#ffffff_0%,#eef5fa_68%,#e3edf5_100%)] px-3 py-3">
          <button
            type="button"
            data-testid="body-diagram"
            aria-label={`Tempatkan elektroda ${activeLead} pada diagram tubuh`}
            className="mx-auto block aspect-[16/25] h-auto w-full max-w-[288px] cursor-crosshair rounded-[28px] outline-none ring-[#1b6bad] focus-visible:ring-2 focus-visible:ring-offset-2"
            onClick={placeElectrode}
          >
            <BodyDiagram activeLead={activeLead} pendingPoint={pendingPoint} placements={placements} />
          </button>
          <p
            className={`mx-auto mt-1 min-h-10 max-w-[330px] rounded-xl border px-3 py-2 text-center text-[10px] leading-4 ${
              message.includes("benar") || message.includes("berhasil")
                ? "border-[#a7d8c3] bg-[#edf9f4] text-[#176b4d]"
                : "border-[#d7e3ed] bg-white/80 text-[#4c6488]"
            }`}
            aria-live="polite"
          >
            {message}
          </p>
        </section>

        <section className="border-t border-[rgba(13,43,92,0.1)] bg-white px-3 py-2">
          <div className="flex justify-center gap-1.5">
            {leads.slice(0, 4).map((lead) => (
              <LeadButton
                key={lead}
                lead={lead}
                activeLead={activeLead}
                completed={Boolean(placements[lead])}
                onClick={() => selectLead(lead)}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-center gap-1.5">
            {leads.slice(4).map((lead) => (
              <LeadButton
                key={lead}
                lead={lead}
                activeLead={activeLead}
                completed={Boolean(placements[lead])}
                onClick={() => selectLead(lead)}
                compact
              />
            ))}
          </div>
        </section>

        <section className="border-t border-[rgba(13,43,92,0.1)] bg-white px-4 py-3">
          <button
            type="button"
            disabled={!pendingPoint}
            onClick={evaluatePlacement}
            className="h-11 w-full rounded-2xl bg-[#0d2b5c] text-sm font-semibold text-white transition-colors disabled:bg-[#9baabd]"
          >
            Evaluasi penempatan
          </button>
          <p className="mt-2 text-center text-[9px] text-[#6c7f9d]">
            Untuk simulasi edukasi saja. Bukan untuk diagnosis klinis.
          </p>
        </section>
      </section>
    </MobileAppShell>
  );
}

function LeadButton({
  lead,
  activeLead,
  completed,
  compact = false,
  onClick
}: {
  lead: WavemapLeadId;
  activeLead: WavemapLeadId;
  completed: boolean;
  compact?: boolean;
  onClick: () => void;
}) {
  const active = lead === activeLead;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={lead}
      className={`${compact ? "h-9 w-9" : "h-9 w-11"} rounded-xl border-2 text-[10px] font-bold transition-colors ${
        active
          ? "border-[#0d2b5c] bg-[#0d2b5c] text-white"
          : completed
            ? "border-[#1b6bad] bg-[#e9f3fb] text-[#1b6bad]"
            : "border-[#d4dee8] bg-white text-[#0d2b5c]"
      }`}
    >
      {lead}
    </button>
  );
}
