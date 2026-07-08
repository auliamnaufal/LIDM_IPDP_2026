type EcgStripSvgProps = {
  points: Array<{ x: number; y: number }>;
};

export function EcgStripSvg({ points }: EcgStripSvgProps) {
  const path = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <svg
      data-testid="ecg-strip-svg"
      viewBox="0 0 320 120"
      className="mt-4 h-44 w-full rounded-2xl bg-slate-950"
      fill="none"
    >
      <polyline points={path} stroke="#38bdf8" strokeWidth="3" />
    </svg>
  );
}
