import { cn } from "@/lib/utils";

/** Five thin bars that move while a recording plays. Purely decorative. */
export function AudioIndicator({ active, className }: { active: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("audio-bars", active && "is-active", className)}>
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
