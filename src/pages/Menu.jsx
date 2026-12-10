import { useSearchParams } from "react-router-dom";
import { categories, dishes, whatsappLink } from "../data/site";
import DishCard from "../components/DishCard";
import Marquee from "../components/Marquee";
import WhatsAppIcon from "../components/WhatsAppIcon";

const FILTERS = [{ slug: "", label: "Everything" }, ...categories];

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const active = params.get("category") || "";
  const shown = active ? dishes.filter((dish) => dish.category === active) : dishes;

  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F3E6] pb-16 pt-32 sm:pt-40">
        <div className="shell">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E5A1E]">
            The menu
          </p>
          <h1 className="mt-4 max-w-[24ch] font-display text-[38px] leading-[1.05] text-[#29352B] sm:text-[56px]">
            Breakfast to dinner, all vegetarian.
          </h1>
          <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#29352B]/65">
            Batter ground in-house, sambar and chutneys made in small batches through the
            day. Tell us what you would like on WhatsApp and we will have it ready for
            pickup.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#285943] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <WhatsAppIcon size={15} />
            Order on WhatsApp
          </a>

          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = filter.slug === active;
              return (
                <button
                  key={filter.slug || "all"}
                  type="button"
                  onClick={() =>
                    setParams(filter.slug ? { category: filter.slug } : {}, {
                      replace: true,
                    })
                  }
                  className={`rounded-full border px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "border-[#29352B] bg-[#29352B] text-[#F8F3E6]"
                      : "border-[#29352B]/20 text-[#29352B]/70 hover:border-[#29352B]/50 hover:text-[#29352B]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F3E6] pb-20">
        <div className="shell">
          {shown.length === 0 ? (
            <div className="rounded-[1.6rem] border border-dashed border-[#29352B]/20 px-6 py-16 text-center">
              <p className="font-display text-xl text-[#29352B]">
                Nothing on the menu in this section yet.
              </p>
              <p className="mt-2 text-[13.5px] text-[#29352B]/60">
                Pick another section, or ask us on WhatsApp.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((dish) => (
                <DishCard key={dish.slug} dish={dish} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Marquee items={["Breakfast", "Lunch", "Dinner", "Pure vegetarian", "JP Nagar 8th Phase"]} />
    </>
  );
}
