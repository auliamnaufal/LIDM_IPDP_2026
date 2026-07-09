type DemoAccountFillProps = {
  onFill: (email: string, password: string) => void;
};

export function DemoAccountFill({ onFill }: DemoAccountFillProps) {
  return (
    <div className="mt-6 border-t border-[rgba(13,43,92,0.1)] pt-5">
      <p className="text-center text-xs text-[#5c7299]">
        Akses demonstrasi
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
      <button
        type="button"
        className="rounded-2xl border border-[rgba(13,43,92,0.1)] px-3 py-2 text-xs font-medium text-[#5c7299]"
        onClick={() => onFill("mahasiswa@cardioverse.id", "cardio123")}
      >
        Mahasiswa
      </button>
      <button
        type="button"
        className="rounded-2xl border border-[rgba(13,43,92,0.1)] px-3 py-2 text-xs font-medium text-[#5c7299]"
        onClick={() => onFill("instruktur@cardioverse.id", "cardio123")}
      >
        Instruktur
      </button>
      </div>
    </div>
  );
}
