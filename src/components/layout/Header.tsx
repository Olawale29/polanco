"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, ShoppingBag, User, X } from "lucide-react";
import { generalEnquiryLink } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useAccount } from "@/hooks/useAccount";

const leftLinks = [
  { href: "#collection", label: "Collection" },
  { href: "#runway-categories", label: "Categories" },
  { href: "#reel", label: "Films" },
];
const rightLinks = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col items-center leading-none", className)}>
      <span className="font-display text-[1.55rem] tracking-[0.32em] sm:text-[1.75rem]">POLANCO</span>
      <span className="mt-1.5 text-[0.55rem] font-medium tracking-[0.42em] text-muted">
        EXOTIC CARS · LAGOS
      </span>
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { count } = useCart();
  const { customer } = useAccount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled ? "border-b border-line/70 bg-ivory/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto grid h-[4.5rem] max-w-[1680px] grid-cols-[1fr_auto_1fr] items-center px-[clamp(1.25rem,3vw,3rem)]">
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {leftLinks.map((l) => (
            <a key={l.href} href={l.href} className="label link-line text-ink-soft hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="lg:hidden" />

        <a href="#runway" aria-label={`${siteConfig.brand}, back to the runway`} className="justify-self-center">
          <BrandMark />
        </a>

        <div className="flex items-center justify-end gap-7">
          <nav aria-label="Secondary" className="hidden items-center gap-7 lg:flex">
            {rightLinks.map((l) => (
              <a key={l.href} href={l.href} className="label link-line text-ink-soft hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={generalEnquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="label hidden items-center gap-1.5 border-b border-champagne pb-1 text-ink transition-colors hover:border-ink lg:inline-flex"
          >
            Enquire
            <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            <span className="sr-only">on WhatsApp (opens in a new tab)</span>
          </a>
          <Link
            href="/account"
            className="hidden lg:grid lg:size-11 lg:place-items-center"
            aria-label={customer ? `Account: signed in as ${customer.name}` : "Sign in"}
          >
            <User aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.25} />
          </Link>
          <Link
            href="/cart"
            className="relative hidden lg:grid lg:size-11 lg:place-items-center"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBag aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.25} />
            {count > 0 && (
              <span className="absolute right-1 top-1.5 grid size-4 place-items-center rounded-full bg-ink text-[0.6rem] font-medium text-paper">
                {count}
              </span>
            )}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-0 top-[4.5rem] z-[69] flex flex-col bg-ivory px-6 pb-10 pt-8 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {[{ href: "#runway", label: "Runway" }, ...leftLinks, ...rightLinks].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display block border-b border-line py-4 text-4xl"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/cart"
                  onClick={() => setMenuOpen(false)}
                  className="font-display flex items-center justify-between border-b border-line py-4 text-4xl"
                >
                  Cart
                  {count > 0 && <span className="label text-base text-muted">{count}</span>}
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  onClick={() => setMenuOpen(false)}
                  className="font-display block border-b border-line py-4 text-4xl"
                >
                  {customer ? "Account" : "Sign in"}
                </Link>
              </li>
            </ul>
          </nav>
          <a
            href={generalEnquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid mt-auto w-full"
          >
            Enquire on WhatsApp
            <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          </a>
        </div>
      )}
    </header>
  );
}
