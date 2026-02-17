import { Award, FileText, Handshake, ShieldCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  {
    icon: Award,
    title: "Expert PSARA Consultants",
    desc: "Years of experience navigating PSARA regulations across all Indian states.",
  },
  {
    icon: FileText,
    title: "Complete Documentation",
    desc: "We handle every document — from drafting to attestation — so nothing is missed.",
  },
  {
    icon: Handshake,
    title: "Authority Coordination",
    desc: "Direct liaison with government departments for faster processing and fewer delays.",
  },
  {
    icon: ShieldCheck,
    title: "Post-License Support",
    desc: "Ongoing support for renewals, compliance audits, and regulatory changes.",
  },
];

const WhyChooseUsSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-24 bg-background">
      <div ref={ref} className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Why Choose Us</h2>
          <p>Trusted by businesses across India for PSARA compliance.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`card-elevated p-6 lg:p-8 text-center transition-all duration-600 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-green-light flex items-center justify-center mb-5">
                <f.icon size={24} className="text-primary" />
              </div>
              <h4 className="font-display text-base font-bold text-foreground mb-2">{f.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
