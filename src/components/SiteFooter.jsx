import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { site, whatsappLink } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

const COLUMNS = [
  {
    title: "Visit",
    body: site.address,
    link: { href: site.directions, label: "Get directions" },
  },
  {
    title: "Hours",
    body: `${site.openLabel}\n${site.hours}`,
    link: { href: site.maps, label: "Open in Maps" },
  },
];

const MENU_LINKS = [
  { to: "/menu", label: "Full menu" },
  { to: "/#story", label: "Our story" },
  { to: "/#gallery", label: "Gallery" },
  { to: "/#reviews", label: "Guest book" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#285943] text-[#F8F3E6]">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#E4C486]">
              Pure vegetarian
            </p>
            <p className="mt-3 max-w-[18ch] font-display text-[34px] leading-[1.05] sm:text-[42px]">
              Udupi Gardenia, every day.
            </p>
            <p className="mt-5 max-w-[42ch] text-[14px] leading-relaxed text-[#F8F3E6]/70">
              Traditional Udupi cooking, ghee dosas and wholesome meals in JP Nagar 8th
              Phase. Walk in with the family, or pre-order a pickup on WhatsApp.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C99A45] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#29352B] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={15} />
              Order on WhatsApp
            </a>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#F8F3E6]/45">
                {column.title}
              </p>
              <p className="mt-4 whitespace-pre-line text-[13.5px] leading-relaxed text-[#F8F3E6]/80">
                {column.body}
              </p>
              <a
                href={column.link.href}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 text-sm text-[#F8F3E6]/60 transition-colors hover:text-[#F8F3E6]"
              >
                {column.link.label}
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          ))}

          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#F8F3E6]/45">
              Menu
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {MENU_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13.5px] text-[#F8F3E6]/80 transition-colors hover:text-[#F8F3E6]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Udupi Gardenia · Bengaluru</p>
          <p>Breakfast · Lunch · Dinner</p>
        </div>
      </div>
    </footer>
  );
}
