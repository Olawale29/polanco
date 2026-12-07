"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DemoNotice } from "@/components/commerce/DemoNotice";
import { Field } from "@/components/commerce/Field";
import { useAccount } from "@/hooks/useAccount";
import { useCart } from "@/hooks/useCart";
import { formatNaira } from "@/lib/format";
import type { Order } from "@/types/commerce";

export default function CheckoutPage() {
  const { ready: accountReady, customer, placeOrder } = useAccount();
  const { ready: cartReady, items, subtotal, clear } = useCart();

  const [name, setName] = useState(customer?.name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const ready = accountReady && cartReady;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customer || items.length === 0) return;
    setProcessing(true);
    window.setTimeout(() => {
      const placed = placeOrder({
        items: items.map((i) => ({ vehicleId: i.vehicleId, name: i.name, unitPrice: i.unitPrice })),
        total: subtotal,
        delivery: { name, phone, address },
      });
      clear();
      setOrder(placed);
      setProcessing(false);
    }, 900);
  }

  return (
    <>
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-[720px] px-[clamp(1.25rem,3vw,3rem)] pb-28 pt-32">
        <p className="eyebrow text-muted">Checkout</p>

        {!ready ? null : order ? (
          <>
            <div className="mt-6 flex items-center gap-3 text-champagne">
              <Check aria-hidden="true" className="size-6" strokeWidth={1.5} />
              <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[0.95]">
                Demo order placed
              </h1>
            </div>
            <p className="mt-4 max-w-[48ch] text-sm text-ink-soft">
              This confirms the checkout demo only — no payment was actually taken, and a real purchase would still
              be confirmed by the Polanco team. Order reference: <span className="tabular">{order.id.slice(0, 8)}</span>
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/account" className="btn btn-solid">
                View order history
              </Link>
              <Link href="/#runway" className="btn btn-ghost">
                Back to the showroom
              </Link>
            </div>
          </>
        ) : items.length === 0 ? (
          <p className="mt-10 text-sm text-ink-soft">
            Your cart is empty.{" "}
            <Link href="/#collection" className="link-line">
              Browse the collection
            </Link>
            .
          </p>
        ) : !customer ? (
          <>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.25rem)] leading-[0.95]">Sign in to continue</h1>
            <p className="mt-4 max-w-[46ch] text-sm text-ink-soft">
              Checkout is kept behind a demo account so there's somewhere to show order history afterwards.
            </p>
            <Link href="/account?next=/checkout" className="btn btn-solid mt-6">
              Sign in or create an account
            </Link>
          </>
        ) : (
          <>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.25rem)] leading-[0.95]">Checkout</h1>
            <DemoNotice className="mt-4" />

            <ul className="mt-8 divide-y divide-line border-y border-line text-sm">
              {items.map((item) => (
                <li key={item.vehicleId} className="flex justify-between gap-4 py-3.5">
                  <span className="text-ink-soft">{item.name}</span>
                  <span className="tabular">{formatNaira(item.unitPrice)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <span className="label text-ink-soft">Total</span>
              <span className="tabular text-lg">{formatNaira(subtotal)}</span>
            </div>

            <form className="mt-10" onSubmit={onSubmit}>
              <h2 className="eyebrow text-muted">Delivery details</h2>
              <div className="mt-5">
                <Field label="Full name" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
                <Field
                  label="Phone"
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <Field
                  label="Delivery address"
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <h2 className="eyebrow mt-10 text-muted">Payment (demo)</h2>
              <div className="mt-5">
                <Field
                  label="Card number"
                  id="card"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  value={card}
                  onChange={(e) => setCard(e.target.value)}
                  maxLength={19}
                  required
                />
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <Field
                    label="Expiry"
                    id="expiry"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    maxLength={5}
                    required
                  />
                  <Field
                    label="CVV"
                    id="cvv"
                    inputMode="numeric"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength={4}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-solid mt-8" disabled={processing}>
                {processing ? "Processing…" : `Pay ${formatNaira(subtotal)} (demo)`}
              </button>
            </form>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
