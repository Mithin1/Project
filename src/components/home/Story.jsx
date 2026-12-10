import { story, storyImages } from "../../data/site";
import Icon from "../Icon";

export default function Story() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#F8F3E6] py-20 sm:py-28 lg:py-32"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-[#29352B]/10">
            <img
              src={storyImages.room}
              alt="The warm dining room at Udupi Gardenia"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-2 hidden w-[46%] overflow-hidden rounded-[1.6rem] border-4 border-[#F8F3E6] shadow-[0_28px_60px_-32px_rgba(27,48,34,0.6)] sm:block">
            <img
              src={storyImages.plate}
              alt="Idly and vada served with coconut chutney"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#C99A45]" />
            <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E5A1E]">
              {story.eyebrow}
            </p>
          </div>

          <h2 className="mt-5 font-display text-[clamp(1.9rem,1.2rem+2.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#29352B]">
            A <em className="text-[#7E5A1E]">vegetarian</em> kitchen built on{" "}
            <em className="italic">Udupi</em> tradition and everyday{" "}
            <em className="text-[#7E5A1E]">warmth</em>.
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-[#29352B]/70">
            {story.lead}
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {story.features.map((feature) => (
              <div key={feature.title}>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[#29352B]/12 bg-[#F1EAD8] text-[#7E5A1E]">
                  <Icon name={feature.icon} size={17} />
                </span>
                <h3 className="mt-3 font-display text-[17px] text-[#29352B]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#29352B]/60">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
