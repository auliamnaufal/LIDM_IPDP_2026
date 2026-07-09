import Link from "next/link";
import type { ReactNode } from "react";
import type { ModuleKey, UserRole } from "@/lib/types";
import { CardioIcon, type CardioIconName } from "@/components/mobile/icons";

const navItems: Array<{ key: ModuleKey | "home"; label: string; icon: CardioIconName }> = [
  { key: "home", label: "Home", icon: "dashboard" },
  { key: "waveread", label: "WAVEREAD", icon: "ecg" },
  { key: "wavemap", label: "WAVEMAP", icon: "leadMap" },
  { key: "wavepulse", label: "WAVEPULSE", icon: "heartPulse" },
  { key: "waveform", label: "WAVEFORM", icon: "videoCoach" }
];

type MobileAppShellProps = {
  children: ReactNode;
  role?: UserRole;
  active?: ModuleKey | "home";
  initials?: string;
  showHeader?: boolean;
  showNav?: boolean;
  centeredHeader?: boolean;
};

export function BrandMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  const dimensions = size === "lg" ? "h-20 w-20 text-3xl" : "h-7 w-7 text-sm";

  return (
    <div
      className={`${dimensions} flex shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_140deg,#0d2b5c,#1b6bad,#ffffff,#c11828,#0d2b5c)] p-[3px]`}
      aria-hidden="true"
    >
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-[#0d2b5c]">
        ♥
      </div>
    </div>
  );
}

export function MobileAppShell({
  children,
  role = "mahasiswa",
  active = "home",
  initials = role === "instruktur" ? "AF" : "RK",
  showHeader = true,
  showNav = true,
  centeredHeader = false
}: MobileAppShellProps) {
  return (
    <main className="min-h-screen bg-[#b8cad8] text-[#0d1b35]">
      <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col bg-[#f2f6fb] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
        {showHeader ? (
          <header className="flex h-14 shrink-0 items-center border-b border-[rgba(13,43,92,0.1)] bg-white px-4">
            <div className={`flex flex-1 items-center ${centeredHeader ? "justify-center" : ""}`}>
              <BrandMark />
              <p className="pl-2 font-serif text-sm font-bold tracking-[-0.35px] text-[#0d2b5c]">
                CARDIOVERSE
              </p>
            </div>
            {centeredHeader ? null : (
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0d2b5c] text-xs font-bold text-white">
                  {initials}
                </div>
                <Link href="/" aria-label="Logout" className="text-[#5c7299]">
                  <CardioIcon name="logout" className="h-4 w-4" />
                </Link>
              </div>
            )}
          </header>
        ) : null}
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {showNav ? <BottomNav role={role} active={active} /> : null}
      </div>
    </main>
  );
}

function BottomNav({ role, active }: { role: UserRole; active: ModuleKey | "home" }) {
  return (
    <nav className="grid h-16 shrink-0 grid-cols-5 border-t border-[rgba(13,43,92,0.1)] bg-white">
      {navItems.map((item) => {
        const href = item.key === "home" ? `/prototype/${role}` : `/prototype/${role}/${item.key}`;
        const isActive = active === item.key;

        return (
          <Link
            key={item.key}
            href={href}
            className="relative flex flex-col items-center justify-center gap-1 text-[8px] font-semibold tracking-[0.2px]"
          >
            <CardioIcon
              name={item.icon}
              className={`h-[18px] w-[18px] ${isActive ? "text-[#0d2b5c]" : "text-[#7a94b4]"}`}
            />
            {isActive ? (
              <span className="absolute top-[37px] h-1 w-1 rounded-full bg-[#c11828]" />
            ) : null}
            <span className={isActive ? "text-[#0d2b5c]" : "text-[#7a94b4]"}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
