import { Shield, RefreshCw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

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
              <p className="text-muted-foreground mb-8 leading-relaxed flex-1">{s.description}</p>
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
