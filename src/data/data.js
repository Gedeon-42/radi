export const FEATURES = [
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
    gradient: "from-bg-amber-900 to-yellow-900",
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


export const PATHS = {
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


export const STEPS = [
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

export const FAQS = [
  {
    q: "Do I need special hardware?",
    a: "No. Radditec POS runs in the browser on tablets, phones and laptops you already have. Receipts print on standard 80 mm or 58 mm thermal printers.",
  },
  {
    q: "Are receipts EBM fiscal receipts?",
    a: "No. Radditec POS receipts are for your guests and your records. Keep issuing fiscal receipts from your EBM as RRA requires.",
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
    q: "What happens when the trial ends?",
    a: "You can continue using Radditec POS by subscribing to a plan. Your data will remain intact, and you can pick up right where you left off.",
  },
];


export const PLANS = [
  {
    name: "Starter",
    tagline: "For single-location shops getting started",
    monthly: 25000,
    annual: 25000,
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
    monthly: 35000,
    annual: 35000,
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
      
      "Dedicated account manager",
      "Advanced security & audit logs",
      "Onboarding & training",
    ],
    cta: "Talk to sales",
  },
];
