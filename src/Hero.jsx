import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PEOPLE, STEPS, usd } from "./data.js";
import { easeOut, Arrow } from "./motion.jsx";

export const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CITIES = ["Manila", "Lagos", "Bengaluru", "São Paulo", "Nairobi"];

function City() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const t = setInterval(() => setI((v) => (v + 1) % CITIES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block min-w-[4ch] text-blue">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="inline-block" initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, ease: "easeIn" } }} transition={{ duration: 0.6, ease: easeOut }}>
          {CITIES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Live element: a pay run going out. Each row walks through the four statuses on its own clock. */
function Feed() {
  const [t0] = useState(() => Date.now());
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (reduce()) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);
  const rows = PEOPLE.slice(0, 5);
  const cycle = 14000;
  const el = reduce() ? 99999 : (now - t0) % cycle;
  return (
    <div className="card overflow-hidden rounded-[10px]">
      <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-3">
        <p className="mono text-[11px] text-ink2">Contractor pay run · demo</p>
        <p className="mono flex items-center gap-1.5 text-[11px] text-go"><span className="pulse h-1.5 w-1.5 rounded-full bg-go" />live</p>
      </div>
      <ul>
        {rows.map((p, k) => {
          const start = 600 + k * 1300;
          const s = Math.max(0, Math.min(3, Math.floor((el - start) / 900)));
          const begun = el >= start;
          const done = begun && s === 3;
          const secs = begun ? Math.min(((el - start) / 1000), 2.7).toFixed(1) : "0.0";
          return (
            <li key={p.name} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-line px-4 py-3 last:border-0">
              <span className="mono flex h-7 w-8 items-center justify-center rounded-[3px] bg-sky text-[10.5px] text-blue" aria-hidden>{p.flag}</span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium">{p.name} <span className="text-mute">· {p.city}</span></p>
                <div className="mt-1.5 grid grid-cols-4 gap-1">
                  {STEPS.map((_, j) => (
                    <span key={j} className={`h-[3px] rounded-full transition-colors duration-300 ${begun && j <= s ? (done ? "bg-go" : "bg-blue") : "bg-line"}`} />
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="tnum text-[14px] font-semibold">{usd(p.amt)} <span className="mono text-[10px] text-mute">→ {p.cur}</span></p>
                <p className={`mono text-[10px] ${done ? "text-go" : begun ? "text-blue" : "text-mute"}`}>{begun ? STEPS[s][0] : "QUEUED"}{done && ` · ${secs}s`}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-line bg-paper px-4 py-2.5 text-[11.5px] text-mute">Made-up people and amounts. Timing is sped up for the demo.</p>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ty = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cy = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const iy = useTransform(scrollYProgress, [0, 1], [0, 140]);
  return (
    <section ref={ref} id="top" className="grid-bg relative overflow-hidden pb-20 pt-[120px] sm:pb-28 sm:pt-[150px]">
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr]">
        <motion.div style={{ y: ty }}>
          <p className="rise mono text-[12px] text-blue">Instant Pay · for the Design Engineer role</p>
          <h1 className="rise kin mt-5 text-[clamp(40px,5.6vw,84px)] leading-[0.98]" style={{ animationDelay: ".06s" }}>
            Your contractor in <City /> just got paid.
          </h1>
          <p className="rise mt-6 max-w-[540px] text-[17px] leading-[1.6] text-ink2" style={{ animationDelay: ".16s" }}>
            Instant Pay is Bolto's newest launch. Right now the banner on your homepage opens a blog post that ends with an email address. I built the page it deserves: finished, in your look, with a demo people can play with before they book a call.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
            <a href="#page" className="mono group inline-flex h-[46px] items-center justify-center gap-2 rounded-[4px] bg-blue px-6 text-[13px] text-white transition hover:bg-blue2">See the page <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></a>
            <a href="#today" className="mono inline-flex h-[46px] items-center justify-center gap-2 rounded-[4px] bg-sky px-6 text-[13px] text-blue transition hover:bg-[#cfe3ff]">What's there today <span className="key">T</span></a>
          </div>
        </motion.div>
        <div className="relative">
          <motion.img style={{ y: iy }} src="./img/instant-pay-newsroom-cover.webp" alt="" aria-hidden className="pointer-events-none absolute -right-40 -top-28 hidden w-[760px] max-w-none opacity-60 lg:block" />
          <motion.div style={{ y: cy }} className="relative">
            <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.25, ease: easeOut }}>
              <Feed />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
