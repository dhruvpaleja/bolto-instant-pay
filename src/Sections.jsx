import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LAUNCH, PEOPLE, STEPS, usd } from "./data.js";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import { reduce } from "./Hero.jsx";

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink px-4 py-2.5 text-center text-[12px] text-white/85">
      <span className="mono mr-3 text-[11px] text-blue2">Concept</span>
      <span className="sm:hidden">Not bolto.com · by Dhruv Paleja</span>
      <span className="hidden sm:inline">Not bolto.com. A concept by Dhruv Paleja, built on public pages read on 7 Dec 2026. Nothing here sends or pays.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-[38px] z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-1 text-[22px] font-semibold tracking-[-0.04em] text-blue">
          bolto
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden><path d="M14 2 5 14h6l-2 8 10-13h-6z" fill="currentColor" /></svg>
          <span className="ml-3 hidden border-l border-line pl-3 text-[12.5px] font-normal tracking-normal text-mute sm:inline">concept by Dhruv</span>
        </a>
        <nav className="flex items-center gap-2">
          <a href="#today" className="hidden px-3 py-2 text-[14.5px] text-ink2 hover:text-ink md:inline">Today</a>
          <a href="#page" className="hidden px-3 py-2 text-[14.5px] text-ink2 hover:text-ink md:inline">The page</a>
          <a href="#handoff" className="hidden px-3 py-2 text-[14.5px] text-ink2 hover:text-ink md:inline">Handoff</a>
          <a href="#about" className="mono inline-flex h-[36px] items-center gap-2 rounded-[4px] bg-sky px-3.5 text-[12px] text-blue">About me <span className="key">A</span></a>
        </nav>
      </div>
    </header>
  );
}

const LOGOS = ["proception", "nara", "arga-labs", "metal-america", "dipole-labs", "trivelta", "happyrobot", "moatable", "permute"];
const WORDS = ["EMPLOYEE PAID", "VISA CHECKED", "FUNDS RELEASED", "CONTRACT SIGNED", "COMPLIANCE PASSED", "PAYROLL READY"];

export function Marquee() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <section aria-label="Bolto customers" className="marquee overflow-hidden border-y border-line bg-white py-7">
      <div className="track flex w-max items-center gap-14">
        {row.map((l, i) => (
          <span key={i} className="flex items-center gap-14">
            <img src={`./img/logo-${l}.svg`} alt={l.replace("-", " ")} className="h-[22px] w-auto opacity-70 grayscale" />
            <span className="mono text-[11px] text-blue/60">{WORDS[i % WORDS.length]}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function H({ k, children, sub, id }) {
  return (
    <Reveal>
      <p id={id} className="mono text-[12px] text-blue">{k}</p>
      <h2 className="kin mt-3 max-w-[880px] text-[clamp(32px,4.2vw,60px)] leading-[1.02]">{children}</h2>
      {sub && <p className="mt-5 max-w-[660px] text-[16.5px] leading-[1.65] text-ink2">{sub}</p>}
    </Reveal>
  );
}

export function Today() {
  return (
    <section id="today" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <H k="What's there today" sub="The launch is the first thing on bolto.com. Click it and you get a short post. Its last line asks people to email you, and its country count doesn't match your pricing page.">
        Your newest launch has no page.
      </H>
      <div className="mt-12 space-y-4">
        <Reveal className="card overflow-hidden rounded-[10px]">
          <p className="mono border-b border-line px-4 py-2.5 text-[11px] text-mute">1 · The homepage banner</p>
          <img src="./img/today-banner.png" alt="bolto.com banner: NEW Bolto Instant Pay for Global Contractors, Read the Announcement" className="w-full" />
        </Reveal>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal delay={0.05} className="card overflow-hidden rounded-[10px]">
            <p className="mono border-b border-line px-4 py-2.5 text-[11px] text-mute">2 · Where it lands: the end of the launch post</p>
            <img src="./img/today-blog.png" alt="Get started: drop us a line at info@bolto.com" className="w-full" />
            <p className="border-t border-line px-4 py-3 text-[13.5px] leading-[1.55] text-ink2">No form, no demo, no pricing, no country list. A buyer who is ready has to write an email.</p>
          </Reveal>
          <Reveal delay={0.1} className="card overflow-hidden rounded-[10px]">
            <p className="mono border-b border-line px-4 py-2.5 text-[11px] text-mute">3 · Two numbers for the same thing</p>
            <div className="grid grid-cols-2 divide-x divide-line">
              <div className="p-5"><p className="kin text-[46px] leading-none">{LAUNCH.countries}</p><p className="mt-2 text-[13px] text-ink2">countries, in the launch post</p></div>
              <div className="p-5"><p className="kin text-[46px] leading-none text-red">{LAUNCH.pricingSays}</p><p className="mt-2 text-[13px] text-ink2">countries, on the pricing page</p></div>
            </div>
            <img src="./img/today-pricing.png" alt="Pricing page line: instantaneous contractor payments in 150+ countries" className="w-full border-t border-line" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const METHODS = [["Bank", "Straight to their bank account"], ["Card", "To a debit card"], ["Crypto", "To a wallet they choose"]];

function Tracker() {
  const [who, setWho] = useState(0);
  const [method, setMethod] = useState("Bank");
  const [slow, setSlow] = useState(false);
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  const p = PEOPLE[who];
  useEffect(() => {
    if (reduce()) { setStep(3); return; }
    setStep(-1);
    const ids = [0, 1, 2, 3].map((s) => setTimeout(() => setStep(s), 500 + s * (slow && s === 3 ? 1900 : 750)));
    return () => ids.forEach(clearTimeout);
  }, [who, method, slow, run]);
  const t = (s) => (slow && s === 3 ? "tomorrow, 9:00" : `0:0${Math.min(9, s * 2 + 1)}`);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1.05fr]">
      <div className="space-y-5">
        <div>
          <p className="mono text-[11px] text-mute">Who are you paying?</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {PEOPLE.map((x, i) => (
              <button key={x.name} type="button" onClick={() => setWho(i)}
                className={`flex items-center gap-2 rounded-[6px] border px-2.5 py-2 text-left text-[13px] transition ${who === i ? "border-blue bg-sky2" : "border-line bg-white hover:border-blue/40"}`}>
                <span className="mono flex h-6 w-7 shrink-0 items-center justify-center rounded-[3px] bg-sky text-[10px] text-blue" aria-hidden>{x.flag}</span><span className="truncate">{x.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mono text-[11px] text-mute">How do they want it?</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {METHODS.map(([m, d]) => (
              <button key={m} type="button" onClick={() => setMethod(m)}
                className={`rounded-[6px] border px-3 py-2.5 text-left transition ${method === m ? "border-blue bg-sky2" : "border-line bg-white hover:border-blue/40"}`}>
                <span className="block text-[14px] font-medium">{m}</span><span className="block text-[11.5px] leading-[1.35] text-mute">{d}</span>
              </button>
            ))}
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-[6px] border border-line bg-white p-3">
          <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="mt-1 h-4 w-4 accent-[#1767ad]" />
          <span className="text-[13.5px] leading-[1.5] text-ink2"><b className="text-ink">Show the rare slow one.</b> Your post says {LAUNCH.realtime} settle in real time and the rest the next day. The page should show that case too, honestly.</span>
        </label>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="mono inline-flex h-[42px] items-center gap-2 rounded-[4px] bg-ink px-5 text-[12px] text-white hover:bg-ink2">Send again</button>
      </div>

      <div className="card rounded-[10px] p-5">
        <div className="flex items-center justify-between">
          <p className="mono text-[11px] text-mute">What {p.name} sees</p>
          <p className="mono text-[11px] text-mute">{p.country}</p>
        </div>
        <p className="mt-3 text-[15px] text-ink2">Payment from <b className="text-ink">Your company</b></p>
        <p className="kin tnum mt-1 text-[48px] leading-none">{usd(p.amt)}<span className="mono ml-2 align-middle text-[13px] tracking-[0.06em] text-mute">USD → {p.cur}</span></p>
        <p className="mt-1 text-[13px] text-mute">{p.role} · paid by {method.toLowerCase()}</p>
        <ol className="mt-6 space-y-0">
          {STEPS.map(([k, d], s) => {
            const on = step >= s, cur = step === s && s < 3, last = s === 3;
            const late = last && slow;
            return (
              <li key={k} className="grid grid-cols-[22px_1fr_auto] gap-3">
                <div className="flex flex-col items-center">
                  <motion.span animate={{ scale: on ? 1 : 0.7 }} className={`mt-1 flex h-[14px] w-[14px] items-center justify-center rounded-full border-2 ${on ? (last ? (late ? "border-amber bg-amber" : "border-go bg-go") : "border-blue bg-blue") : "border-line bg-white"}`} />
                  {!last && <span className={`w-[2px] flex-1 ${step > s ? "bg-blue" : "bg-line"}`} />}
                </div>
                <div className="pb-5">
                  <p className={`mono text-[11.5px] ${on ? (last ? (late ? "text-amber" : "text-go") : "text-blue") : "text-mute"}`}>{late && on ? "ARRIVING TOMORROW" : k}{cur && <span className="pulse"> …</span>}</p>
                  <p className="text-[13.5px] text-ink2">{late && on ? "This bank doesn't take instant payments. It lands next business morning, and we'll tell you when." : d}</p>
                </div>
                <p className="mono tnum pt-0.5 text-[11px] text-mute">{on ? t(s) : ""}</p>
              </li>
            );
          })}
        </ol>
        <AnimatePresence>
          {step === 3 && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: easeOut }}
              className={`rounded-[6px] px-3 py-2.5 text-[13px] ${slow ? "bg-amber2 text-amber" : "bg-go2 text-go"}`}>
              {slow ? "No guessing: one honest date, and a message when it lands." : `${p.name} doesn't have to email anyone to ask where the money is.`}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const FAQ = [
  ["Which countries can I pay?", `Contractors in ${LAUNCH.countries} countries. (Bolto to confirm: the pricing page says ${LAUNCH.pricingSays}. Pick one number and use it everywhere.)`],
  ["How fast is “instant”?", `${LAUNCH.realtime} of payments settle in real time. The rest arrive same day or next day, and the tracker shows the exact date.`],
  ["How do my contractors get paid?", "By bank transfer, card or crypto, whichever they pick."],
  ["Is it a separate product?", "No. It's part of Bolto Global HR, so contracts, compliance checks and payouts sit in one place."],
  ["What does it cost?", "Included in Bolto plans. (Bolto to confirm any per-payout fee and show it here.)"],
];

function Faq() {
  const [o, setO] = useState(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {FAQ.map(([q, a], i) => (
        <div key={q}>
          <button type="button" onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 py-4 text-left text-[16px] font-medium">
            {q}<span className={`mono text-[14px] text-blue transition ${o === i ? "rotate-45" : ""}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {o === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: easeOut }} className="overflow-hidden pb-4 text-[14.5px] leading-[1.6] text-ink2">{a}</motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function Start() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex w-full max-w-[460px] flex-col gap-2 rounded-[6px] border border-white/20 bg-white/10 p-1.5 sm:flex-row">
      <input type="email" required placeholder="What's your work email?" aria-label="Work email" className="h-[44px] flex-1 rounded-[4px] bg-transparent px-3 text-[15px] text-white placeholder:text-white/60 focus:outline-none" />
      <button className="mono h-[44px] rounded-[4px] bg-sky px-4 text-[12px] text-blue">{sent ? "Concept only" : "Get Instant Pay →"}</button>
    </form>
  );
}

export function Page() {
  return (
    <section id="page" className="border-t border-line bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <H k="The page · bolto.com/instant-pay" sub="Built to sit next to your Payroll and Global HR pages. The middle of it is a demo: pick a person, pick how they get paid, and watch what they see. That's the black-box problem from your own post, solved on screen.">
          Show the money moving. Don't describe it.
        </H>
        <Reveal className="relative mt-12 overflow-hidden rounded-[12px] bg-blue text-white">
          <div aria-hidden className="absolute inset-0 opacity-[.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="mono text-[11px] text-white/80">Instant Pay by Bolto</p>
              <p className="kin mt-3 text-[clamp(34px,4.4vw,62px)] leading-[0.98]">Pay anyone, anywhere, today.</p>
              <p className="mt-4 max-w-[460px] text-[16px] leading-[1.6] text-white/90">Your contractors in {LAUNCH.countries} countries get paid by bank, card or crypto, and can see exactly where their money is. {LAUNCH.realtime} of payments land in real time.</p>
              <div className="mt-7"><Start /></div>
            </div>
            <img src="./img/instant-pay-newsroom-cover.webp" alt="Bolto Instant Pay cards" className="w-full rounded-[8px] bg-white/90" />
          </div>
        </Reveal>
        <Reveal className="mt-6 rounded-[12px] border border-line bg-paper p-5 sm:p-8">
          <p className="mono text-[11px] text-blue">Try it · where's my money?</p>
          <p className="mt-2 max-w-[640px] text-[15px] text-ink2">Your post: “{LAUNCH.quote}” This is the answer, from the worker's side.</p>
          <div className="mt-6"><Tracker /></div>
        </Reveal>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1fr_1fr]">
          <Reveal className="card overflow-hidden rounded-[12px]">
            <img src="./img/hero-admin-v3-poster.webp" alt="Bolto payroll admin screen" className="w-full" />
            <div className="p-5">
              <p className="mono text-[11px] text-blue">For the person running payroll</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink2">Approve a pay run once. Bolto checks each contract and tax detail, then pays everyone in their own currency. One screen shows who's paid and who's still on the way.</p>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="card rounded-[12px] p-5 sm:p-7">
            <p className="mono text-[11px] text-blue">Questions buyers ask first</p>
            <div className="mt-3"><Faq /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const STATES = [
  ["Loading", "Skeleton rows, the pay-run total already shown", "bg-line"],
  ["Empty", "“No contractors yet”, with one button to add the first", "bg-sky"],
  ["Error", "Which person, why it stopped, the one fix, in plain words", "bg-[#f6dada]"],
  ["Success", "Paid, the time it landed, and the receipt", "bg-go2"],
];
const TOKENS = [["Ink", "#171717"], ["Blue", "#1767ad"], ["Sky", "#ddecff"], ["Paper", "#fafafa"], ["Red", "#ad2929"], ["Go", "#2c8a55"]];

export function Handoff() {
  return (
    <section id="handoff" className="grid-bg border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <H k="Handoff" sub="Your job post asks for loading, empty, error and success states, design tokens, and pages that turn interest into calls. Here they are for this page.">
          Ready to ship, not just to look at.
        </H>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
          <Reveal className="card rounded-[10px] p-5">
            <p className="mono text-[11px] text-mute">Tracker states</p>
            <ul className="mt-4 space-y-3">{STATES.map(([a, b, c]) => (
              <li key={a} className="grid grid-cols-[10px_1fr] gap-3"><span className={`mt-1.5 h-2.5 w-2.5 rounded-[2px] ${c}`} /><span className="text-[13.5px]"><b>{a}.</b> <span className="text-ink2">{b}</span></span></li>
            ))}</ul>
          </Reveal>
          <Reveal delay={0.05} className="card rounded-[10px] p-5">
            <p className="mono text-[11px] text-mute">Tokens (from bolto.com)</p>
            <div className="mt-4 grid grid-cols-3 gap-2">{TOKENS.map(([n, c]) => (
              <div key={n}><span className="block h-10 rounded-[4px] border border-line" style={{ background: c }} /><p className="mt-1 text-[12px] font-medium">{n}</p><p className="mono text-[10px] text-mute">{c}</p></div>
            ))}</div>
            <p className="mt-4 text-[12.5px] text-ink2">Type: Saans and Saans Mono on your site. This concept uses Inter Tight and JetBrains Mono as open stand-ins.</p>
          </Reveal>
          <Reveal delay={0.1} className="card rounded-[10px] p-5">
            <p className="mono text-[11px] text-mute">Wiring</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink2">
              <li>The homepage banner links here, not to the post.</li>
              <li>The email box creates a lead and books the call, same as “Get started”.</li>
              <li>Track: demo played, person picked, method picked, email sent.</li>
              <li>One country number, set in one place, used on every page.</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <img src="./img/footer-texture-2x.webp" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-[.07]" />
      <div className="relative mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <Reveal>
          <p className="mono text-[12px] text-blue2">Dhruv Paleja · Mumbai · remote</p>
          <h2 className="kin mt-4 text-[clamp(32px,4.6vw,64px)] leading-[1.02]">It's yours free if you want it.</h2>
          <p className="mx-auto mt-6 max-w-[620px] text-[16.5px] leading-[1.7] text-white/80">
            I've built for the web for five years, edited video for two, and run SEO and paid ads. I made this for the Design Engineer role because it's the kind of page the role is for. I can start right away, remote, full-time or on a trial project.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=instant%20pay%20page" className="mono group inline-flex h-[48px] items-center justify-center gap-2 rounded-[4px] bg-sky px-6 text-[13px] text-blue">chindhru@gmail.com <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></a>
            <a href="https://github.com/dhruvpaleja" className="mono inline-flex h-[48px] items-center justify-center rounded-[4px] border border-white/25 px-6 text-[13px] text-white hover:border-white/50">github.com/dhruvpaleja</a>
          </div>
          <p className="mt-10 text-[12px] text-white/45">Art, screenshots and customer logos belong to Bolto and are used only to show the concept in context.</p>
        </Reveal>
      </div>
    </section>
  );
}
