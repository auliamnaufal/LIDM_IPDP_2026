import {
  WAVEMAP_VIEWBOX,
  type WavemapLeadId,
  type WavemapPoint
} from "@/content/wavemap";

type BodyDiagramProps = {
  activeLead: WavemapLeadId;
  pendingPoint: WavemapPoint | null;
  placements: Partial<Record<WavemapLeadId, WavemapPoint>>;
};

export function BodyDiagram({
  activeLead,
  pendingPoint,
  placements
}: BodyDiagramProps) {
  return (
    <svg
      viewBox={`0 0 ${WAVEMAP_VIEWBOX.width} ${WAVEMAP_VIEWBOX.height}`}
      className="h-full w-full"
      aria-label="Diagram anatomi penempatan elektroda ECG"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="wavemap-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fbfe" />
          <stop offset="1" stopColor="#dce9f4" />
        </linearGradient>
        <filter id="wavemap-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor="#0d2b5c" floodOpacity=".12" />
        </filter>
      </defs>

      <g fill="#5c7299" fontSize="8" fontWeight="700" letterSpacing=".8">
        <text x="28" y="30">KANAN PASIEN</text>
        <text x="234" y="30">KIRI PASIEN</text>
      </g>

      <g filter="url(#wavemap-shadow)" fill="url(#wavemap-body)" stroke="#8da9c2" strokeWidth="1.4">
        <ellipse cx="160" cy="43" rx="25" ry="31" />
        <path d="M146 70h28l4 20h-36z" />
        <path d="M143 83c-19 2-39 6-53 17-9 21-6 50 4 80l16 96c14 15 86 15 100 0l16-96c10-30 13-59 4-80-14-11-34-15-53-17-2 10-9 17-17 17s-15-7-17-17z" />
        <path d="M91 101c-17 12-23 35-27 62L47 250c-3 15 4 28 16 30 12 1 20-8 22-22l14-79c7-33 8-61-8-78z" />
        <path d="M229 101c17 12 23 35 27 62l17 87c3 15-4 28-16 30-12 1-20-8-22-22l-14-79c-7-33-8-61 8-78z" />
        <ellipse cx="58" cy="285" rx="12" ry="17" />
        <ellipse cx="262" cy="285" rx="12" ry="17" />
        <path d="M111 273c-2 54 4 128 9 193 1 15 9 23 20 21 8-2 12-9 13-20l7-174 7 174c1 11 5 18 13 20 11 2 19-6 20-21 5-65 11-139 9-193-24 10-74 10-98 0z" />
        <path d="M118 468c-2 8-5 14-9 19-2 4 1 8 6 8h27c5 0 8-4 7-9l-4-17z" />
        <path d="M202 468c2 8 5 14 9 19 2 4-1 8-6 8h-27c-5 0-8-4-7-9l4-17z" />
      </g>

      <g fill="none" stroke="#7695b2" strokeLinecap="round">
        <path d="M118 112q20-15 42 0M202 112q-20-15-42 0" strokeWidth="1.3" />
        <path d="M160 108v101" strokeWidth="1.4" />
        <path d="M123 132q37 13 74 0M118 151q42 15 84 0M116 171q44 16 88 0M115 192q45 16 90 0M118 213q42 14 84 0" opacity=".34" />
        <path d="M193 116v112" strokeDasharray="3 4" opacity=".45" />
        <path d="M211 121v108" strokeDasharray="3 4" opacity=".4" />
        <path d="M225 125v105" strokeDasharray="3 4" opacity=".35" />
      </g>

      <g fill="#5c7299" fontSize="7">
        <text x="164" y="123">sternum</text>
        <text x="96" y="168">ICS 4</text>
        <text x="96" y="190">ICS 5</text>
      </g>

      {Object.entries(placements).map(([lead, point]) => (
        <g key={lead} aria-label={`${lead} ditempatkan`}>
          <circle cx={point.x} cy={point.y} r="11" fill="#0d2b5c" stroke="white" strokeWidth="2.5" />
          <text x={point.x} y={point.y + 3} textAnchor="middle" fontSize="8" fill="white" fontWeight="800">
            {lead}
          </text>
        </g>
      ))}

      {pendingPoint ? (
        <g>
          <circle
            cx={pendingPoint.x}
            cy={pendingPoint.y}
            r="14"
            fill="#c11828"
            fillOpacity=".15"
            stroke="#c11828"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx={pendingPoint.x} cy={pendingPoint.y} r="9" fill="#c11828" />
          <text
            x={pendingPoint.x}
            y={pendingPoint.y + 3}
            textAnchor="middle"
            fontSize="7"
            fill="white"
            fontWeight="800"
          >
            {activeLead}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
