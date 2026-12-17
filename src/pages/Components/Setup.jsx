
import {
  ArrowRight,
  ClipboardList, Settings2, GraduationCap
} from "lucide-react";

function Setup() {
    const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
  return (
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
  )
}

export default Setup