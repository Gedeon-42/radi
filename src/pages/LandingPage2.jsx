
import Hero from "./Components/Hero";
import Navbar from "../layouts/Navbar";
import Features from "./Components/Features";
import Footer from "../layouts/Footer";
import HowItWorks from "./Components/HowItWorks";
import MultiBranch from "./Components/MultiBranch";
import FAQ from "./Components/FAQ";
import Pricing from "./Components/Pricing";
import CTA from "./Components/CTA";
import Industries from "./Industries";
export default function LandingPage2() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar/>
      <main>
        <Hero />
        {/* <LogoCloud /> */}
        <Features />
        <Industries/>
        {/* <HowItWorks /> */}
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

