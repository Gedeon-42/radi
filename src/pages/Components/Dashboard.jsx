

import {
  
  Package,
 
  CreditCard,
  ClipboardList,
  Armchair,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  CalendarDays,
  ArrowUpRight,
 
 
 
} from "lucide-react";

const stats = [
  {
    title: "Total revenue",
    value: "Rwf 500,000",
    change: "12.8%",
    description: "vs. yesterday",
    icon: CreditCard,
    color: "orange",
    trend: "up",
    chart: "M2 37 C20 34 22 17 38 24 S59 35 72 19 S92 23 107 10 S128 19 143 7 S160 12 175 2",
  },
  {
    title: "Total orders",
    value: "128",
    change: "8.2%",
    description: "vs. yesterday",
    icon: ClipboardList,
    color: "purple",
    trend: "up",
    chart: "M2 33 C18 31 21 13 35 24 S54 34 68 18 S85 24 102 9 S120 17 135 5 S153 12 175 0",
  },
  {
    title: "Table occupancy",
    value: "76%",
    change: "4.3%",
    description: "vs. last week",
    icon: Armchair,
    color: "green",
    trend: "up",
  },
  {
    title: "Inventory alerts",
    value: "03",
    change: "2 items",
    description: "need restocking",
    icon: Package,
    color: "blue",
    trend: "down",
  },
];

const tables = [
  { id: "T01", seats: 2, status: "occupied" },
  { id: "T02", seats: 4, status: "available" },
  { id: "T03", seats: 4, status: "occupied" },
  { id: "T04", seats: 2, status: "reserved" },
  { id: "T05", seats: 6, status: "available" },
  { id: "T06", seats: 4, status: "occupied" },
];






function StatCard({ stat }) {
  const Icon = stat.icon;

  const colors = {
    orange: {
      icon: "bg-[#fff0e9] text-[#f47b59]",
      line: "#ef896c",
    },
    purple: {
      icon: "bg-[#f0edff] text-[#8b79d9]",
      line: "#a18fe5",
    },
    green: {
      icon: "bg-[#edf7ee] text-[#639b70]",
      line: "#79a580",
    },
    blue: {
      icon: "bg-[#edf3fc] text-[#638fc7]",
      line: "#7399cc",
    },
  };

  const theme = colors[stat.color];

  return (
    <div className="relative min-w-0 rounded-2xl border border-[#eaeae7] bg-white p-2">
      <div className="mb-4 flex items-center justify-between">
        <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${theme.icon}`}>
          <Icon size={20} />
        </div>

        {stat.title === "Inventory alerts" ? (
          <span className="rounded-full bg-[#fff3e7] px-3 py-2 text-xs text-[#e18b4d]">
            3 low stock
          </span>
        ) : stat.title === "Table occupancy" ? (
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            Live <span className="h-2 w-2 rounded-full bg-green-500" />
          </span>
        ) : (
          <button className="flex items-center gap-1 text-xs text-gray-500">
            Today <ChevronDown size={15} />
          </button>
        )}
      </div>

      <p className="mb-2 text-sm text-gray-500">{stat.title}</p>
      <h2 className="text-[20px] font-bold tracking-tight text-[#202124]">
        {stat.value}
      </h2>

      <div className="mt-2 flex items-center gap-1.5 text-xs">
        {stat.trend === "up" ? (
          <TrendingUp size={16} className="text-green-600" />
        ) : (
          <TrendingDown size={16} className="text-[#ef7958]" />
        )}

        <span className={stat.trend === "up" ? "font-semibold text-green-600" : "font-semibold text-[#ef7958]"}>
          {stat.change}
        </span>
        <span className="text-gray-400">{stat.description}</span>
      </div>

      {stat.chart && (
        <svg
          viewBox="0 0 180 42"
          className="absolute bottom-5 right-4 h-10 w-[42%]"
          fill="none"
        >
          <path
            d={stat.chart}
            stroke={theme.line}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {stat.title === "Table occupancy" && (
        <div className="mt-4 h-[5px] overflow-hidden rounded-full bg-[#edf0eb]">
          <div className="h-full w-[76%] rounded-full bg-[#79a580]" />
        </div>
      )}

      {stat.title === "Inventory alerts" && (
        <div className="mt-3 flex justify-end gap-1">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                i < 3 ? "bg-[#ed9678]" : "bg-[#e5e5e2]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function RevenueChart() {
  return (
    <div className="mt-7">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="text-[28px] font-bold text-[#202124]">
          250000
        </span>
        <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
          <TrendingUp size={16} /> 12.8%
        </span>
        <span className="text-xs text-gray-400">vs. previous period</span>
      </div>

      <div className="relative h-[245px] w-full">
        <div className="absolute inset-0 flex flex-col justify-between pb-8 text-xs text-gray-400">
          {[ "$2k", "$1k", "$0"].map((value) => (
            <div key={value} className="flex items-center gap-3">
              <span className="w-5">{value}</span>
              <div className="flex-1 border-t border-dashed border-[#e9e9e6]" />
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-8 h-[calc(100%-10px)] w-[calc(100%-40px)] overflow-visible"
        >
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef7958" stopOpacity=".20" />
              <stop offset="100%" stopColor="#ef7958" stopOpacity=".015" />
            </linearGradient>
          </defs>

          <path
            d="M0 190 C35 185 43 165 78 170 S120 180 155 165 S190 167 220 150 S258 143 290 155 S340 145 365 125 S405 115 435 123 S478 105 510 112 S550 95 580 101 S615 110 650 80 S695 78 720 82 S770 73 800 55 L800 220 L0 220 Z"
            fill="url(#revenueFill)"
          />

          <path
            d="M0 190 C35 185 43 165 78 170 S120 180 155 165 S190 167 220 150 S258 143 290 155 S340 145 365 125 S405 115 435 123 S478 105 510 112 S550 95 580 101 S615 110 650 80 S695 78 720 82 S770 73 800 55"
            stroke="#ef7958"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

function RevenueOverview() {
  return (
    <section className="rounded-2xl border border-[#eaeae7] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-bold text-[#202124]">Revenue overview</h2>
          <p className="mt-2 text-sm text-gray-500">
            Track your sales performance over time
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-[#e8e8e4] px-3 py-2.5 text-xs text-gray-500 hover:bg-gray-50">
          <CalendarDays size={17} />
          Today
          <ChevronDown size={15} />
        </button>
      </div>

      <RevenueChart />
    </section>
  );
}

function TableFloor() {
  const statusInfo = {
    occupied: "bg-[#fff4ef] border-[#f9d0c1]",
    available: "bg-[#f1f7f0] border-[#d8e9d6]",
    reserved: "bg-[#fbf8ed] border-[#efe2c2]",
  };

  return (
    <section className="rounded-2xl border border-[#eaeae7] bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold text-[#202124]">Table floor</h2>
        <button className="flex items-center gap-1 text-xs font-semibold text-[#ed7958]">
          View floor <ArrowUpRight size={17} />
        </button>
      </div>

      <p className="mt-2 text-sm text-gray-500">
        Live status across your dining room
      </p>

      <div className="my-7 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ed7958]" />
          Occupied <b className="text-gray-700">9</b>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#83a98a]" />
          Available <b className="text-gray-700">3</b>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9b36b]" />
          Reserved <b className="text-gray-700">2</b>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`rounded-xl border p-3.5 ${statusInfo[table.status]}`}
          >
            <p className="text-sm font-bold text-gray-700">{table.id}</p>
            <p className="mt-2 text-[11px] text-gray-400">
              {table.seats} seats
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#eeeeeb] pt-4 text-xs">
        <span className="text-gray-400">14 total tables</span>
        <button className="flex items-center gap-1 font-semibold text-[#ed7958]">
          Manage tables <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}



export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-800 rounded-lg mt-20 text-[#202124]">
    

      <main className=" min-h-screen px-2  py-7 sm:px-2 lg:px-10">
        <div className="mx-auto max-w-[1600px]">
         
          {/* Dashboard statistics */}
          <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} stat={stat} />
            ))}
          </section>

          {/* Revenue chart and table floor */}
          <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.8fr_1.05fr]">
            <RevenueOverview />
            <TableFloor />
          </section>

          

        </div>
      </main>
    </div>
  );
}
