
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  ChefHat,
  ChevronRight,
  Cloud,
  CreditCard,
  Layers3,
  Menu,
  MonitorSmartphone,
  Package,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
  X,
  Zap,
} from "lucide-react";

import { useState } from "react";

const features = [
  {
    icon: ShoppingBag,
    title: "Smart Order Management",
    description:
      "Manage dine-in, takeaway and other orders from one simple interface. Keep your daily operations organized.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    description:
      "Track stock levels, manage ingredients, monitor stock movements and know what is available.",
  },
  {
    icon: BarChart3,
    title: "Business Reports",
    description:
      "Understand your sales, monitor performance and make better decisions with clear business reports.",
  },
  {
    icon: Users,
    title: "Staff Management",
    description:
      "Give your team the right access with roles for owners, managers, cashiers and waiters.",
  },
  {
    icon: Store,
    title: "Multi-Branch Management",
    description:
      "Manage multiple restaurant locations while keeping branch operations and stock organized.",
  },
  {
    icon: CreditCard,
    title: "Payment Tracking",
    description:
      "Record cash, mobile money and card payments. Keep track of payments and daily reconciliation.",
  },
];

const benefits = [
  "Manage orders from one place",
  "Monitor stock and inventory",
  "Track sales and business performance",
  "Manage staff and permissions",
  "Access your business online",
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-700 text-white shadow-lg shadow-indigo-600/20">
            <Layers3 size={23} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Radi<span className="text-indigo-600">tech</span>
            <span className="text-slate-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#product" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
            Product
          </a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
            Features
          </a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
            About
          </a>
          <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 md:flex"
        >
          Get a demo <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {["Product", "Features", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-medium text-slate-700"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white"
            >
              Get a demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute -inset-5 rounded-[2rem] bg-indigo-500/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-indigo-600 p-2 text-white">
              <Store size={17} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Restaurant Dashboard</p>
              <p className="text-xs text-slate-400">Business overview</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
            Live overview
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">
          {[
            ["Total Sales", "RWF 845,000", "+12.5%"],
            ["Orders", "128", "+8.2%"],
            ["Products", "64", "In inventory"],
          ].map(([label, value, change]) => (
            <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-3 sm:p-4">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-xs text-emerald-600">{change}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 px-5 pb-5 sm:grid-cols-5">
          <div className="rounded-xl border border-slate-100 p-4 sm:col-span-3">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-bold text-slate-800">Sales overview</p>
              <span className="text-xs text-slate-400">This week</span>
            </div>

            <div className="flex h-32 items-end justify-between gap-2">
              {[40, 65, 48, 82, 58, 95, 72].map((height, i) => (
                <div key={i} className="flex h-full flex-1 items-end">
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-md ${
                      i === 5 ? "bg-indigo-600" : "bg-indigo-100"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-slate-400">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 p-4 sm:col-span-2">
            <p className="text-sm font-bold text-slate-800">Recent orders</p>
            <div className="mt-4 space-y-4">
              {[
                ["#ORD-1024", "Completed"],
                ["#ORD-1023", "Preparing"],
                ["#ORD-1022", "Completed"],
              ].map(([order, status]) => (
                <div key={order} className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-600">{order}</span>
                  <span className={`rounded-md px-2 py-1 text-[10px] ${
                    status === "Completed"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-amber-50 text-amber-600"
                  }`}>
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-center text-xs text-slate-400">
          Illustrative dashboard preview
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.24),transparent_45%),linear-gradient(135deg,#080d20_0%,#111a35_55%,#101827_100%)]" />
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-indigo-600/20 blur-[100px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold tracking-wide text-indigo-200 shadow-inner shadow-white/[0.04] sm:text-sm">
            <Zap size={15} />
            Smarter technology for growing businesses
          </div> */}

          <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Run your business.
            <span className="block bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">Grow with confidence.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Raditech helps restaurants and growing businesses simplify daily
            operations with practical, reliable cloud-based technology.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-4 font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:-translate-y-0.5 hover:from-indigo-400 hover:to-violet-500"
            >
              Get started <ArrowRight size={18} />
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Explore our product
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Cloud-based access</span>
            <span className="flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Easy to use</span>
          </div>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}

function ProductSection() {
  return (
    <section id="product" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Our product
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Everything your restaurant needs, in one place.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Meet Raditech POS, a cloud-based point-of-sale solution designed
            to help restaurants and coffee shops manage their daily operations
            without unnecessary complexity.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <Check size={15} />
                </div>
                <span className="text-sm font-medium text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>

          <a href="#features" className="mt-9 inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-700">
            Discover all features <ArrowRight size={17} />
          </a>
        </div>

        <div className="relative lg:pl-4">
          <div className="absolute -inset-5 rounded-3xl bg-indigo-100/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 text-white shadow-2xl shadow-indigo-950/20 sm:p-9">
            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />
            <div className="relative">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Raditech POS</p>
                <h3 className="mt-1 text-2xl font-bold">Your business, connected.</h3>
              </div>
              <MonitorSmartphone size={35} className="text-indigo-400" />
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3">
              {[
                [ShoppingBag, "Orders"],
                [Package, "Inventory"],
                [BarChart3, "Reports"],
                [Users, "Staff"],
              ].map(([Icon, label]) => (
                <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 transition hover:bg-white/[0.08]">
                  <Icon size={25} className="text-indigo-400" />
                  <p className="mt-4 font-semibold">{label}</p>
                  <p className="mt-1 text-xs text-slate-400">Manage with ease</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-indigo-300/15 bg-gradient-to-r from-indigo-600 to-violet-600 p-4 shadow-lg shadow-indigo-950/20">
              <Cloud size={24} />
              <div>
                <p className="text-sm font-semibold">Access your POS online</p>
                <p className="text-xs text-indigo-100">Your business operations in one platform</p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="bg-gradient-to-b from-slate-50 to-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Powerful features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simple tools. Better business management.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            The tools you need to keep your restaurant organized and make
            informed business decisions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm shadow-slate-900/[0.025] transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                <Icon size={23} />
              </div>
              <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                Learn more <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Why Raditech
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Technology should make business easier.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            We believe businesses deserve technology that solves real
            operational problems. Our focus is on building practical digital
            solutions that help teams work efficiently and businesses grow.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            From managing everyday restaurant operations to understanding
            business performance, Raditech brings essential tools together.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            [Cloud, "Cloud-based", "Access your platform online"],
            [ShieldCheck, "Reliable tools", "Organized business workflows"],
            [MonitorSmartphone, "Easy access", "Designed for everyday use"],
            [Layers3, "Connected operations", "Manage work in one platform"],
          ].map(([Icon, title, desc]) => (
            <div key={title} className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-950/5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100/80 text-indigo-600"><Icon size={23} /></div>
              <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.25),transparent_65%)]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-950/40">
          <ChefHat size={28} />
        </div>
        <h2 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Ready to simplify your restaurant operations?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
          Discover how Raditech POS can help your restaurant manage orders,
          inventory and business performance more efficiently.
        </p>
        <a
          href="mailto:YOUR-CONTACT-EMAIL"
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:-translate-y-0.5 hover:from-indigo-400 hover:to-violet-500"
        >
          Contact us <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 sm:flex-row lg:px-8">
        <a href="#" className="text-xl font-bold text-white">
          Radi<span className="text-indigo-400">tech</span>.
        </a>
        <p className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Raditech. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-400">
          <a href="#product" className="hover:text-white">Product</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <ProductSection />
        <FeaturesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
