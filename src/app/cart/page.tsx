"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DemoNotice } from "@/components/commerce/DemoNotice";
import { useCart } from "@/hooks/useCart";
import { formatNaira } from "@/lib/format";

export default function CartPage() {
  const { ready, items, subtotal, remove } = useCart();

  return (
    <>
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-[900px] px-[clamp(1.25rem,3vw,3rem)] pb-28 pt-32">
        <p className="eyebrow text-muted">Cart</p>
        <h1 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.25rem)] leading-[0.95]">Your cart</h1>
        <DemoNotice className="mt-4" />

        {!ready ? null : items.length === 0 ? (
          <p className="mt-10 text-sm text-ink-soft">
            Your cart is empty.{" "}
            <Link href="/#collection" className="link-line">
              Browse the collection
            </Link>
            .
          </p>
        ) : (
          <>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.vehicleId} className="flex items-center gap-5 py-5">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-bone">
                    <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-ink">{item.name}</p>
                    <p className="tabular mt-1 text-sm text-ink-soft">{formatNaira(item.unitPrice)}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-round"
                    onClick={() => remove(item.vehicleId)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <X aria-hidden="true" className="size-4" strokeWidth={1.25} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between">
              <span className="label text-ink-soft">Subtotal</span>
              <span className="tabular text-lg">{formatNaira(subtotal)}</span>
            </div>

            <Link href="/checkout" className="btn btn-solid mt-8">
              Proceed to checkout
              <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            </Link>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
