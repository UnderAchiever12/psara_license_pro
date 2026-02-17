import { CheckCircle, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const badges = [
  "Fast Processing",
  "Experienced Compliance Team",
  "Complete Documentation Support",
];

const HeroSection = () => (
  <section id="home" className="relative overflow-hidden section-dark pt-32 pb-24 lg:pt-44 lg:pb-32">
    {/* Subtle gradient orbs */}
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[hsl(var(--green)/0.06)] blur-[120px] pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[hsl(var(--green)/0.04)] blur-[100px] pointer-events-none" />

    <div className="container mx-auto text-center max-w-3xl relative z-10">
      <span className="inline-flex items-center gap-2 bg-[hsl(var(--green)/0.1)] text-primary text-sm font-semibold px-4 py-2 rounded-full mb-8 border border-[hsl(var(--green)/0.2)] animate-fade-in-up">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
        PSARA License Experts
      </span>

      <h1 className="font-display text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.1] mb-6 text-[hsl(var(--text-on-dark))] animate-fade-in-up [animation-delay:100ms]">
        Your Trusted Partner for{" "}
        <span className="text-primary">PSARA License</span>{" "}
        <span className="block sm:inline">(New & Renewal)</span>
      </h1>

      <p className="text-lg md:text-xl text-on-dark-muted max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up [animation-delay:200ms]">
        Complete end-to-end assistance for obtaining and renewing your PSARA License across India.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14 animate-fade-in-up [animation-delay:300ms]">
        <a href="#contact">
          <Button size="lg" className="w-full sm:w-auto text-base px-8">
            Get Free Consultation
            <ArrowRight size={18} />
          </Button>
        </a>
        <a href="tel:+919876543210">
          <Button size="lg" variant="outline-light" className="w-full sm:w-auto text-base px-8">
            <Phone size={18} />
            Call Now
          </Button>
        </a>
      </div>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 animate-fade-in-up [animation-delay:400ms]">
        {badges.map((b) => (
          <div key={b} className="flex items-center gap-2.5 text-on-dark-muted text-sm">
            <CheckCircle size={16} className="text-primary flex-shrink-0" />
            {b}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
