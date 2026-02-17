import { CheckCircle, Building, Users, Briefcase, Scale } from "lucide-react";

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

const EligibilitySection = () => (
  <section className="py-20 lg:py-28 section-light">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Who Can Apply for PSARA License?
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {entities.map((e) => (
          <div
            key={e.label}
            className="bg-card rounded-xl p-6 text-center card-shadow border border-border"
          >
            <div className="w-12 h-12 mx-auto rounded-lg bg-green-light flex items-center justify-center mb-4">
              <e.icon size={24} className="text-primary" />
            </div>
            <p className="font-semibold text-foreground">{e.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-2xl p-8 card-shadow border border-border">
        <h3 className="font-display text-xl font-bold text-foreground mb-4">
          Minimum Requirements
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {requirements.map((r) => (
            <div key={r} className="flex items-start gap-3">
              <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground text-sm leading-relaxed">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default EligibilitySection;
