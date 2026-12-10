import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { whatsappLink } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

const NAV = [
  { to: "/menu", label: "Menu" },
  { to: "/#story", label: "Our story" },
  { to: "/#gallery", label: "Gallery" },
  { to: "/#visit", label: "Visit us" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
        solid
          ? "border-b border-[#29352B]/10 bg-[#F8F3E6]/92 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex items-center justify-between gap-6 py-4">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#29352B] font-display text-[15px] text-[#F8F3E6] transition-transform duration-500 group-hover:-rotate-6">
            UG
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] text-[#29352B]">
              Udupi Gardenia
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.26em] text-[#29352B]/55">
              JP Nagar 8th Phase
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = location.pathname + location.hash === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active ? "text-[#29352B]" : "text-[#29352B]/75 hover:text-[#29352B]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-[1.5px] origin-left bg-[#C99A45] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[#29352B]/25 bg-white/70 px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-colors hover:border-[#29352B]/50 sm:inline-flex"
          >
            <WhatsAppIcon size={14} />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C99A45] px-5 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Order
            {count > 0 ? (
              <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#29352B] px-1 text-[10px] text-[#F8F3E6]">
                {count}
              </span>
            ) : (
              <ArrowUpRight size={14} />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#29352B]/20 text-[#29352B] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#29352B]/10 bg-[#F8F3E6] lg:hidden">
          <nav className="shell flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="border-b border-[#29352B]/10 py-3.5 font-display text-lg text-[#29352B]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#29352B]/25 px-4 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B]"
            >
              <WhatsAppIcon size={14} />
              WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
