"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DemoNotice } from "@/components/commerce/DemoNotice";
import { Field } from "@/components/commerce/Field";
import { useAccount } from "@/hooks/useAccount";
import { formatNaira } from "@/lib/format";
import { cn, pad } from "@/lib/utils";

function AccountPageInner() {
  const { ready, customer, orders, signUp, logIn, logOut } = useAccount();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");

  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = mode === "up" ? signUp(name, email, password) : logIn(email, password);
    if (result) {
      setError(result);
      return;
    }
    setError(null);
    router.push(next ?? "/account");
  }

  return (
    <>
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-[720px] px-[clamp(1.25rem,3vw,3rem)] pb-28 pt-32">
        <p className="eyebrow text-muted">Account</p>

        {!ready ? null : customer ? (
          <>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.25rem)] leading-[0.95]">
              Welcome, {customer.name.split(" ")[0]}
            </h1>
            <p className="mt-3 text-sm text-ink-soft">{customer.email}</p>
            <DemoNotice className="mt-6" />

            <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
              <h2 className="eyebrow text-muted">Order history</h2>
              <button type="button" className="btn btn-ghost" onClick={logOut}>
                Sign out
              </button>
            </div>

            {orders.length === 0 ? (
              <p className="mt-6 text-sm text-ink-soft">
                No demo orders yet. Add a car to your{" "}
                <Link href="/cart" className="link-line">
                  cart
                </Link>{" "}
                to try the checkout flow.
              </p>
            ) : (
              <ul className="mt-6 space-y-6">
                {orders.map((order, i) => (
                  <li key={order.id} className="border border-line p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="label text-ink-soft">
                        Order {pad(orders.length - i)} ·{" "}
                        {new Date(order.placedAt).toLocaleDateString("en-NG", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="label text-champagne">Paid (demo)</p>
                    </div>
                    <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                      {order.items.map((item) => (
                        <li key={item.vehicleId} className="flex justify-between gap-4">
                          <span>{item.name}</span>
                          <span className="tabular">{formatNaira(item.unitPrice)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex justify-between border-t border-line pt-3 text-sm">
                      <span className="label text-ink-soft">Total</span>
                      <span className="tabular">{formatNaira(order.total)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.25rem)] leading-[0.95]">
              {mode === "up" ? "Create a demo account" : "Sign in"}
            </h1>
            <DemoNotice className="mt-4" />

            <div className="mt-8 flex gap-2">
              <button
                type="button"
                className={cn("btn", mode === "up" ? "btn-solid" : "btn-ghost")}
                onClick={() => setMode("up")}
              >
                Create account
              </button>
              <button
                type="button"
                className={cn("btn", mode === "in" ? "btn-solid" : "btn-ghost")}
                onClick={() => setMode("in")}
              >
                Sign in
              </button>
            </div>

            <form className="mt-8" onSubmit={onSubmit}>
              {mode === "up" && (
                <Field
                  label="Name"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              )}
              <Field
                label="Email"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
              <Field
                label="Password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                minLength={4}
                required
              />
              {error && <p className="field__error">{error}</p>}
              <button type="submit" className="btn btn-solid mt-6">
                {mode === "up" ? "Create account" : "Sign in"}
                <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              </button>
            </form>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={null}>
      <AccountPageInner />
    </Suspense>
  );
}
