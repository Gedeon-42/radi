import { useState } from "react";
import SectionHeading from "../../layouts/SectionHeading";
import I from "../../layouts/IconSystem";
import { PATHS, PLANS } from "../../data/data";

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

export default Pricing