import { resolveWavereadMediaUrl, type WavereadCase } from "@/lib/waveread-api";

type EcgStripViewerProps = {
  caseItem?: WavereadCase | null;
};

export function EcgStripViewer({ caseItem }: EcgStripViewerProps) {
  const stripPath = caseItem?.rendered_paths.lead_ii_strip;
  const stripUrl = resolveWavereadMediaUrl(stripPath);

  return (
    <div
      data-testid="ecg-strip-viewer"
      className="mt-2 overflow-hidden rounded-2xl border border-[rgba(13,43,92,0.1)] bg-[#fffcf7]"
    >
      {caseItem && stripUrl ? (
        <img
          src={stripUrl}
          alt={`ECG strip for source record ${caseItem.source_record_id}`}
          className="h-48 w-full bg-white object-contain"
        />
      ) : (
        <div className="px-5 py-12 text-center text-sm leading-6 text-[#5c7299]">
          Rendered ECG strip is unavailable for this case.
        </div>
      )}
      <p className="border-t border-[rgba(13,43,92,0.08)] px-3 py-2 text-[10px] text-[#5c7299]">
        Rendered from the ingested PTB-XL/WFDB waveform record.
      </p>
    </div>
  );
}
