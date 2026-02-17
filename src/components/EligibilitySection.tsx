import { CheckCircle, Building, Users, Briefcase, Scale } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const entities = [
  { icon: Users, label: "Individuals" },
  { icon: Briefcase, label: "Partnership Firms" },
  { icon: Building, label: "Private Limited Companies" },
  { icon: Scale, label: "LLPs" },
];

const requirements = [
  "Valid office address in the state of application",
  "Clean background with no criminal record",
  "Training compliance as per state norms",
  "Police verification of all directors/partners",
];

const EligibilitySection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-24 section-light">
      <div ref={ref} className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Who Can Apply for PSARA License?</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
          {entities.map((e, i) => (
            <div
              key={e.label}
              className={`card-elevated p-6 text-center transition-all duration-500`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-green-light flex items-center justify-center mb-4">
                <e.icon size={22} className="text-primary" />
              </div>
              <p className="font-display font-semibold text-foreground text-sm">{e.label}</p>
            </div>
          ))}
        </div>

        <div className="card-elevated p-8 lg:p-10">
          <h3 className="font-display text-xl font-bold text-foreground mb-6">
            Minimum Requirements
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {requirements.map((r) => (
              <div key={r} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-light flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle size={14} className="text-primary" />
                </div>
                <span className="text-muted-foreground text-[15px] leading-relaxed">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EligibilitySection;
