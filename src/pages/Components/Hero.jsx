import Dashboard from "./Dashboard";

function Hero() {
  return (
    <section id="top" className=" flex flex-col md:flex-row lg:flex-row sm:px-2 md:px-20 gap-10 overflow-hidden pb-24 ">
     

      <div className="relative mt-10 px-4 sm:px-6 lg:px-8">
        <div className=" max-w-2xl">
          <h1 className=" text-3xl font-extrabold tracking-tight  sm:text-4xl lg:text-5xl">
            Run your business smarter.{" "}
            <span className="bg-[#ed7958] bg-clip-text text-transparent">
              Everything in one system.
            </span>
          </h1>

          <p className=" mt-6 max-w-2xl text-lg leading-relaxed">
            RaddiTech brings point of sale, inventory management, sales
            tracking, payments, invoicing and business reporting together in one
            easy-to-use platform.
          </p>

          <div className="mt-10 flex flex-col items-center r gap-4 sm:flex-row">
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-[#ed7958] px-7 py-3.5 text-sm font-semibold text-white transition  sm:w-auto"
            >
              Book a demo
            </a>
          </div>
          {/* <p className="mt-4 text-xs text-slate-500">Free 14-day trial · No credit card required · Cancel anytime</p> */}
        </div>
      </div>
       <Dashboard />
    </section>
  );
}

export default Hero;
