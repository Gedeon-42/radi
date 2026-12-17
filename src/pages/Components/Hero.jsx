import Dashboard from "./Dashboard";
import {
 
  ArrowRight,

} from "lucide-react";
const btn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary  px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";

function Hero() {


  // const plans = [
  //   {
  //     name: "Starter",
  //     price: "15,000",
  //     desc: "For small shops starting out",
  //     items: [
  //       "1 sales register",
  //       "Up to 500 products",
  //       "2 staff accounts",
  //       "Daily sales reports",
  //     ],
  //   },
  //   {
  //     name: "Business",
  //     price: "35,000",
  //     desc: "For growing businesses",
  //     items: [
  //       "3 sales registers",
  //       "Unlimited products",
  //       "15 staff accounts",
  //       "Inventory & supplier tools",
  //       "Mobile Money payments",
  //     ],
  //     featured: true,
  //   },
  //   {
  //     name: "Enterprise",
  //     price: "Custom",
  //     desc: "For multi-branch operations",
  //     items: [
  //       "Unlimited registers",
  //       "Multiple branches",
  //       "Unlimited staff",
  //       "Dedicated support",
  //       "Custom integrations",
  //     ],
  //   },
  // ];
  return (
        <section id="top" className="mx-auto grid max-w-7xl items-center gap-14  py-10 lg:grid-cols-2 lg:py-20">
      <div>
      
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          Sell more. <br />
          Track everything. <br />
          <span className="text-primary">Grow faster.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-foreground/70">
          Radi Digitals Solutions brings point of sale, inventory management,
          sales tracking, payments, invoicing and business reporting together in
          one easy-to-use platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className={btn}>
            Get started <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center rounded-full border border-foreground px-6 py-3 text-sm font-semibold hover:bg-foreground hover:text-background"
          >
            See features
          </a>
        </div>
        {/* <div className="mt-10 flex gap-10">
          {[
            ["500+", "Businesses"],
            ["24/7", "Support"],
            ["99.9%", "Uptime"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-3xl font-extrabold">{n}</div>
              <div className="text-sm text-foreground/60">{l}</div>
            </div>
          ))}
        </div> */}
      </div>
    
<Dashboard />
      
      
    </section>
  );
}

export default Hero;
