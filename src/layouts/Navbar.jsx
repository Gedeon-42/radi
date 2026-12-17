
import Logo from "./Logo";




/* ================================ DATA ==================================== */
const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Setup", href: "#setup" },
  { label: "Hardware", href: "#hardware" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];


const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-primary  px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110";
function Navbar() {

  return (
    <>
    <header className="sticky bg-white top-0 z-50 border-b bg-background/85 backdrop-blur">
    
         <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo/>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
          
              {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className=" font-medium  transition hover:text-gray-700"
            >
              {l.label}
            </a>
          ))}
          </nav>
          <a href="#contact" className={btn + " px-5 py-2.5"}>Book a demo</a>
        </div>
  
    </header>

    

</>
  );
}

export default Navbar