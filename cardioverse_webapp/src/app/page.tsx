"use client";

import { LoginForm } from "@/components/auth/login-form";
import { BrandMark, MobileAppShell } from "@/components/mobile/mobile-app-shell";

export default function HomePage() {
  return (
    <MobileAppShell showNav={false} centeredHeader>
      <section className="flex min-h-[776px] flex-col items-center justify-center px-6 py-10">
        <div className="flex flex-col items-center pb-10">
          <BrandMark size="lg" />
          <h1 className="mt-4 font-serif text-2xl font-bold tracking-[-0.6px] text-[#0d2b5c]">
            CARDIOVERSE
          </h1>
          <p className="mt-1 text-sm tracking-[-0.15px] text-[#1b6bad]">
            Platform Latihan Klinis Adaptif
          </p>
        </div>
        <div className="w-full max-w-sm">
          <LoginForm onSubmit={() => undefined} />
        </div>
      </section>
    </MobileAppShell>
  );
}
