"use client";

import { useState } from "react";
import { loginWithDemoAccount } from "@/lib/demo-state";
import { DemoAccountFill } from "./demo-account-fill";

type LoginFormProps = {
  onSubmit: (email: string, password: string) => void;
};

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      className="rounded-[32px] bg-white p-8 shadow-sm ring-1 ring-slate-100"
      onSubmit={(event) => {
        event.preventDefault();
        const nextState = loginWithDemoAccount(email, password);
        if (nextState) {
          window.location.href = nextState.lastVisitedPath;
        }
        onSubmit(email, password);
      }}
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Masuk ke CARDIOVERSE
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Masuk menggunakan akun demo untuk melanjutkan pembelajaran atau
        memantau progres kelas.
      </p>

      <label className="mt-8 block text-sm font-medium text-slate-700">
        <span>Email</span>
        <input
          aria-label="Email"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        <span>Kata sandi</span>
        <input
          aria-label="Kata sandi"
          type="password"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <DemoAccountFill
        onFill={(nextEmail, nextPassword) => {
          setEmail(nextEmail);
          setPassword(nextPassword);
        }}
      />

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white"
      >
        Masuk
      </button>
    </form>
  );
}
