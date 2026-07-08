import { ButtonLink } from "@/components/shared/button-link";
import type { UserRole } from "@/lib/types";

type ModuleCardProps = {
  role: UserRole;
  moduleKey: string;
  title: string;
  description: string;
  status: string;
};

export function ModuleCard({
  role,
  moduleKey,
  title,
  description,
  status
}: ModuleCardProps) {
  const isActive = status === "active";

  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {isActive ? "Aktif" : "Preview"}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      {isActive ? (
        <ButtonLink href={`/prototype/${role}/${moduleKey}`} className="mt-6">
          Buka Modul
        </ButtonLink>
      ) : (
        <p className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-400">
          Akan hadir berikutnya
        </p>
      )}
    </article>
  );
}
