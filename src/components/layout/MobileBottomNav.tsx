"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Car },
  { href: "/#collection", label: "Collection", icon: LayoutGrid },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
  { href: "/account", label: "Account", icon: User },
] as const;

/** Fixed bottom tab bar for phones/tablets; the desktop header covers this role above `lg`. */
export function MobileBottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav
      aria-label="Bottom"
      className="fixed inset-x-0 bottom-0 z-[65] flex border-t border-line bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-ink-soft",
              active && "text-ink",
            )}
          >
            <span className="relative">
              <Icon aria-hidden="true" className="size-[1.2rem]" strokeWidth={active ? 1.75 : 1.25} />
              {label === "Cart" && count > 0 && (
                <span className="absolute -right-2 -top-1.5 grid size-4 place-items-center rounded-full bg-ink text-[0.6rem] font-medium text-paper">
                  {count}
                </span>
              )}
            </span>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.12em]">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
