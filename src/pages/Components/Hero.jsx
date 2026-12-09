import Dashboard from "./Dashboard";

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden  pt-36 pb-24 sm:pt-44">
      {/* Background glows */}
      {/* <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gray-200/20 blur-3xl" />
        <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute top-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div> */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight  sm:text-4xl lg:text-5xl">
            Run your business smarter.{" "}
            <span className="bg-[#ed7958] bg-clip-text text-transparent">
              Everything in one system.
            </span>
          </h1>


          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">
RaddiTech brings point of sale, inventory management, sales tracking, payments, invoicing and business reporting together in one easy-to-use platform.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#how"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-[#ed7958] px-7 py-3.5 text-sm font-semibold text-white transition  sm:w-auto"
            >
              Book a demo
            </a>
          </div>
          {/* <p className="mt-4 text-xs text-slate-500">Free 14-day trial · No credit card required · Cancel anytime</p> */}
        </div>

        <Dashboard/>

        {/* Stats */}
        {/* <div className="mt-20 grid grid-cols-2 gap-8 border-t border-gray-200 pt-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold  sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1  text-slate-800">{s.label}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}

export default Hero