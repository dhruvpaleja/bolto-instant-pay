import { useEffect } from "react";
import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Today, Page, Handoff, Final } from "./Sections.jsx";

// Keyboard hints, like bolto.com's L / B keys: T jumps to "today", A to "about".
function Keys() {
  useEffect(() => {
    const on = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
      const id = { t: "#today", a: "#about" }[e.key.toLowerCase()];
      const el = id && document.querySelector(id);
      if (el) window.__lenis ? window.__lenis.scrollTo(el, { offset: -90 }) : el.scrollIntoView();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Keys />
      <Strip />
      <Nav />
      <main className="pt-8">
        <Hero />
        <Marquee />
        <Today />
        <Page />
        <Handoff />
        <Final />
      </main>
    </>
  );
}
