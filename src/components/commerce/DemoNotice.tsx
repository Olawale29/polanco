import { cn } from "@/lib/utils";

/** Disclaimer shown anywhere real money or real accounts might be implied. */
export function DemoNotice({ className }: { className?: string }) {
  return (
    <p className={cn("max-w-[52ch] border-l border-champagne pl-4 text-xs leading-relaxed text-muted", className)}>
      Demo checkout — prices are illustrative, no real payment is taken, and accounts are stored only in this
      browser.
    </p>
  );
}
