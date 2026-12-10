import Hero from "../components/home/Hero";
import Story from "../components/home/Story";
import Kitchen from "../components/home/Kitchen";
import Combo from "../components/home/Combo";
import Gallery from "../components/home/Gallery";
import GuestBook from "../components/home/GuestBook";
import Visit from "../components/home/Visit";
import Marquee from "../components/Marquee";
import { marqueeTop } from "../data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marqueeTop} />
      <Story />
      <Kitchen />
      <Combo />
      <Gallery />
      <GuestBook />
      <Visit />
    </>
  );
}
