import { useState } from "react";
import Hero from "./Components/Hero";
import Navbar from "../layouts/Navbar";
import Features from "./Components/Features";
import SectionHeading from "../layouts/SectionHeading";
import I from "../layouts/IconSystem";
import { PATHS } from "../data/data";
import Footer from "../layouts/Footer";
import HowItWorks from "./Components/HowItWorks";
import MultiBranch from "./Components/MultiBranch";
const Star = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4 text-amber-400"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.533 1.652l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.486c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.638-.545.3-1.585-.533-1.652l-4.753-.381-1.833-4.401Z"
    />
  </svg>
);

const STATS = [
  { value: "12,000+", label: "businesses run on Branchly" },
  { value: "4.9/5", label: "average customer rating" },
  { value: "99.9%", label: "uptime SLA" },
  { value: "38%", label: "fewer stock-outs in 3 months" },
];
const PLANS = [
  {
    name: "Starter",
    tagline: "For single-location shops getting started",
    monthly: 25000,
    annual: 25000,
    features: [
      "1 branch",
      "Up to 3 staff accounts",
      "Order & inventory management",
      "Standard business reports",
      "Email support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Growth",
    tagline: "For growing brands with multiple outlets",
    monthly: 35000,
    annual: 35000,
    popular: true,
    features: [
      "Up to 5 branches",
      "Unlimited staff & role permissions",
      "Advanced business reports",
      "Payment tracking & reminders",
      "Multi-branch dashboard",
      "Priority chat support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    tagline: "For chains that need custom control",
    monthly: null,
    annual: null,
    features: [
      "Unlimited branches",
      
      "Dedicated account manager",
      "Advanced security & audit logs",
      "Onboarding & training",
    ],
    cta: "Talk to sales",
  },
];

const FAQS = [
  {
    q: "Do I need special hardware?",
    a: "No. Radditec POS runs in the browser on tablets, phones and laptops you already have. Receipts print on standard 80 mm or 58 mm thermal printers.",
  },
  {
    q: "Are receipts EBM fiscal receipts?",
    a: "No. Radditec POS receipts are for your guests and your records. Keep issuing fiscal receipts from your EBM as RRA requires.",
  },
  {
    q: "How does payment tracking work?",
    a: "Record cash, card, wallet or credit sales. Partial payments are tracked against each invoice, and automated reminders are sent for overdue amounts — so you always know exactly who owes what.",
  },
  {
    q: "Can my staff have limited access?",
    a: "Absolutely. Role-based permissions let cashiers sell, managers approve refunds and purchases, and owners see everything — including audit logs of every action.",
  },
  {
    q: "What happens when the trial ends?",
    a: "You can continue using Radditec POS by subscribing to a plan. Your data will remain intact, and you can pick up right where you left off.",
  },
];

/* ========================== MULTI-BRANCH SPOTLIGHT ======================== */

/* ================================ PRICING ================================= */
function Pricing() {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that scales with you"
          
        />

       

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                p.popular
                  ? "border-indigo-500/50 bg-gradient-to-b from-indigo-500/15 to-transparent shadow-xl shadow-indigo-500/10"
                  : "border-gray-300 ]"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-orange-500 to-orange-700 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-800">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                {p.monthly ? (
                  <>
                    <span className="text-3xl font-bold ">
                      {annual ? p.annual : p.monthly} Rwf
                    </span>
                    <span className="text-sm text-slate-900">/month</span>
                  </>
                ) : (
                  <span className="text-4xl font-extrabold">Custom</span>
                )}
              </div>
              {/* <p className="mt-1  text-slate-800">
                {p.monthly
                  ? annual
                    ? "Billed annually"
                    : "Billed monthly"
                  : "Tailored to your business"}
              </p> */}
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <I d={PATHS.check} className="mt-0.5 h-4 w-4 shrink-0 " />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#top"
                className={`mt-7 inline-flex justify-center rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  p.popular
                    ? "bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                    : "border border-gray-600 bg-gray-700 text-white hover:bg-gray-600"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions? Answers."
          sub="Everything you need to know before getting started."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {FAQS.map((f, i) => (
            <div
              key={f.q}
              className="overflow-hidden rounded-2xl cursor-pointer border border-grey-200 bg-gray-100"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center cursor-pointer justify-between px-6 py-5 text-left"
              >
                <span className="font-medium ">{f.q}</span>
                <span
                  className={`ml-4 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-lg leading-none  transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <p className="px-6 pb-6 leading-relaxed text-slate-700">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4  sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-slate-800  px-6 py-16 text-center sm:px-16 sm:py-20">
         
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-white text-3xl font-bold tracking-tight  sm:text-4xl">
              Ready to run your business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white text-lg leading-relaxed ">
              Join Other businesses saving more hours a week on orders,
              inventory and payments. Set up in a day — see results this week.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                talk to sales
              </a>
            
            </div>
           
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage2() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased ">
      <Navbar/>
      <main>
        <Hero />
        {/* <LogoCloud /> */}
        <Features />
        <HowItWorks />
        <MultiBranch />
        {/* <Testimonials /> */}
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

