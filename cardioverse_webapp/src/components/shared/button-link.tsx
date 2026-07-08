import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-sky-600 text-white shadow-lg shadow-sky-200"
          : "border border-slate-200 bg-white text-slate-700",
        className
      )}
    >
      {children}
    </Link>
  );
}
