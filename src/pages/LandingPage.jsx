import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShoppingCart, Boxes, Users, BarChart3, Receipt, Smartphone, ShieldCheck, Wifi,
  Check, ArrowRight, Phone, Mail, MapPin, Store, UtensilsCrossed, Pill, Shirt,
  Plus, ClipboardList, Settings2, GraduationCap, MonitorSmartphone, ScanBarcode,
  Printer, LockKeyhole, Banknote, CreditCard,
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

const faqs = [
  { q: "Do I need internet to use the system?", a: "No. Radi keeps selling offline when the network drops — receipts, stock moves and customer records are stored on the device and sync automatically once you are back online." },
  { q: "Can I accept MTN MoMo and Airtel Money?", a: "Yes. Both are supported at the counter, so a payment is recorded against the sale in one step and appears in your daily reports." },
  { q: "Is it ready for RRA and EBM requirements?", a: "The system produces tax-compliant receipts and invoices with the fields RRA asks for. Our team helps you connect the EBM device during setup." },
  { q: "What hardware do I need to start?", a: "Any laptop, tablet or Android phone you already own works. If you want a barcode scanner, receipt printer or cash drawer, we supply and configure them for you." },
  { q: "Can I manage more than one branch?", a: "Yes. The Enterprise plan covers multiple branches with combined reports, plus stock transfers and per-branch staff permissions." },
  { q: "Can you move my existing data in?", a: "We import products, customers and opening stock from Excel or from your previous POS so you can start selling the same day." },
];

const plans = [
  { name: "Starter", price: "15,000", desc: "For small shops starting out", items: ["1 sales register", "Up to 500 products", "2 staff accounts", "Daily sales reports"] },
  { name: "Business", price: "35,000", desc: "For growing businesses", items: ["3 sales registers", "Unlimited products", "15 staff accounts", "Inventory & supplier tools", "Mobile Money payments"], featured: true },
  { name: "Enterprise", price: "Custom", desc: "For multi-branch operations", items: ["Unlimited registers", "Multiple branches", "Unlimited staff", "Dedicated support", "Custom integrations"] },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">R</span>
            <span>Radi Solutions <span className="font-medium text-foreground/60">Rwanda</span></span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium lg:flex">
            <a href="#features" className="hover:opacity-70">Features</a>
            <a href="#industries" className="hover:opacity-70">Industries</a>
            <a href="#setup" className="hover:opacity-70">Setup</a>
            <a href="#hardware" className="hover:opacity-70">Hardware</a>
            <a href="#pricing" className="hover:opacity-70">Pricing</a>
            <a href="#faq" className="hover:opacity-70">FAQ</a>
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

      <section id="setup" className="border-y bg-muted/50 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">A guided start</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight">From your first demo to your first sale</h2>
            </div>
            <p className="max-w-xl text-foreground/65 lg:justify-self-end">
              We set Radi up around your products, people and daily routine — so your team can start with confidence.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ClipboardList,
                number: "01",
                title: "Tell us how you work",
                text: "We review your products, branches, staff roles and checkout flow, then recommend the right setup for your business.",
              },
              {
                icon: Settings2,
                number: "02",
                title: "We configure your system",
                text: "Your products, prices, taxes and opening stock are imported, with the right permissions for every member of staff.",
              },
              {
                icon: GraduationCap,
                number: "03",
                title: "Train your team and go live",
                text: "Cashiers and managers learn their daily tasks, receipts are tested, and our support team stays with you after launch.",
              },
            ].map((step) => (
              <article key={step.number} className="rounded-3xl border bg-background p-8">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-5xl font-extrabold leading-none text-foreground/10">{step.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-background p-6 sm:flex-row sm:items-center">
            <p className="font-semibold">Not sure which setup fits your business?</p>
            <a href="#contact" className={btn + " shrink-0"}>Plan my setup <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section id="hardware" className="bg-ink py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Hardware & payments</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight">One counter. Every way to sell.</h2>
              <p className="mt-5 leading-relaxed text-primary-foreground/65">
                Use the laptop, tablet or Android phone you already own, or let us equip your counter with compatible hardware.
              </p>
              <a href="#contact" className={btn + " mt-8"}>Build my counter <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: MonitorSmartphone, title: "POS terminal", text: "Sell from a laptop, tablet or Android device." },
                { icon: ScanBarcode, title: "Barcode scanning", text: "Speed up checkout, deliveries and stock counts." },
                { icon: Printer, title: "Receipt printing", text: "Print customer receipts and clear order tickets." },
                { icon: LockKeyhole, title: "Cash drawer", text: "Keep cash payments organised and secure." },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6">
                  <item.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/60">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-6 border-t border-primary-foreground/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-lg font-bold">Flexible payments, one clear report</h3>
              <p className="mt-1 text-sm text-primary-foreground/60">Record every payment against the right sale, however your customer chooses to pay.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Banknote, label: "Cash" },
                { icon: Smartphone, label: "MTN MoMo" },
                { icon: Smartphone, label: "Airtel Money" },
                { icon: CreditCard, label: "Card" },
              ].map((payment) => (
                <div key={payment.label} className="flex items-center gap-2 rounded-full border border-primary-foreground/15 px-4 py-2.5 text-sm font-semibold">
                  <payment.icon className="h-4 w-4 text-primary" />
                  {payment.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-muted/50 py-24">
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

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));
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

function Mockup() {
  const bars = [40, 65, 50, 80, 60, 95, 75];
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/15 blur-2xl" />
      <div className="rounded-3xl bg-ink p-6 text-primary-foreground shadow-2xl">
        <div className="flex items-center justify-between">
          <div><p className="text-xs opacity-60">Today’s sales</p><p className="text-3xl font-extrabold">RWF 1,284,500</p></div>
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold">+18%</span>
        </div>
        <div className="mt-6 flex h-32 items-end gap-3">
          {bars.map((h, i) => <div key={i} className={"flex-1 rounded-t-lg " + (i === 5 ? "bg-primary" : "bg-primary-foreground/15")} style={{ height: `${h}%` }} />)}
        </div>
        <div className="mt-6 space-y-3">
          {[["Inyange Milk 1L", "48 sold"], ["Bralirwa Fanta 50cl", "36 sold"], ["Rice 5kg", "Low stock: 4"]].map(([n, v]) => (
            <div key={n} className="flex justify-between rounded-xl bg-primary-foreground/5 px-4 py-3 text-sm"><span>{n}</span><span className="opacity-70">{v}</span></div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 rounded-2xl border bg-background p-4 shadow-xl">
        <p className="text-xs text-foreground/60">Staff on shift</p>
        <p className="text-xl font-extrabold">6 / 8</p>
      </div>
    </div>
  );
}
