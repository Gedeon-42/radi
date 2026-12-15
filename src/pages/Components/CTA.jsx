import { Mail, MapPin, Phone,ArrowRight } from "lucide-react";


function CTA() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 rounded-3xl bg-primary p-10 text-primary-foreground md:p-14 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight">Ready to modernise your business?</h2>
            <p className="mt-4 text-primary-foreground/85">Talk to our team for a free demo and on-site setup anywhere in Rwanda.</p>
          </div>
          <div className="space-y-4 font-medium">
            <a href="tel:+250780749799" className="flex items-center gap-3"><Phone className="h-5 w-5" /> +250 78 074 9799</a>
            <a href="mailto:hello@raditech.cloud" className="flex items-center gap-3"><Mail className="h-5 w-5" /> hello@raditech.cloud</a>
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5" /> 1 KN 78 St, Nyarugenge District, Kigali, Rwanda</p>
            <a href="mailto:hello@raditech.cloud?subject=Demo%20request" className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold">Request a demo <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>
  );
}

export default CTA