
import Hero from "./Components/Hero";
import Navbar from "../layouts/Navbar";
import Features from "./Components/Features";
import Footer from "../layouts/Footer";

import FAQ from "./Components/FAQ";
import Pricing from "./Components/Pricing";
import CTA from "./Components/CTA";
import Industries from "./Industries";
import Setup from "./Components/Setup";
import Hardware from "./Components/Hardware";
export default function LandingPage2() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar/>
      <main>
        <Hero />
        {/* <LogoCloud /> */}
        <Features />
        <Industries/>
        <Setup/>
        <Hardware/>
        {/* <MultiBranch /> */}
        {/* <Testimonials /> */}
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

