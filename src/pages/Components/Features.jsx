

import {
  ShoppingCart, Boxes, Users, BarChart3, Receipt, Smartphone, ShieldCheck, Wifi,
  
} from "lucide-react";
import FeatureCard from './FeatureCard';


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
function Features() {
  return (
  <section id="features" className="bg-ink py-24 text-primary-foreground">
     <div className="mx-auto max-w-7xl px-5">
        {/* <SectionHeading
          eyebrow="Features"
          title="Everything you need to run your business"
          sub="Six powerful modules that work together — no more juggling five different tools."
        /> */}
                  <p className="text-sm font-semibold uppercase tracking-widest text-primary">Everything in one place</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight">All the tools your business needs to run smoothly</h2>
         <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features