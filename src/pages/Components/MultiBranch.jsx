
import I from '../../layouts/IconSystem'
import { PATHS } from '../../data/data'
function MultiBranch() {
  const branches = [
    {
      name: "Downtown",
      sales: "Rwf 258,240",
      orders: "41 orders today",
      trend: "+14%",
      up: true,
    },
    {
      name: "kimihurura",
      sales: "Rw 12,510",
      orders: "30 orders today",
      trend: "+8%",
      up: true,
    },
    {
      name: "Airport Road",
      sales: "Rwf 9,5100",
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
            <span className="inline-flex items-center rounded-full border border-gray-400 bg-gray-700 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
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
           
          </div>

          <div className="relative py-10 ">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-white blur-2xl"
            />
            <div className="relative space-y-4">
             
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

export default MultiBranch