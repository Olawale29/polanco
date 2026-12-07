"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getVehicle } from "@/data/vehicles";
import { priceFor } from "@/data/pricing";
import { readStorage, writeStorage } from "@/lib/storage";

/**
 * Demo cart: a set of vehicle ids in localStorage. Each listing is a
 * specific, unique car, so there's no "quantity" — a car is either in the
 * cart or it isn't.
 */
export interface CartItem {
  vehicleId: string;
  name: string;
  image: string;
  unitPrice: number;
}

const CART_KEY = "polanco-demo:cart";

interface CartState {
  ready: boolean;
  items: CartItem[];
  count: number;
  subtotal: number;
  has: (vehicleId: string) => boolean;
  add: (vehicleId: string) => void;
  remove: (vehicleId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readStorage(CART_KEY, []));
    setReady(true);
  }, []);

  function persist(next: string[]) {
    setIds(next);
    writeStorage(CART_KEY, next);
  }

  function has(vehicleId: string) {
    return ids.includes(vehicleId);
  }
  function add(vehicleId: string) {
    if (ids.includes(vehicleId)) return;
    persist([...ids, vehicleId]);
  }
  function remove(vehicleId: string) {
    persist(ids.filter((id) => id !== vehicleId));
  }
  function clear() {
    persist([]);
  }

  const items = useMemo<CartItem[]>(() => {
    return ids
      .map((id) => {
        const vehicle = getVehicle(id);
        const unitPrice = priceFor(id);
        if (!vehicle || unitPrice == null) return null;
        return {
          vehicleId: id,
          name: `${vehicle.displayName}, ${vehicle.edition}`,
          image: vehicle.runway.src,
          unitPrice,
        };
      })
      .filter((item): item is CartItem => item !== null);
  }, [ids]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice, 0);

  const value = useMemo<CartState>(
    () => ({ ready, items, count: items.length, subtotal, has, add, remove, clear }),
    [ready, items, subtotal, ids],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
