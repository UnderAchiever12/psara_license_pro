import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "New PSARA License", href: "#services" },
  { label: "PSARA Renewal", href: "#services" },
  { label: "Documents Required", href: "#documents" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-lg shadow-[hsl(var(--navy)/0.3)]" : "bg-[hsl(var(--navy)/0.6)] py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        {/* <a href="#home" className="flex items-center gap-2.5 group"> */}
          {/* <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <span className="text-primary-foreground font-display font-bold text-base">IC</span>
          </div> */}
          <a href="#home" className="flex items-center gap-2.5 group">
  <img src="/psara_img.png" alt="Indrani Consulting Services Logo"
    className="h-14 w-auto object-contain"/>
          <span className="text-[hsl(var(--text-on-dark))] font-display text-lg font-bold tracking-tight">
            Indrani<span className="text-primary"> Consulting</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] text-[hsl(var(--text-on-dark-muted))] hover:text-primary px-3 py-2 rounded-lg hover:bg-[hsl(var(--navy-lighter)/0.5)] transition-all duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+919558350004" className="flex items-center gap-2 text-[hsl(var(--text-on-dark-muted))] hover:text-primary text-sm transition-colors duration-200">
            <Phone size={15} />
            <span className="font-medium">+91 95583 50004</span>
          </a>
          <a href="#contact">
            <Button size="sm">
              Free Consultation
            </Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-[hsl(var(--text-on-dark))] p-2 rounded-lg hover:bg-[hsl(var(--navy-lighter)/0.5)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="container mx-auto py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-[hsl(var(--text-on-dark-muted))] hover:text-primary text-sm font-medium py-2.5 px-3 rounded-lg hover:bg-[hsl(var(--navy-lighter)/0.5)] transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a href="#contact" onClick={() => setMobileOpen(false)}>
              <Button className="w-full">
                Free Consultation
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
