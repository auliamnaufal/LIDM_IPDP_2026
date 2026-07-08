"use client";

import { LoginForm } from "@/components/auth/login-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
      <section className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[40px] bg-[linear-gradient(180deg,#020617,#0f172a)] p-8 text-white shadow-[0_30px_80px_rgba(2,6,23,0.18)]">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-200">
            Cardiac emergency learning system
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight">
            Belajar interpretasi EKG dan keterampilan dasar kegawatdaruratan
            dalam satu ekosistem.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
            Masuk dengan akun demo untuk melanjutkan latihan interpretasi EKG,
            memantau progres, dan mengakses modul pembelajaran yang disesuaikan.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Akurasi</p>
              <p className="mt-2 text-2xl font-semibold">88%</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Kasus aktif</p>
              <p className="mt-2 text-2xl font-semibold">24</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Modul inti</p>
              <p className="mt-2 text-2xl font-semibold">2</p>
            </div>
          </div>
        </div>
        <LoginForm onSubmit={() => undefined} />
      </section>
    </main>
  );
}
