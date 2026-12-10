import { ArrowUpRight, Clock } from "lucide-react";
import { combo, site } from "../../data/site";

export default function Combo() {
  return (
    <section className="relative overflow-hidden bg-[#285943] py-20 text-[#F8F3E6] sm:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#E4C486]">
            {combo.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[34px] leading-[1.06] sm:text-[48px]">
            Ghee masala dosa
            <span className="mx-2 text-[#E4C486]">+</span>
            filter coffee
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <span className="font-display text-[30px] text-[#E4C486]">₹{combo.price}</span>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F8F3E6]/50">
              combo price
            </span>
          </div>
          <p className="mt-5 max-w-[48ch] text-[14.5px] leading-relaxed text-[#F8F3E6]/75">
            {combo.text}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F8F3E6]/25 px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6]/75">
            <Clock size={13} />
            {combo.available}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={combo.orderUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C99A45] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Order the combo
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F8F3E6]/30 px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6]/85 transition-colors hover:border-[#F8F3E6]/70 hover:text-[#F8F3E6]"
            >
              See the restaurant
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="order-1 overflow-hidden rounded-[2rem] border border-white/10 lg:order-2">
          <img
            src={combo.img}
            alt="Ghee masala dosa with a davara of filter coffee"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
