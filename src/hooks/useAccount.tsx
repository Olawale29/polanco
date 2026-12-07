"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Customer, Order } from "@/types/commerce";
import { readStorage, writeStorage } from "@/lib/storage";

/**
 * Demo-only "account" store: everything lives in this browser's
 * localStorage. There is no server, no real password security, and no
 * verification — this exists purely to demonstrate a cart/checkout flow
 * that's gated behind a signed-in customer.
 */
interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

const ACCOUNTS_KEY = "polanco-demo:accounts";
const SESSION_KEY = "polanco-demo:session";
const ORDERS_KEY = "polanco-demo:orders";

interface AccountState {
  /** False until localStorage has been read on mount. */
  ready: boolean;
  customer: Customer | null;
  orders: Order[];
  signUp: (name: string, email: string, password: string) => string | null;
  logIn: (email: string, password: string) => string | null;
  logOut: () => void;
  placeOrder: (order: Omit<Order, "id" | "customerId" | "placedAt">) => Order;
}

const AccountContext = createContext<AccountState | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [accounts, setAccounts] = useState<StoredAccount[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [allOrders, setAllOrders] = useState<Order[]>([]);

  useEffect(() => {
    setAccounts(readStorage(ACCOUNTS_KEY, []));
    setSessionId(readStorage<string | null>(SESSION_KEY, null));
    setAllOrders(readStorage(ORDERS_KEY, []));
    setReady(true);
  }, []);

  const customer = useMemo<Customer | null>(() => {
    const account = accounts.find((a) => a.id === sessionId);
    return account ? { id: account.id, name: account.name, email: account.email } : null;
  }, [accounts, sessionId]);

  const orders = useMemo(
    () =>
      customer
        ? allOrders
            .filter((o) => o.customerId === customer.id)
            .sort((a, b) => b.placedAt.localeCompare(a.placedAt))
        : [],
    [allOrders, customer],
  );

  function signUp(name: string, email: string, password: string): string | null {
    const normalized = email.trim().toLowerCase();
    if (!name.trim() || !normalized || !password) return "Fill in every field to continue.";
    if (accounts.some((a) => a.email === normalized)) {
      return "An account with this email already exists — sign in instead.";
    }
    const account: StoredAccount = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalized,
      password,
    };
    const next = [...accounts, account];
    setAccounts(next);
    writeStorage(ACCOUNTS_KEY, next);
    setSessionId(account.id);
    writeStorage(SESSION_KEY, account.id);
    return null;
  }

  function logIn(email: string, password: string): string | null {
    const normalized = email.trim().toLowerCase();
    const account = accounts.find((a) => a.email === normalized);
    if (!account || account.password !== password) return "Email or password is incorrect.";
    setSessionId(account.id);
    writeStorage(SESSION_KEY, account.id);
    return null;
  }

  function logOut() {
    setSessionId(null);
    writeStorage<string | null>(SESSION_KEY, null);
  }

  function placeOrder(order: Omit<Order, "id" | "customerId" | "placedAt">): Order {
    if (!customer) throw new Error("Must be signed in to place an order.");
    const full: Order = {
      ...order,
      id: crypto.randomUUID(),
      customerId: customer.id,
      placedAt: new Date().toISOString(),
    };
    const next = [...allOrders, full];
    setAllOrders(next);
    writeStorage(ORDERS_KEY, next);
    return full;
  }

  const value = useMemo<AccountState>(
    () => ({ ready, customer, orders, signUp, logIn, logOut, placeOrder }),
    [ready, customer, orders, accounts, allOrders],
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount(): AccountState {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error("useAccount must be used inside <AccountProvider>");
  return ctx;
}
