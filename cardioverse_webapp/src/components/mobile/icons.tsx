import type { SVGProps } from "react";

export type CardioIconName =
  | "arrowRight"
  | "dashboard"
  | "ecg"
  | "flame"
  | "heartPulse"
  | "leadMap"
  | "logout"
  | "trendUp"
  | "videoCoach"
  | "warning";

type CardioIconProps = SVGProps<SVGSVGElement> & {
  name: CardioIconName;
};

export function CardioIcon({ name, className = "h-5 w-5", ...props }: CardioIconProps) {
  const commonProps = {
    "aria-hidden": true,
    className,
    "data-cardio-icon": name,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 2,
    viewBox: "0 0 24 24",
    ...props
  };

  switch (name) {
    case "arrowRight":
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "dashboard":
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="6" height="7" rx="1.5" />
          <rect x="14" y="4" width="6" height="4" rx="1.5" />
          <rect x="4" y="15" width="6" height="5" rx="1.5" />
          <rect x="14" y="12" width="6" height="8" rx="1.5" />
        </svg>
      );
    case "ecg":
      return (
        <svg {...commonProps}>
          <path d="M3 12h4l2-5 4 10 2-5h6" />
          <path d="M4 19h16" opacity="0.35" />
          <path d="M4 5h16" opacity="0.35" />
        </svg>
      );
    case "flame":
      return (
        <svg {...commonProps}>
          <path d="M12 22c4.2-1.4 6-4.1 6-7.1 0-3.1-2-5.4-4.4-7.4-.4 2.3-1.4 3.7-3.1 4.8.2-2.7-.8-5.1-3.1-7.3C6 7.7 5 10.7 5 14.2 5 18.3 7.8 21.1 12 22Z" />
        </svg>
      );
    case "heartPulse":
      return (
        <svg {...commonProps}>
          <path d="M12 20s-7-4.3-8.7-8.6C2.2 8.4 3.8 5 7.1 5c1.9 0 3.2 1 4.9 2.8C13.7 6 15 5 16.9 5c3.3 0 4.9 3.4 3.8 6.4C19 15.7 12 20 12 20Z" />
          <path d="M4 13h4l1.2-2.5 2.4 5 1.7-3.5H20" />
        </svg>
      );
    case "leadMap":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7" r="3" />
          <path d="M8 21v-5.5a4 4 0 0 1 8 0V21" />
          <path d="M5 12h4" />
          <path d="M15 12h4" />
          <path d="M7 18h10" />
        </svg>
      );
    case "logout":
      return (
        <svg {...commonProps}>
          <path d="M10 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4" />
          <path d="M14 16l4-4-4-4" />
          <path d="M18 12H9" />
        </svg>
      );
    case "trendUp":
      return (
        <svg {...commonProps}>
          <path d="m4 16 5-5 4 4 7-8" />
          <path d="M15 7h5v5" />
        </svg>
      );
    case "videoCoach":
      return (
        <svg {...commonProps}>
          <rect x="4" y="6" width="11" height="12" rx="2" />
          <path d="m15 10 5-3v10l-5-3" />
          <path d="M8 10h3" />
          <path d="M8 14h2" />
        </svg>
      );
    case "warning":
      return (
        <svg {...commonProps}>
          <path d="M12 4 3 20h18L12 4Z" />
          <path d="M12 9v5" />
          <path d="M12 17h.01" />
        </svg>
      );
  }
}
