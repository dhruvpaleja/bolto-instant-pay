// Facts below are from bolto.com, read on 7 Dec 2026:
// /blog/instant-pay-launch ("Introducing Instant Pay by Bolto", 1 Oct) and /pricing.
export const LAUNCH = {
  countries: "190+",
  realtime: "95%",
  methods: ["Bank", "Card", "Crypto"],
  pricingSays: "150+",
  quote: "You send money, and your workers are left wondering where it is and when it will arrive.",
  cta: "drop us a line at info@bolto.com",
};

// Demo people and amounts are made up for the prototype. Currencies are real.
export const PEOPLE = [
  { name: "Maria", role: "Product designer", city: "Manila", country: "Philippines", flag: "PH", cur: "PHP", amt: 2400 },
  { name: "Arjun", role: "Backend engineer", city: "Bengaluru", country: "India", flag: "IN", cur: "INR", amt: 3800 },
  { name: "Tolu", role: "Data analyst", city: "Lagos", country: "Nigeria", flag: "NG", cur: "NGN", amt: 2100 },
  { name: "Lucas", role: "iOS engineer", city: "São Paulo", country: "Brazil", flag: "BR", cur: "BRL", amt: 4200 },
  { name: "Wanjiru", role: "Support lead", city: "Nairobi", country: "Kenya", flag: "KE", cur: "KES", amt: 1900 },
  { name: "Kasia", role: "QA engineer", city: "Kraków", country: "Poland", flag: "PL", cur: "PLN", amt: 3300 },
  { name: "Diego", role: "Recruiter", city: "Mexico City", country: "Mexico", flag: "MX", cur: "MXN", amt: 2600 },
  { name: "Sofía", role: "Content writer", city: "Buenos Aires", country: "Argentina", flag: "AR", cur: "ARS", amt: 1700 },
];

// What the worker sees, step by step. Status words are the ones bolto.com already uses in its hero.
export const STEPS = [
  ["APPROVED", "Your company approved the payment"],
  ["COMPLIANCE PASSED", "Contract and tax details checked"],
  ["FUNDS RELEASED", "Money is on its way"],
  ["EMPLOYEE PAID", "In your account"],
];

export const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
