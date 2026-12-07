"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { priceFor } from "@/data/pricing";
import { formatNaira } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Props {
  vehicleId: string;
  className?: string;
}

/** Adds/removes one car from the demo cart. Hidden if it has no demo price. */
export function AddToCartButton({ vehicleId, className }: Props) {
  const { ready, has, add, remove } = useCart();
  const price = priceFor(vehicleId);
  if (price == null) return null;

  const inCart = ready && has(vehicleId);

  return (
    <button
      type="button"
      className={cn("btn", inCart ? "btn-ghost" : "btn-solid", className)}
      onClick={() => (inCart ? remove(vehicleId) : add(vehicleId))}
      aria-pressed={inCart}
    >
      {inCart ? (
        <>
          <Check aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          In cart
        </>
      ) : (
        <>
          <ShoppingBag aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          Add to cart · {formatNaira(price)}
        </>
      )}
    </button>
  );
}
