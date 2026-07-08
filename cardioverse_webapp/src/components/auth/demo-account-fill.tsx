type DemoAccountFillProps = {
  onFill: (email: string, password: string) => void;
};

export function DemoAccountFill({ onFill }: DemoAccountFillProps) {
  return (
    <div className="mt-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        Akses demo cepat
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
      <button
        type="button"
        className="rounded-full border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500"
        onClick={() => onFill("mahasiswa@cardioverse.id", "cardio123")}
      >
        Isi demo mahasiswa
      </button>
      <button
        type="button"
        className="rounded-full border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500"
        onClick={() => onFill("instruktur@cardioverse.id", "cardio123")}
      >
        Isi demo instruktur
      </button>
      </div>
    </div>
  );
}
