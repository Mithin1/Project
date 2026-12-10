import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, dishes } from "../../data/site";
import DishCard from "../DishCard";

export default function Kitchen() {
  return (
    <section
      id="menu-preview"
      className="relative overflow-hidden bg-[#F1EAD8] py-20 sm:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E5A1E]">
              From our kitchen
            </p>
            <h2 className="mt-3 max-w-[22ch] font-display text-[34px] leading-[1.08] text-[#29352B] sm:text-[46px]">
              The dishes our regulars order again and again.
            </h2>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-[#29352B]/25 px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-colors hover:bg-[#29352B] hover:text-[#F8F3E6]"
          >
            See full menu
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/menu?category=${category.slug}`}
              className="rounded-full border border-[#29352B]/15 bg-white/40 px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B]/70 transition-colors hover:border-[#29352B]/40 hover:text-[#29352B]"
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="shell mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((dish) => (
          <DishCard key={dish.slug} dish={dish} />
        ))}
      </div>
    </section>
  );
}
