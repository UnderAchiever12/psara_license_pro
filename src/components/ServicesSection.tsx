import { Shield, RefreshCw, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const newLicenseDocs = [
  "Application form (Form-I) duly filled and signed",
  "Certificate of Incorporation / Partnership Deed / Proprietorship Proof",
  "PAN Card of the company/firm",
  "GST Registration Certificate (if applicable)",
  "Office Address Proof (Rent Agreement / Ownership Document)",
  "Identity Proof of all Directors/Partners (Aadhaar, PAN, Passport)",
  "Passport-size photographs of Directors/Partners",
  "Police Verification Report of Directors/Partners",
  "Character Certificate of Directors/Partners",
  "Training Certificate of Security Guards (if applicable)",
  "NOC from the local police station",
  "Affidavit on ₹100 stamp paper",
  "Board Resolution authorizing the signatory",
];

const renewalDocs = [
  "Existing PSARA License (original copy)",
  "Renewal Application Form duly filled and signed",
  "Guard Photo",
  "Guard details",
  "PF Number",
  "Aadhar card",
  "Income tax",
  "ISPS Certificate",
  "Updated list of security guards with training details",
  "Updated police verification reports",
  "Proof of compliance with previous license conditions",
  "Latest audited financial statements",
  "GST returns filed during the license period",
  "Office Address Proof (current)",
  "Updated Identity Proof of all Directors/Partners",
  "No-objection Certificate from local police",
  "Affidavit on ₹100 stamp paper for renewal",
  "Details of any changes in Directors/Partners since last license",
];

const services = [
  {
    icon: Shield,
    title: "New PSARA License",
    description:
      "Full support for obtaining state or multi-state PSARA license including documentation, liaison, and compliance assistance.",
    cta: "Apply for New License",
    docsHeading: "Documents Required for New PSARA License",
    docs: newLicenseDocs,
  },
  {
    icon: RefreshCw,
    title: "PSARA License Renewal",
    description:
      "Hassle-free renewal before license expiry to ensure uninterrupted business operations.",
    cta: "Renew Now",
    docsHeading: "Documents Required for Renewal of PSARA License",
    docs: renewalDocs,
  },
];

const ServicesSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="services" className="py-20 lg:py-24 bg-background">
      <div ref={ref} className={`container mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Our PSARA Services</h2>
          <p>Comprehensive solutions for all your PSARA licensing needs.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`card-elevated p-8 lg:p-10 flex flex-col transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-green-light flex items-center justify-center mb-6">
                <s.icon size={26} className="text-primary" />
              </div>
              <h3 className="font-display text-xl lg:text-2xl font-bold text-foreground mb-3">
                {s.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{s.description}</p>

              {/* Documents Required */}
              <div className="mb-8 flex-1">
                <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider mb-4 pb-2 border-b border-border">
                  {s.docsHeading}
                </h4>
                <ul className="space-y-2.5">
                  {s.docs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-muted-foreground text-sm leading-relaxed">
                      <CheckCircle size={15} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4">
                <a href="#contact">
                  <Button>
                    {s.cta}
                  </Button>
                </a>
                <a href="#contact" className="text-primary text-sm font-semibold hover:underline underline-offset-4 inline-flex items-center gap-1 transition-all">
                  Learn more <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;