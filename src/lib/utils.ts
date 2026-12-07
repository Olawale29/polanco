export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Two-digit index label, e.g. 3 → "03". */
export function pad(n: number): string {
  return String(n).padStart(2, "0");
}
