import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import CartDrawer, { CartToast } from "./components/CartDrawer";
import Marquee from "./components/Marquee";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import { marqueeBottom } from "./data/site";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Marquee items={marqueeBottom} tone="deep" />
      <SiteFooter />
      <CartDrawer />
      <CartToast />
    </>
  );
}
