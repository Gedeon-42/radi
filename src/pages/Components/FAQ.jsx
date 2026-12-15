import { useState } from "react";

import { faqs } from "../../data/data";
import { ArrowRight,Plus } from "lucide-react";



function FaqItem({ q, a, }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="text-base font-semibold">{q}</span>
        <Plus className={"h-5 w-5 shrink-0 text-primary transition-transform duration-300 " + (open ? "rotate-45" : "")} />
      </button>
      <div className={"grid transition-all duration-300 " + (open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <p className="overflow-hidden pr-10 text-sm leading-relaxed text-foreground/70">{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  
  const btn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary  px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Questions</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">Frequently asked questions</h2>
            <p className="mt-4 text-foreground/60">Everything business owners ask us before switching to Radi. Still unsure? Call us and we will walk you through it.</p>
            <a href="#contact" className={btn + " mt-8"}>Ask our team <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="divide-y border-y">
            {faqs.map((f, i) => <FaqItem key={f.q} {...f} defaultOpen={i === 0} />)}
          </div>
        </div>
      </section>
  );
}

export default FAQ