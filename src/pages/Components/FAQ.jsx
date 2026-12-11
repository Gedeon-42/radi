import { useState } from "react";
import SectionHeading from "../../layouts/SectionHeading";
import { FAQS } from "../../data/data";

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

export default FAQ