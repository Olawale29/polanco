/** Formats a demo price in Naira, e.g. 450000000 → "₦450,000,000". */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
