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
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault();
        const nextState = loginWithDemoAccount(email, password);
        if (nextState) {
          window.location.href = nextState.lastVisitedPath;
        }
        onSubmit(email, password);
      }}
    >
      <label className="block text-sm font-medium text-[#0d2b5c]">
        <span>Email</span>
        <input
          aria-label="Email"
          placeholder="nama@cardioverse.id"
          className="mt-2 h-[42px] w-full rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white px-4 text-sm text-[#0d1b35] outline-none placeholder:text-[#0d1b35]/50 focus:border-[#1b6bad]"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-[#0d2b5c]">
        <span>Kata Sandi</span>
        <input
          aria-label="Kata sandi"
          type="password"
          placeholder="••••••••"
          className="mt-2 h-[42px] w-full rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white px-4 text-sm text-[#0d1b35] outline-none placeholder:text-[#0d1b35]/50 focus:border-[#1b6bad]"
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
        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-2xl bg-[#0d2b5c] text-sm font-semibold text-white"
      >
        Masuk
      </button>
    </form>
  );
}
