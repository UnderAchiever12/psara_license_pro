import { MessageSquare, FileCheck, FilePen, Landmark, BadgeCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  { icon: MessageSquare, title: "Free Consultation", desc: "Discuss your requirements with our PSARA experts." },
  { icon: FileCheck, title: "Document Collection", desc: "We collect and verify all necessary documents." },
  { icon: FilePen, title: "Application Filing", desc: "Prepare and submit your application to the authority." },
  { icon: Landmark, title: "Government Follow-up", desc: "Coordinate with authorities for timely processing." },
  { icon: BadgeCheck, title: "License Issued", desc: "Receive your PSARA License confirmation." },
];

const ProcessSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="section-dark py-20 lg:py-24">
      <div ref={ref} className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-[hsl(var(--text-on-dark))]">Our Simple 5-Step Process</h2>
          <p className="!text-on-dark-muted">A streamlined process designed for speed and accuracy.</p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[10%] right-[10%] h-[2px] bg-[hsl(var(--navy-lighter))]" />

          <div className="grid grid-cols-5 gap-6 relative z-10">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className={`text-center transition-all duration-600 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${(i + 1) * 120}ms` }}
              >
                <div className="relative mx-auto mb-5">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[hsl(var(--navy-lighter))] border-2 border-[hsl(var(--navy-lighter))] flex items-center justify-center transition-colors hover:border-primary">
                    <s.icon size={24} className="text-primary" />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-md">
                    {i + 1}
                  </span>
                </div>
                <h4 className="font-display font-semibold text-[hsl(var(--text-on-dark))] text-sm mb-1.5">{s.title}</h4>
                <p className="text-on-dark-muted text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((s, i) => (
            <div key={s.title} className="flex items-start gap-4">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--navy-lighter))] flex items-center justify-center">
                  <s.icon size={20} className="text-primary" />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <div className="pt-1">
                <h4 className="font-display font-semibold text-[hsl(var(--text-on-dark))] text-sm mb-1">{s.title}</h4>
                <p className="text-on-dark-muted text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
