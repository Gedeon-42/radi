
import SectionHeading from '../../layouts/SectionHeading'
import { STEPS } from '../../data/data'
function HowItWorks() {
  return (
    <section id="how" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Up and running in a day, not a quarter"
          sub="No consultants. No six-month implementations. Three steps and you're live."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-gray-400 p-7 transition hover:border-white/20"
            >
              <span className=" text-5xl font-extrabold ">{s.n}</span>
              <h3 className="mt-4 text-lg font-semibold ">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-800">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default HowItWorks