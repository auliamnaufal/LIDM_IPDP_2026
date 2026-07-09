"use client";

import { useRef, useState } from "react";
import { resolveWavereadMediaUrl, type WavereadCase } from "@/lib/waveread-api";

type EcgStripViewerProps = {
  caseItem?: WavereadCase | null;
};

export function EcgStripViewer({ caseItem }: EcgStripViewerProps) {
  const [zoom, setZoom] = useState(100);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripPath = caseItem?.rendered_paths.lead_ii_strip;
  const stripUrl = resolveWavereadMediaUrl(stripPath);

  function changeZoom(delta: number) {
    setZoom((current) => Math.min(300, Math.max(100, current + delta)));
  }

  function resetZoom() {
    setZoom(100);
    if (viewportRef.current) {
      viewportRef.current.scrollLeft = 0;
      viewportRef.current.scrollTop = 0;
    }
  }

  return (
    <div
      data-testid="ecg-strip-viewer"
      className="mt-2 overflow-hidden rounded-2xl border border-[rgba(13,43,92,0.1)] bg-[#fffcf7]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(13,43,92,0.08)] bg-white px-3 py-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[1px] text-[#1b6bad]">
            Navigasi strip
          </p>
          <p className="text-[10px] text-[#5c7299]">
            Perbesar lalu geser untuk melihat detail.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Perkecil EKG"
            disabled={zoom === 100}
            onClick={() => changeZoom(-25)}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#c8d8e8] bg-white text-base font-semibold text-[#0d2b5c] disabled:opacity-35"
          >
            −
          </button>
          <span className="min-w-11 text-center text-xs font-semibold tabular-nums text-[#0d2b5c]">
            {zoom}%
          </span>
          <button
            type="button"
            aria-label="Perbesar EKG"
            disabled={zoom === 300}
            onClick={() => changeZoom(25)}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#c8d8e8] bg-white text-base font-semibold text-[#0d2b5c] disabled:opacity-35"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Reset zoom EKG"
            onClick={resetZoom}
            className="h-8 rounded-xl bg-[#edf7ff] px-2.5 text-[10px] font-semibold text-[#1b6bad]"
          >
            Reset
          </button>
        </div>
      </div>
      {caseItem && stripUrl ? (
        <div
          ref={viewportRef}
          data-testid="ecg-scroll-viewport"
          className="h-64 overflow-auto bg-white overscroll-contain"
        >
          <img
            data-testid="ecg-strip-image"
            src={stripUrl}
            alt={`Strip EKG untuk rekam sumber ${caseItem.source_record_id}`}
            className="block h-auto max-w-none"
            style={{ width: `${zoom * 2}%` }}
          />
        </div>
      ) : (
        <div className="px-5 py-12 text-center text-sm leading-6 text-[#5c7299]">
          Strip EKG hasil render tidak tersedia untuk kasus ini.
        </div>
      )}
      <p className="border-t border-[rgba(13,43,92,0.08)] px-3 py-2 text-[10px] text-[#5c7299]">
        Dirender dari rekam gelombang PTB-XL/WFDB yang telah di-ingest.
      </p>
    </div>
  );
}
