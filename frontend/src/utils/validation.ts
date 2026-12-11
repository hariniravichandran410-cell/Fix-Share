import type { Solution } from "../types";

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export interface PasswordRulesStatus {
  len: boolean;
  upper: boolean;
  lower: boolean;
  num: boolean;
  sym: boolean;
}

export function checkStrongPassword(pw: string): PasswordRulesStatus {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pw)
  };
}

export function isStrongPassword(pw: string): boolean {
  const r = checkStrongPassword(pw);
  return r.len && r.upper && r.lower && r.num && r.sym;
}

export function getSuccessRate(sol: Solution): number {
  const total = sol.workedCount + sol.notWorkedCount;
  if (total === 0) return 0;
  return Math.round((sol.workedCount / total) * 100);
}
