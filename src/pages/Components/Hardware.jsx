
import {
   Smartphone,  ArrowRight, MonitorSmartphone, ScanBarcode,
  Printer, LockKeyhole, Banknote, CreditCard,
} from "lucide-react";

function Hardware() {
    const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
  return (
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
  )
}

export default Hardware