import { MessageSquare, FileCheck, FilePen, Landmark, BadgeCheck } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Free Consultation", desc: "Discuss your requirements with our PSARA experts." },
  { icon: FileCheck, title: "Document Collection & Verification", desc: "We collect and verify all necessary documents." },
  { icon: FilePen, title: "Drafting & Application Filing", desc: "Prepare and submit your application to the authority." },
  { icon: Landmark, title: "Government Follow-up", desc: "Coordinate with authorities for timely processing." },
  { icon: BadgeCheck, title: "License Issuance / Renewal", desc: "Receive your PSARA License confirmation." },
];

const ProcessSection = () => (
  <section className="section-dark py-20 lg:py-28">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Our Simple 5-Step Process
        </h2>
        <p className="text-on-dark-muted max-w-xl mx-auto">
          A streamlined process designed for speed and accuracy.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="text-center">
            <div className="relative mx-auto mb-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center">
                <s.icon size={28} className="text-primary" />
              </div>
              <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
            </div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-2">{s.title}</h4>
            <p className="text-on-dark-muted text-xs leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
