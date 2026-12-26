"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  calculateCartTotals,
  getServiceById,
  type CartTotals,
} from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import type { CartItem, CurrencyView } from "@/types/studio";

const STORAGE_KEY = "wws-service-cart-v1";
const CURRENCY_KEY = "wws-currency-view-v1";
const EMPTY_ITEMS: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRawCart: string | null | undefined;
let cachedParsedCart: CartItem[] = EMPTY_ITEMS;

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribeStore(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === CURRENCY_KEY || e.key === null) {
      cachedRawCart = undefined;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function readCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawCart) return cachedParsedCart;
    cachedRawCart = raw;
    if (!raw) {
      cachedParsedCart = EMPTY_ITEMS;
      return cachedParsedCart;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedParsedCart = parsed.filter(
        (x): x is CartItem =>
          x &&
          typeof x.serviceId === "string" &&
          typeof x.quantity === "number" &&
          x.quantity > 0 &&
          Boolean(getServiceById(x.serviceId))
      );
    } else {
      cachedParsedCart = EMPTY_ITEMS;
    }
    return cachedParsedCart;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeCart(next: CartItem[]) {
  cachedParsedCart = next;
  try {
    const serialized = JSON.stringify(next);
    cachedRawCart = serialized;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage errors in private browsing
  }
  emitChange();
}

function readCurrencySnapshot(): CurrencyView {
  try {
    const saved = window.localStorage.getItem(CURRENCY_KEY);
    if (saved === "BOTH" || saved === "PKR" || saved === "USD") {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return "BOTH";
}

function writeCurrency(next: CurrencyView) {
  try {
    window.localStorage.setItem(CURRENCY_KEY, next);
  } catch {
    // Ignore storage errors
  }
  emitChange();
}

const subscribeNoop = () => () => {};

interface CartContextValue {
  items: CartItem[];
  currency: CurrencyView;
  setCurrency: (next: CurrencyView) => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (serviceId: string) => void;
  addMany: (serviceIds: string[]) => void;
  decrementItem: (serviceId: string) => void;
  removeItem: (serviceId: string) => void;
  clearCart: () => void;
  hasItem: (serviceId: string) => boolean;
  getQuantity: (serviceId: string) => number;
  totals: CartTotals;
  hydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeStore,
    readCartSnapshot,
    () => EMPTY_ITEMS
  );
  const currency = useSyncExternalStore(
    subscribeStore,
    readCurrencySnapshot,
    () => "BOTH" as CurrencyView
  );
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const setCurrency = useCallback((next: CurrencyView) => {
    writeCurrency(next);
  }, []);

  const addItem = useCallback((serviceId: string) => {
    const svc = getServiceById(serviceId);
    if (!svc) return;
    const prev = readCartSnapshot();
    const existing = prev.find((i) => i.serviceId === serviceId);
    const next = existing
      ? prev.map((i) =>
          i.serviceId === serviceId ? { ...i, quantity: i.quantity + 1 } : i
        )
      : [...prev, { serviceId, quantity: 1 }];
    writeCart(next);
    trackEvent.addToCart(svc.name, svc.usd);
  }, []);

  const addMany = useCallback((serviceIds: string[]) => {
    const prev = readCartSnapshot();
    const next = [...prev];
    for (const id of serviceIds) {
      if (!getServiceById(id)) continue;
      if (!next.some((item) => item.serviceId === id)) {
        next.push({ serviceId: id, quantity: 1 });
      }
    }
    writeCart(next);
  }, []);

  const decrementItem = useCallback((serviceId: string) => {
    const prev = readCartSnapshot();
    const existing = prev.find((i) => i.serviceId === serviceId);
    if (!existing) return;
    const next =
      existing.quantity <= 1
        ? prev.filter((i) => i.serviceId !== serviceId)
        : prev.map((i) =>
            i.serviceId === serviceId ? { ...i, quantity: i.quantity - 1 } : i
          );
    writeCart(next);
  }, []);

  const removeItem = useCallback((serviceId: string) => {
    const prev = readCartSnapshot();
    writeCart(prev.filter((i) => i.serviceId !== serviceId));
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_ITEMS);
  }, []);

  const hasItem = useCallback(
    (serviceId: string) => items.some((i) => i.serviceId === serviceId),
    [items]
  );

  const getQuantity = useCallback(
    (serviceId: string) =>
      items.find((i) => i.serviceId === serviceId)?.quantity ?? 0,
    [items]
  );

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      currency,
      setCurrency,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      toggleDrawer: () => setIsDrawerOpen((v) => !v),
      addItem,
      addMany,
      decrementItem,
      removeItem,
      clearCart,
      hasItem,
      getQuantity,
      totals,
      hydrated,
    }),
    [
      items,
      currency,
      setCurrency,
      isDrawerOpen,
      addItem,
      addMany,
      decrementItem,
      removeItem,
      clearCart,
      hasItem,
      getQuantity,
      totals,
      hydrated,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
