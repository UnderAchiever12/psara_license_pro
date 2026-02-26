import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="section-dark py-16">
    <div className="container mx-auto">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
        {/* About */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            {/* <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">IC</span>
            </div> */}
              <img src="/psara_img.png" alt="Indrani Consulting Services Logo"
    className="h-14 w-auto object-contain"/>
            <span className="text-[hsl(var(--text-on-dark))] font-display text-lg font-bold">
              Indrani<span className="text-primary"> Consulting</span>
            </span>
          </div>
          <p className="text-on-dark-muted text-sm leading-relaxed max-w-xs">
            India's trusted PSARA License consultancy by Indrani Consulting Services — helping private security agencies get licensed and stay compliant.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[hsl(var(--text-on-dark))] font-display font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              { label: "New PSARA License", href: "#services" },
              { label: "PSARA Renewal", href: "#services" },
              { label: "Documents Required", href: "#documents" },
              { label: "FAQ", href: "#faq" },
              { label: "Contact Us", href: "#contact" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-on-dark-muted hover:text-primary transition-colors duration-200">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[hsl(var(--text-on-dark))] font-display font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-4 text-sm text-on-dark-muted">
            <li>
              <a href="tel:+919558350004" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone size={15} className="text-primary" />
                +91 95583 50004
              </a>
            </li>
            <li>
              <a href="mailto:info@indraniconsulting.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail size={15} className="text-primary" />
                meetrajsinh.y.jadeja@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={15} className="text-primary mt-0.5" />
              Ahmedabad, Gujarat, India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[hsl(var(--navy-lighter)/0.5)] pt-8 text-center text-xs text-on-dark-muted space-y-1.5">
        <p>© {new Date().getFullYear()} Indrani Consulting Services. All rights reserved.</p>
        <p className="max-w-lg mx-auto leading-relaxed">
          Disclaimer: We provide consultancy services. Final approval depends on the respective state authority.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
