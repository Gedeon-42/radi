import {
   Store, UtensilsCrossed, Pill, Shirt,
} from "lucide-react";

function Industries() {
  return (
    <section id="industries" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-center text-4xl font-extrabold tracking-tight">Built for every kind of business</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Store, t: "Supermarkets & shops" },
            { icon: UtensilsCrossed, t: "Restaurants & bars" },
            { icon: Pill, t: "Pharmacies" },
            { icon: Shirt, t: "retails" },
          ].map((i) => (
            <div key={i.t} className="group rounded-2xl border border-primary p-8 transition hover:border-primary">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <i.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-lg font-bold">{i.t}</h3>
            </div>
          ))}
        </div>
      </section>
  )
}

export default Industries