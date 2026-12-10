import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { gallery } from "../../data/site";

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((i) => (i + 1) % gallery.length);
      if (event.key === "ArrowLeft")
        setActive((i) => (i - 1 + gallery.length) % gallery.length);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      <section id="gallery" className="relative bg-[#F8F3E6] py-20 sm:py-28">
        <div className="shell">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E5A1E]">
            Photo gallery
          </p>
          <h2 className="mt-3 max-w-[20ch] font-display text-[34px] leading-[1.08] text-[#29352B] sm:text-[46px]">
            A look at the food and the room.
          </h2>
          <p className="mt-4 max-w-[52ch] text-[14.5px] leading-relaxed text-[#29352B]/65">
            Everything is cooked fresh in our own kitchen, every day. Tap any photograph
            to see it larger.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setActive(index)}
                className="group relative overflow-hidden rounded-[1.4rem] border border-[#29352B]/10"
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#29352B]/85 to-transparent p-4 text-left text-[11px] font-semibold text-[#F8F3E6] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#29352B]/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[active].caption}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white/60 hover:text-white"
            aria-label="Close photo"
          >
            <X size={18} />
          </button>
          <figure
            className="max-h-full w-full max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={gallery[active].img}
              alt={gallery[active].caption}
              className="mx-auto max-h-[78vh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="mt-4 text-center text-[12.5px] uppercase tracking-[0.16em] text-[#F8F3E6]/70">
              {gallery[active].caption}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
