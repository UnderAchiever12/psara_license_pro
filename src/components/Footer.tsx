import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="section-dark py-14">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        {/* About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">P</span>
            </div>
            <span className="text-primary-foreground font-display text-lg font-bold">
              PSARA<span className="text-primary">Hub</span>
            </span>
          </div>
          <p className="text-on-dark-muted text-sm leading-relaxed">
            India's trusted PSARA License consultancy — helping private security agencies get licensed and stay compliant.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-primary-foreground font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "New PSARA License", href: "#services" },
              { label: "PSARA Renewal", href: "#services" },
              { label: "Documents Required", href: "#documents" },
              { label: "Contact Us", href: "#contact" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-on-dark-muted hover:text-primary transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-primary-foreground font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-on-dark-muted">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-primary" />
              +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-primary" />
              info@psarahub.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-primary mt-0.5" />
              New Delhi, India
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h4 className="text-primary-foreground font-semibold mb-4">Need Help?</h4>
          <p className="text-on-dark-muted text-sm mb-4">
            Speak with a PSARA expert today.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary hover:bg-green-hover text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Free Consultation
          </a>
        </div>
      </div>

      <div className="border-t border-navy-lighter pt-6 text-center text-xs text-on-dark-muted">
        <p className="mb-1">© {new Date().getFullYear()} PSARAHub. All rights reserved.</p>
        <p>
          Disclaimer: We provide consultancy services. Final approval depends on the respective state authority.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
