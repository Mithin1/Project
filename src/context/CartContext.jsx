import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dishes, orderMessage } from "../data/site";

const STORAGE_KEY = "ug-cart";
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Restore the saved order, ignoring dishes that no longer exist on the menu.
  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) {
        setItems(stored.filter((line) => dishes.some((d) => d.slug === line.slug)));
      }
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const add = useCallback((slug) => {
    setItems((current) =>
      current.some((line) => line.slug === slug)
        ? current.map((line) =>
            line.slug === slug ? { ...line, qty: line.qty + 1 } : line
          )
        : [...current, { slug, qty: 1 }]
    );
    const dish = dishes.find((d) => d.slug === slug);
    setToast(`${dish?.name} added to your order`);
  }, []);

  const setQty = useCallback((slug, qty) => {
    setItems((current) =>
      qty < 1
        ? current.filter((line) => line.slug !== slug)
        : current.map((line) => (line.slug === slug ? { ...line, qty } : line))
    );
  }, []);

  const remove = useCallback((slug) => {
    setItems((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const lines = useMemo(
    () =>
      items
        .map((line) => ({ ...line, dish: dishes.find((d) => d.slug === line.slug) }))
        .filter((line) => line.dish),
    [items]
  );

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);
  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty * line.dish.price, 0),
    [lines]
  );

  const whatsappUrl = useMemo(() => {
    if (!lines.length) return null;
    const list = lines
      .map((line) => `${line.qty} x ${line.dish.name} - ₹${line.qty * line.dish.price}`)
      .join("\n");
    return orderMessage(
      `Hello Udupi Gardenia! I would like to place an order:\n\n${list}\n\nTotal: ₹${total}\n\nPlease confirm availability and pickup time.`
    );
  }, [lines, total]);

  const value = useMemo(
    () => ({
      lines,
      count,
      total,
      add,
      setQty,
      remove,
      whatsappUrl,
      open,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      toast,
    }),
    [lines, count, total, add, setQty, remove, whatsappUrl, open, toast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
