import { ArrowUpRight, Star } from "lucide-react";
import { site } from "../../data/site";

export default function GuestBook() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#F1EAD8] py-20 sm:py-28">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#29352B]/12 bg-[#F8F3E6]/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7E5A1E]">
            <Star size={11} className="fill-[#C99A45] text-[#C99A45]" />
            Guest book
          </span>
          <h2 className="mt-4 font-display text-[34px] leading-[1.08] text-[#29352B] sm:text-[46px]">
            Our guest book is open.
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-[14.5px] leading-relaxed text-[#29352B]/65">
            We only publish reviews our guests actually left us — nothing here is written
            by the restaurant. Share your visit on Google and it can be published here once
            verified.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.reviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#29352B] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Write a review
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#29352B]/25 px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-colors hover:border-[#29352B]/60"
            >
              See us on Google Maps
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
          <p className="mt-6 text-[13px] leading-relaxed text-[#29352B]/55">
            We only publish reviews our guests actually left us — nothing here is written
            by the restaurant. Share your visit on Google and it can be published here
            once verified.
          </p>
        </div>
      </div>
    </section>
  );
}
