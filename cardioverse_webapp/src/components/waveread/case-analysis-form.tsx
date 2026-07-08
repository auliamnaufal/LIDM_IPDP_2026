export function CaseAnalysisForm() {
  return (
    <form className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        <span>Keteraturan ritme</span>
        <select
          aria-label="Keteraturan ritme"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
        >
          <option>Reguler</option>
          <option>Tidak reguler</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-slate-700">
        <span>Interpretasi akhir</span>
        <input
          aria-label="Interpretasi akhir"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Masukkan interpretasi akhir"
        />
      </label>
      <button
        type="button"
        className="inline-flex rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white"
      >
        Kirim analisis
      </button>
    </form>
  );
}
