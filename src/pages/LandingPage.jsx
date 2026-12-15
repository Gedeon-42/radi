import { createFileRoute } from "@tanstack/react-router";
import {
  ShoppingCart, Boxes, Users, BarChart3, Receipt, Smartphone, ShieldCheck, Wifi,
  Check, ArrowRight, Phone, Mail, MapPin, Store, UtensilsCrossed, Pill, Shirt,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Radi Solutions Rwanda — POS, Inventory & Staff Management" },
      { name: "description", content: "Run your shop, restaurant or pharmacy with one POS system: sales, inventory, staff, reports and Mobile Money." },
      { property: "og:title", content: "Radi Solutions Rwanda — POS for growing businesses" },
      { property: "og:description", content: "Sales, inventory, staff and reports in one simple POS system built for Rwanda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";

const features = [
  { icon: ShoppingCart, title: "Fast checkout", text: "Scan, sell and print receipts in seconds — cash, card or Mobile Money." },
  { icon: Boxes, title: "Inventory management", text: "Live stock levels, low-stock alerts, suppliers and purchase orders." },
  { icon: Users, title: "Staff management", text: "Roles, shifts, attendance and sales performance per employee." },
  { icon: BarChart3, title: "Reports & analytics", text: "Daily sales, profit margins and best-sellers at a glance." },
  { icon: Receipt, title: "EBM-ready invoicing", text: "Tax-compliant receipts and invoices ready for RRA requirements." },
  { icon: Smartphone, title: "Mobile Money", text: "Accept MTN MoMo and Airtel Money directly at the counter." },
  { icon: Wifi, title: "Works offline", text: "Keep selling when the internet drops; data syncs when you’re back." },
  { icon: ShieldCheck, title: "Secure & backed up", text: "Your data is encrypted and backed up automatically every day." },
];

const plans = [
  { name: "Starter", price: "15,000", desc: "For small shops starting out", items: ["1 sales register", "Up to 500 products", "2 staff accounts", "Daily sales reports"] },
  { name: "Business", price: "35,000", desc: "For growing businesses", items: ["3 sales registers", "Unlimited products", "15 staff accounts", "Inventory & supplier tools", "Mobile Money payments"], featured: true },
  { name: "Enterprise", price: "Custom", desc: "For multi-branch operations", items: ["Unlimited registers", "Multiple branches", "Unlimited staff", "Dedicated support", "Custom integrations"] },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">R</span>
            <span>Radi Solutions <span className="font-medium text-foreground/60">Rwanda</span></span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#features" className="hover:opacity-70">Features</a>
            <a href="#industries" className="hover:opacity-70">Industries</a>
            <a href="#pricing" className="hover:opacity-70">Pricing</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <a href="#contact" className={btn + " px-5 py-2.5"}>Book a demo</a>
        </div>
      </header>

      <section id="top" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-block rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">Made in Kigali 🇷🇼</span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Sell more. <br />Track everything. <br /><span className="text-primary">Grow faster.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-foreground/70">
            Radi Solutions gives Rwandan businesses one simple POS system for sales, inventory, staff and reports — on any device.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className={btn}>Get started <ArrowRight className="h-4 w-4" /></a>
            <a href="#features" className="inline-flex items-center rounded-full border border-foreground px-6 py-3 text-sm font-semibold hover:bg-foreground hover:text-background">See features</a>
          </div>
          <div className="mt-10 flex gap-10">
            {[["500+", "Businesses"], ["24/7", "Support"], ["99.9%", "Uptime"]].map(([n, l]) => (
              <div key={l}><div className="text-3xl font-extrabold">{n}</div><div className="text-sm text-foreground/60">{l}</div></div>
            ))}
          </div>
        </div>
        <Mockup />
      </section>

      <section id="features" className="bg-ink py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Everything in one place</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight">All the tools your business needs to run smoothly</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="bg-ink p-7">
                <f.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/65">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-center text-4xl font-extrabold tracking-tight">Built for every kind of business</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Store, t: "Supermarkets & shops" },
            { icon: UtensilsCrossed, t: "Restaurants & bars" },
            { icon: Pill, t: "Pharmacies" },
            { icon: Shirt, t: "Boutiques & retail" },
          ].map((i) => (
            <div key={i.t} className="group rounded-2xl border p-8 transition hover:border-primary">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <i.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-lg font-bold">{i.t}</h3>
            </div>
          ))}
        </div>
      </section>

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

      <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 rounded-3xl bg-primary p-10 text-primary-foreground md:p-14 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight">Ready to modernise your business?</h2>
            <p className="mt-4 text-primary-foreground/85">Talk to our team for a free demo and on-site setup anywhere in Rwanda.</p>
          </div>
          <div className="space-y-4 font-medium">
            <a href="tel:+250788000000" className="flex items-center gap-3"><Phone className="h-5 w-5" /> +250 788 000 000</a>
            <a href="mailto:info@radisolutions.rw" className="flex items-center gap-3"><Mail className="h-5 w-5" /> info@radisolutions.rw</a>
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5" /> KG 7 Ave, Kigali, Rwanda</p>
            <a href="mailto:info@radisolutions.rw?subject=Demo%20request" className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold">Request a demo <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-foreground/60">© {new Date().getFullYear()} Radi Solutions Rwanda. All rights reserved.</footer>
    </div>
  );
}


