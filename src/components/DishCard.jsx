import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function DishCard({ dish, className = "" }) {
  const { add } = useCart();

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[1.6rem] border border-[#29352B]/10 bg-white/70 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#29352B]/20 hover:shadow-[0_28px_60px_-32px_rgba(27,48,34,0.5)] ${className}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={dish.img}
          alt={dish.name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#F8F3E6]/92 px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#29352B] backdrop-blur">
          {dish.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl text-[#29352B]">{dish.name}</h3>
          <span className="font-display text-lg text-[#7E5A1E]">₹{dish.price}</span>
        </div>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#29352B]/60">{dish.desc}</p>
        <button
          type="button"
          onClick={() => add(dish.slug)}
          className="mt-4 inline-flex items-center gap-1.5 self-start text-[11px] font-bold uppercase tracking-[0.16em] text-[#29352B] transition-colors hover:text-[#7E5A1E]"
        >
          Add to cart
          <Plus
            size={14}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
        </button>
      </div>
    </article>
  );
}
