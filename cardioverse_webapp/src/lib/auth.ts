import { demoAccounts } from "@/content/accounts";
import type { DemoAccount } from "./types";

export function validateDemoLogin(
  email: string,
  password: string,
): DemoAccount | null {
  return (
    demoAccounts.find(
      (account) => account.email === email && account.password === password,
    ) ?? null
  );
}
