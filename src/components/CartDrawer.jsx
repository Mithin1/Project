import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CartDrawer() {
  const { open, closeCart, lines, count, total, setQty, remove, whatsappUrl } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 h-full w-full cursor-default bg-[#29352B]/45 backdrop-blur-[2px]"
      />

      <aside
        className="relative flex h-full w-full flex-col bg-[#F8F3E6] shadow-[-24px_0_80px_-40px_rgba(27,48,34,0.7)] sm:max-w-[420px]"
        role="dialog"
        aria-label="Your order"
      >
        <div className="flex items-baseline gap-2 px-6 pb-3 pt-7">
          <h2 className="font-display text-[26px] font-normal text-[#29352B]">Your order</h2>
          <span className="text-[13px] tabular-nums text-[#29352B]/55">({count})</span>
          <button
            type="button"
            onClick={closeCart}
            className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-[#29352B]/15 text-[#29352B]/70 transition-colors hover:border-[#29352B]/40 hover:text-[#29352B]"
            aria-label="Close cart"
          >
            <X size={16} />
          </button>
        </div>
        <p className="sr-only">
          The dishes you have added, with quantities and the order total.
        </p>

        <div className="flex-1 overflow-y-auto px-6 pt-2">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
              <ShoppingBag size={26} className="text-[#29352B]/30" />
              <p className="max-w-[16rem] text-[14px] leading-relaxed text-[#29352B]/60">
                Your cart is empty. Add a dosa, a meal or a filter coffee to begin.
              </p>
              <Link
                to="/menu"
                onClick={closeCart}
                className="rounded-full bg-[#29352B] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6]"
              >
                Browse the menu
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pb-4">
              {lines.map((line) => (
                <div
                  key={line.slug}
                  className="flex gap-3 rounded-2xl border border-[#29352B]/10 bg-white/60 p-3"
                >
                  <img
                    src={line.dish.img}
                    alt={line.dish.name}
                    className="h-[62px] w-[62px] shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate font-display text-[15px] text-[#29352B]">
                        {line.dish.name}
                      </p>
                      <span className="shrink-0 text-[13px] tabular-nums text-[#7E5A1E]">
                        ₹{line.qty * line.dish.price}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#29352B]/50">
                      ₹{line.dish.price} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                        className="grid h-7 w-7 place-items-center rounded-full border border-[#29352B]/20 text-[#29352B] transition-colors hover:bg-[#29352B] hover:text-[#F8F3E6]"
                        aria-label={`Decrease ${line.dish.name}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-[13px] font-semibold tabular-nums text-[#29352B]">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                        className="grid h-6 w-6 place-items-center rounded-full border border-[#29352B]/20 text-[#29352B] transition-colors hover:border-[#29352B]/50"
                        aria-label={`Add one more ${line.dish.name}`}
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(line.slug)}
                        className="ml-auto text-[#29352B]/40 transition-colors hover:text-[#7E5A1E]"
                        aria-label={`Remove ${line.dish.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[#29352B]/10 px-6 pb-6 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#29352B]/60">
              Subtotal
            </span>
            <span className="font-display text-[22px] tabular-nums text-[#29352B]">
              ₹{total}
            </span>
          </div>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#29352B] px-5 py-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <WhatsAppIcon />
              Send order on WhatsApp
            </a>
          ) : null}
          <button
            type="button"
            onClick={closeCart}
            className="mt-1 w-full py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#29352B]/55 transition-colors hover:text-[#29352B]"
          >
            Continue browsing
          </button>
        </div>
      </aside>
    </div>
  );
}

export function CartToast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center px-4">
      <div className="flex items-center gap-2 rounded-full bg-[#29352B] px-5 py-3 text-[12px] font-semibold text-[#F8F3E6] shadow-[0_18px_40px_-20px_rgba(27,48,34,0.8)]">
        <Plus size={13} className="text-[#C99A45]" />
        {toast}
      </div>
    </div>
  );
}
