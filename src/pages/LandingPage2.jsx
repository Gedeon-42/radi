import { useState } from "react";

/* ============================== ICON SYSTEM ============================== */
const I = ({ d, className = "h-6 w-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.8}
    stroke="currentColor"
    className={className}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const PATHS = {
  orders:
    "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z",
  inventory:
    "M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z",
  reports:
    "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z",
  staff:
    "M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z",
  branches:
    "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z",
  payments:
    "M2.25 6.75A2.25 2.25 0 0 1 4.5 4.5h15a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75Zm.75 3.75h18M5.25 14.75h6",
  check: "m4.5 12.75 6 6 9-13.5",
  arrow: "M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3",
  menu: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5",
  close: "M6 18 18 6M6 6l12 12",
  sparkles:
    "M9.813 15.904 9.75 15.75l-.563-.562a3.75 3.75 0 0 0-2.25-2.25l-.562-.563.562-.562a3.75 3.75 0 0 0 2.25-2.25l.563-.563.562.563a3.75 3.75 0 0 0 2.25 2.25l.563.562-.563.563a3.75 3.75 0 0 0-2.25 2.25l-.562.562ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
};

const Star = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4 text-amber-400"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.533 1.652l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.486c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.638-.545.3-1.585-.533-1.652l-4.753-.381-1.833-4.401Z"
    />
  </svg>
);

/* ================================ DATA ==================================== */
const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const STATS = [
  { value: "12,000+", label: "businesses run on Branchly" },
  { value: "4.9/5", label: "average customer rating" },
  { value: "99.9%", label: "uptime SLA" },
  { value: "38%", label: "fewer stock-outs in 3 months" },
];

const FEATURES = [
  {
    icon: "orders",
    gradient: "from-indigo-500 to-blue-500",
    glow: "shadow-indigo-500/30",
    title: "Order Management",
    desc: "Create, assign and fulfil orders from one live pipeline — checkout to doorstep.",
    points: [
      "Real-time order status board",
      "One-click invoices & receipts",
      "Returns, refunds & exchanges",
    ],
  },
  {
    icon: "inventory",
    gradient: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/30",
    title: "Inventory Management",
    desc: "Know exactly what's in stock at every branch, the moment it changes.",
    points: [
      "Live stock counts per branch",
      "Low-stock & expiry alerts",
      "Purchase orders & suppliers",
    ],
  },
  {
    icon: "reports",
    gradient: "from-amber-500 to-orange-500",
    glow: "shadow-amber-500/30",
    title: "Business Reports",
    desc: "Turn daily chaos into decisions with reports your accountant will love.",
    points: [
      "Sales, profit & tax reports",
      "Best sellers & dead stock",
      "Export to PDF / Excel",
    ],
  },
  {
    icon: "staff",
    gradient: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/30",
    title: "Staff Management",
    desc: "Roles, permissions, shifts and performance — without spreadsheets.",
    points: [
      "Role-based access control",
      "Attendance & shift planning",
      "Per-staff sales performance",
    ],
  },
  {
    icon: "branches",
    gradient: "from-cyan-500 to-sky-500",
    glow: "shadow-cyan-500/30",
    title: "Multi-Branch Management",
    desc: "Run 2 or 200 locations from a single screen, with branch-level control.",
    points: [
      "One dashboard for all branches",
      "Inter-branch stock transfers",
      "Branch-wise P&L comparison",
    ],
  },
  {
    icon: "payments",
    gradient: "from-rose-500 to-pink-500",
    glow: "shadow-rose-500/30",
    title: "Payment Tracking",
    desc: "Track every payment — paid, partial, pending or overdue.",
    points: [
      "Credit & partial payment tracking",
      "Automated due-date reminders",
      "Cash, card & wallet reconciliation",
    ],
  },
];

const STEPS = [
  {
    n: "01",
    title: "Connect your branches",
    desc: "Add each location in minutes. Import products, prices and taxes from a spreadsheet or your existing tool.",
  },
  {
    n: "02",
    title: "Invite your team",
    desc: "Assign roles and permissions — cashiers sell, managers approve, owners see everything.",
  },
  {
    n: "03",
    title: "Sell & track everything",
    desc: "Orders, stock, staff and payments update in real time across every branch, automatically.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We used to close books at 11 pm with calculators. Now every branch reconciles itself and I see live sales on my phone.",
    name: "Priya Sharma",
    role: "Owner, Lumina Home & Decor",
    initials: "PS",
  },
  {
    quote:
      "Stock-outs dropped 40% in the first quarter. The low-stock alerts alone pay for the subscription.",
    name: "Daniel Okafor",
    role: "Operations Head, Vertex Foods",
    initials: "DO",
  },
  {
    quote:
      "Payment tracking changed everything — automated overdue reminders recovered $9k in the first month alone.",
    name: "Sofia Reyes",
    role: "Founder, Beacon Retail",
    initials: "SR",
  },
];

const PLANS = [
  {
    name: "Starter",
    tagline: "For single-location shops getting started",
    monthly: 29,
    annual: 23,
    features: [
      "1 branch",
      "Up to 3 staff accounts",
      "Order & inventory management",
      "Standard business reports",
      "Email support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Growth",
    tagline: "For growing brands with multiple outlets",
    monthly: 79,
    annual: 63,
    popular: true,
    features: [
      "Up to 5 branches",
      "Unlimited staff & role permissions",
      "Advanced business reports",
      "Payment tracking & reminders",
      "Multi-branch dashboard",
      "Priority chat support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    tagline: "For chains that need custom control",
    monthly: null,
    annual: null,
    features: [
      "Unlimited branches",
      "Custom integrations & API",
      "Dedicated account manager",
      "Advanced security & audit logs",
      "Onboarding & training",
    ],
    cta: "Talk to sales",
  },
];

const FAQS = [
  {
    q: "How long does it take to set up Branchly?",
    a: "Most businesses are fully live within a day. Import products and staff from a spreadsheet, add your branches, and you're ready to take orders. Free onboarding is included on Growth and Enterprise plans.",
  },
  {
    q: "Can I manage stock separately for each branch?",
    a: "Yes. Every branch has its own live inventory, and you can transfer stock between branches with full traceability. The dashboard also shows a combined view across all locations.",
  },
  {
    q: "How does payment tracking work?",
    a: "Record cash, card, wallet or credit sales. Partial payments are tracked against each invoice, and automated reminders are sent for overdue amounts — so you always know exactly who owes what.",
  },
  {
    q: "Can my staff have limited access?",
    a: "Absolutely. Role-based permissions let cashiers sell, managers approve refunds and purchases, and owners see everything — including audit logs of every action.",
  },
  {
    q: "Is my data safe?",
    a: "Your data is encrypted in transit and at rest, backed up daily, and hosted on SOC 2-compliant infrastructure. You can export everything, anytime — no lock-in.",
  },
];

/* =============================== SHARED =================================== */
const Logo = () => (
  <a href="#top" className="flex items-center gap-2.5">
    <img src="/images/logo.png" className="h-10 w-20 object-cover" alt="" />
  </a>
);

const SectionHeading = ({ eyebrow, title, sub }) => (
  <div className="mx-auto max-w-2xl text-center">
    <span className="inline-flex items-center rounded-full border border-indigo-400/20 bg-gray-700 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
      {eyebrow}
    </span>
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
      {title}
    </h2>
    {sub && <p className="mt-4 text-lg text-slate-900">{sub}</p>}
  </div>
);

/* =============================== NAVBAR =================================== */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium  transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        {/* <div className="hidden items-center gap-4 md:flex">
          <a href="#pricing" className="text-sm font-medium text-slate-300 transition hover:text-white">Sign in</a>
          <a href="#pricing" className="rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/45">
            Get started
          </a>
        </div> */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-300 md:hidden"
        >
          <I d={open ? PATHS.close : PATHS.menu} className="h-5 w-5" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-slate-950/95 px-4 py-4 md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            Get started free
          </a>
        </div>
      )}
    </header>
  );
}

/* ========================= HERO (dashboard mockup) ======================== */
function DashboardMockup() {
  const bars = [42, 68, 55, 82, 60, 92, 74, 58, 86, 70, 95, 64];
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const stats = [
    { label: "Revenue", value: "$24,800", delta: "+12.4%", up: true },
    { label: "Orders", value: "1,284", delta: "+8.1%", up: true },
    { label: "Low stock", value: "17 items", delta: "-6 today", up: false },
  ];
  const orders = [
    {
      id: "#ORD-7251",
      customer: "Ayesha K.",
      branch: "Downtown",
      total: "$128.40",
      status: "Paid",
      tone: "bg-emerald-500/10 text-emerald-300",
    },
    {
      id: "#ORD-7250",
      customer: "Marco T.",
      branch: "Westside",
      total: "$56.00",
      status: "Pending",
      tone: "bg-amber-500/10 text-amber-300",
    },
    {
      id: "#ORD-7249",
      customer: "Lena P.",
      branch: "Airport Rd",
      total: "$212.75",
      status: "Shipped",
      tone: "bg-sky-500/10 text-sky-300",
    },
  ];
  const sideItems = [
    { icon: "reports", label: "Dashboard", active: true },
    { icon: "orders", label: "Orders" },
    { icon: "inventory", label: "Inventory" },
    { icon: "branches", label: "Branches" },
    { icon: "staff", label: "Staff" },
    { icon: "payments", label: "Payments" },
  ];

  return (
    <div className="relative mx-auto mt-20 max-w-5xl">
      {/* <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-indigo-600/60 via-violet-600/40 to-fuchsia-600/20 " /> */}

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur">
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <div className="ml-4 flex-1">
            <div className="mx-auto w-56 rounded-md bg-white/5 px-3 py-1 text-center text-xs text-slate-400">
              pos.raditech.cloud/dashboard
            </div>
          </div>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-48 shrink-0 border-r border-white/5 p-4 sm:block">
            <nav className="space-y-1 text-sm">
              {sideItems.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 ${item.active ? "bg-indigo-500/15 text-indigo-300" : "text-slate-400"}`}
                >
                  <I d={PATHS[item.icon]} className="h-4 w-4" />
                  {item.label}
                </div>
              ))}
            </nav>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">All branches</p>
                <p className="text-xs text-slate-500">
                  Overview · Last 30 days
                </p>
              </div>
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                This month ▾
              </span>
            </div>

            {/* Stat cards */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-3 sm:p-4"
                >
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 sm:text-xs">
                    {s.label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-white sm:text-xl">
                    {s.value}
                  </p>
                  <p
                    className={`text-[10px] sm:text-xs ${s.up ? "text-emerald-400" : "text-slate-400"}`}
                  >
                    {s.delta} vs last month
                  </p>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] p-4">
              <p className="text-xs font-medium text-slate-400">Sales trend</p>
              <div className="mt-3 flex h-28 items-end gap-1.5 sm:h-32 sm:gap-2">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="group relative flex-1 rounded-t-md bg-gradient-to-t from-gray-200 to-white"
                    style={{ height: `${h}%` }}
                  >
                    <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-black/80 px-1.5 py-0.5 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                      {months[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent orders */}
            <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] p-4">
              <p className="text-xs font-medium text-white">Recent orders</p>
              <div className="mt-3 space-y-2">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.02] px-3 py-2 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-white">{o.id}</span>
                    <span className="hidden text-white sm:inline">
                      {o.customer}
                    </span>
                    <span className="hidden text-white md:inline">
                      {o.branch}
                    </span>
                    <span className="font-semibold text-white">{o.total}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${o.tone}`}
                    >
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      {/* Background glows */}
      {/* <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute top-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div> */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight  sm:text-4xl lg:text-6xl">
            Your entire business.{" "}
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
              One dashboard.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">
            Branchly unifies orders, inventory, staff, payments and reporting
            across every branch — so you always know what's selling, what's
            running low, and who owes what.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#how"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Book a demo
            </a>
          </div>
          {/* <p className="mt-4 text-xs text-slate-500">Free 14-day trial · No credit card required · Cancel anytime</p> */}
        </div>

        <DashboardMockup />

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

/* ============================== LOGO CLOUD ================================ */
function LogoCloud() {
  const logos = [
    "Northwind",
    "ACME Corp",
    "Lumina",
    "Vertex Foods",
    "Beacon Retail",
    "Orbita",
  ];
  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
          Powering operations for 12,000+ businesses
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
          {logos.map((l) => (
            <span
              key={l}
              className="text-lg font-bold tracking-tight text-slate-400 transition hover:text-slate-200"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== FEATURES ================================= */
function FeatureCard({ f }) {
  return (
    <div className="group relative rounded-2xl border border-white/10  p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
      <div
        className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.gradient} text-white shadow-lg ${f.glow}`}
      >
        <I d={PATHS[f.icon]} className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-orange-400">{f.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-800">{f.desc}</p>
      <ul className="mt-4 space-y-2">
        {f.points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm text-slate-600">
            <I
              d={PATHS.check}
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900"
            />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="relative py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to run your business"
          sub="Six powerful modules that work together — no more juggling five different tools."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ HOW IT WORKS ================================ */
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
              className="rounded-2xl border border-white/10 p-7 transition hover:border-white/20"
            >
              <span className=" text-5xl font-extrabold ">{s.n}</span>
              <h3 className="mt-4 text-lg font-semibold ">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== MULTI-BRANCH SPOTLIGHT ======================== */
function MultiBranch() {
  const branches = [
    {
      name: "Downtown Flagship",
      sales: "$18,240",
      orders: "412 orders today",
      trend: "+14%",
      up: true,
    },
    {
      name: "Westside Mall",
      sales: "$12,930",
      orders: "305 orders today",
      trend: "+8%",
      up: true,
    },
    {
      name: "Airport Road",
      sales: "$9,510",
      orders: "264 orders today",
      trend: "-3%",
      up: false,
    },
  ];
  const bullets = [
    "View sales, stock and staff for any branch instantly",
    "Move stock between branches with full traceability",
    "Branch-level price lists, taxes and discounts",
    "Compare branch performance side by side",
  ];
  return (
    <section id="branches" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Multi-branch management
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight  sm:text-4xl">
              One dashboard. Every branch. Zero spreadsheets.
            </h2>
            <p className="mt-4 text-lg text-slate-700">
              Whether you run two shops or twenty, every location gets its own
              inventory, staff and pricing — while you watch it all from a
              single screen.
            </p>
            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5  text-slate-600"
                >
                  <I
                    d={PATHS.check}
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                  />
                  {b}
                </li>
              ))}
            </ul>
            <a
              href="#pricing"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold "
            >
              See plans
              <I
                d={PATHS.arrow}
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 blur-2xl"
            />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-indigo-500/30 bg-slate-900/70 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                    All branches combined
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-white">
                    $40,680
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  +11.2% today
                </span>
              </div>
              {branches.map((b) => (
                <div
                  key={b.name}
                  className="flex items-center justify-between rounded-2xl border border-gray/10 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${b.up ? "bg-emerald-400" : "bg-rose-400"}`}
                    />
                    <div>
                      <p className="text-sm font-semibold">{b.name}</p>
                      <p className="text-xs text-slate-700">{b.orders}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{b.sales}</p>
                    <p
                      className={`text-xs font-medium ${b.up ? "text-emerald-400" : "text-rose-400"}`}
                    >
                      {b.trend}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================= TESTIMONIALS =============================== */
function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by owners, managers & accountants"
          sub="Real businesses, real numbers, real results."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-white/20"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================ PRICING ================================= */
function Pricing() {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that scales with you"
          sub="Start free. Upgrade when you grow. No hidden fees, ever."
        />

        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium ${!annual ? "text-slate-800" : "text-slate-400"}`}
          >
            Monthly
          </span>
          <button
            type="button"
            onClick={() => setAnnual(!annual)}
            aria-label="Toggle billing period"
            className="relative inline-flex h-7 w-14 items-center rounded-full bg-white/10 transition"
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 shadow transition-transform duration-300 ${annual ? "translate-x-8" : "translate-x-1"}`}
            />
          </button>
          <span
            className={`text-sm font-medium ${annual ? "text-slate-900" : "text-slate-800"}`}
          >
            Yearly
          </span>
          <span className="rounded-full  px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
            Save 20%
          </span>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                p.popular
                  ? "border-indigo-500/50 bg-gradient-to-b from-indigo-500/15 to-transparent shadow-xl shadow-indigo-500/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-800">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                {p.monthly ? (
                  <>
                    <span className="text-4xl font-extrabold ">
                      ${annual ? p.annual : p.monthly}
                    </span>
                    <span className="text-sm text-slate-900">/month</span>
                  </>
                ) : (
                  <span className="text-4xl font-extrabold">Custom</span>
                )}
              </div>
              <p className="mt-1  text-slate-800">
                {p.monthly
                  ? annual
                    ? "Billed annually"
                    : "Billed monthly"
                  : "Tailored to your business"}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <I d={PATHS.check} className="mt-0.5 h-4 w-4 shrink-0 " />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#top"
                className={`mt-7 inline-flex justify-center rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  p.popular
                    ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================== FAQ =================================== */
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-24">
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
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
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

/* ================================== CTA =================================== */
function CTA() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10   px-6 py-16 text-center sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight  sm:text-4xl">
              Ready to run your business on autopilot?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-700">
              Join 12,000+ businesses saving 20+ hours a week on orders,
              inventory and payments. Set up in a day — see results this week.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Start free trial
              </a>
              <a
                href="#faq"
                className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
              >
                Talk to sales
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Free 14-day trial · No credit card required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================= FOOTER ================================= */
function Footer() {
  const cols = [
  
    {
      title: "Company",
      links: ["features", "pricing", "how it works"],
    },
  
    {
      title: "contact",
      links: ["hello@radditech.com"],
    },
  ];
  const socials = [
    {
      name: "X",
      d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
    },
    {
      name: "GitHub",
      d: "M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z",
    },
    {
      name: "LinkedIn",
      d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.554V9h3.565v11.452Z",
    },
  ];

  return (
    <footer className="border-t border-white/5 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              The all-in-one platform for orders, inventory, staff, payments and
              multi-branch growth.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#top"
                  aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Branchly Inc. All rights reserved.
          </p>
       
        </div>
      </div>
    </footer>
  );
}

/* ================================== APP =================================== */
export default function LandingPage2() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased ">
      <Navbar />
      <main>
        <Hero />
        {/* <LogoCloud /> */}
        <Features />
        <HowItWorks />
        <MultiBranch />
        {/* <Testimonials /> */}
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
