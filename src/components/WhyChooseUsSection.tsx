import { Award, FileText, Handshake, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expert PSARA Consultants",
    desc: "Our team has years of experience navigating PSARA regulations across all Indian states.",
  },
  {
    icon: FileText,
    title: "Complete Documentation Support",
    desc: "We handle every document — from drafting to attestation — so you don't miss a single requirement.",
  },
  {
    icon: Handshake,
    title: "Direct Coordination with Authorities",
    desc: "We liaise directly with government departments for faster processing and fewer delays.",
  },
  {
    icon: ShieldCheck,
    title: "Post-License Compliance Support",
    desc: "Ongoing support for renewals, compliance audits, and regulatory changes after your license is issued.",
  },
];

const WhyChooseUsSection = () => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Why Choose Us
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-shadow duration-300 border border-border text-center"
          >
            <div className="w-14 h-14 mx-auto rounded-xl bg-green-light flex items-center justify-center mb-5">
              <f.icon size={26} className="text-primary" />
            </div>
            <h4 className="font-display text-lg font-bold text-foreground mb-2">{f.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
