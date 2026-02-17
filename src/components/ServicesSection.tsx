import { Shield, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Shield,
    title: "New PSARA License",
    description:
      "Full support for obtaining state or multi-state PSARA license including documentation, liaison, and compliance assistance.",
    cta: "Apply for New License",
  },
  {
    icon: RefreshCw,
    title: "PSARA License Renewal",
    description:
      "Hassle-free renewal before license expiry to ensure uninterrupted business operations.",
    cta: "Renew Now",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Our PSARA Services
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Comprehensive solutions for all your PSARA licensing needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-card rounded-2xl p-8 card-shadow hover:card-shadow-hover transition-shadow duration-300 border border-border"
          >
            <div className="w-14 h-14 rounded-xl bg-green-light flex items-center justify-center mb-6">
              <s.icon size={28} className="text-primary" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">
              {s.title}
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{s.description}</p>
            <a href="#contact">
              <Button className="bg-primary hover:bg-green-hover text-primary-foreground">
                {s.cta}
              </Button>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
