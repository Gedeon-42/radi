import { Check } from "lucide-react";

const plans = [
  { name: "Starter", price: "10,000", desc: "For small shops starting out", items: ["1 sales register", "Up to 500 products","Point of Sale" ,"2 staff accounts", "Daily sales reports"] },
  { name: "Business", price: "25,000", desc: "For growing businesses", items: ["3 sales registers", "Unlimited products", "15 staff accounts", "Advanced reporting", "Inventory & supplier tools","kitchen", "Point of Sale"], featured: true },
  { name: "Enterprise", price: "Custom", desc: "For multi-branch operations", items: ["Unlimited registers", "Multiple branches", "Unlimited staff", "Dedicated support", "Advanced analytics","kitchen", "Point of Sale","reservation"] },
];


function Pricing() {
  const btn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary  px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
    return (
    <section id="pricing" className="border-t bg-muted/50 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-4xl font-extrabold tracking-tight">Simple, honest pricing</h2>
          <p className="mt-3 text-center text-foreground/60">Monthly prices in Rwandan Francs. No setup fees.</p>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={"rounded-3xl p-8 " + (p.featured ? "bg-ink text-primary-foreground shadow-2xl lg:-translate-y-3" : "border bg-background")}>
                {p.featured && <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Most popular</span>}
                <h3 className="mt-4 text-xl font-bold">{p.name}</h3>
                <p className="text-sm opacity-60">{p.desc}</p>
                <div className="mt-6 text-4xl font-extrabold">{p.price !== "Custom" && <span className="text-base font-semibold">RWF </span>}{p.price}{p.price !== "Custom" && <span className="text-base font-medium opacity-60">/mo</span>}</div>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.items.map((it) => <li key={it} className="flex gap-2"><Check className="h-5 w-5 shrink-0 text-primary" />{it}</li>)}
                </ul>
                <a href="#contact" className={btn + " mt-8 w-full"}>Choose {p.name}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Pricing