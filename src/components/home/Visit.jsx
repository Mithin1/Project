import { ArrowUpRight, MapPin } from "lucide-react";
import { site, weekDays } from "../../data/site";

export default function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden bg-[#F8F3E6] py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E5A1E]">
            Visit us
          </p>
          <h2 className="mt-3 max-w-[20ch] font-display text-[34px] leading-[1.08] text-[#29352B] sm:text-[46px]">
            Find us on Gottigere Main Road.
          </h2>
          <p className="mt-4 max-w-[48ch] text-[14.5px] leading-relaxed text-[#29352B]/65">
            Open every day from breakfast to dinner. Walk in with the family, or
            pre-order a pickup from the menu.
          </p>

          <div className="mt-8 rounded-[1.6rem] border border-[#29352B]/10 bg-[#F1EAD8]/70 p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-[20px] text-[#29352B]">{site.openLabel}</p>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#29352B]/45">
                All timings in IST
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[#29352B]/55">{site.hours}</p>
            <ul className="mt-4 divide-y divide-[#29352B]/10 border-t border-[#29352B]/10">
              {weekDays.map((day) => (
                <li
                  key={day}
                  className="flex items-center justify-between py-2 text-[13.5px] text-[#29352B]/75"
                >
                  <span>{day}</span>
                  <span className="tabular-nums">6:00 AM – 10:30 PM</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-start gap-2.5">
            <MapPin size={16} className="mt-0.5 shrink-0 text-[#7E5A1E]" />
            <p className="max-w-[46ch] text-[13.5px] leading-relaxed text-[#29352B]/65">
              {site.address}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={site.directions}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#29352B] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F8F3E6] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Get directions
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#29352B]/25 px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-colors hover:border-[#29352B]/60"
            >
              Open in Maps
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.8rem] border border-[#29352B]/10">
          <iframe
            title="Map to Udupi Gardenia, JP Nagar 8th Phase"
            src={site.mapEmbed}
            loading="lazy"
            className="h-[360px] w-full lg:h-full lg:min-h-[480px]"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
