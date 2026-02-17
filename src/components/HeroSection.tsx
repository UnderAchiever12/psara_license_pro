import { CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const badges = [
  "Fast Processing",
  "Experienced Compliance Team",
  "Complete Documentation Support",
];

const HeroSection = () => (
  <section id="home" className="section-dark pt-32 pb-20 lg:pt-40 lg:pb-28">
    <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
      <span className="inline-block bg-primary/15 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
        PSARA License Experts
      </span>

      <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-primary-foreground">
        Your Trusted Partner for{" "}
        <span className="text-primary">PSARA License</span>{" "}
        (New & Renewal)
      </h1>

      <p className="text-lg md:text-xl text-on-dark-muted max-w-2xl mx-auto mb-10 leading-relaxed">
        Complete end-to-end assistance for obtaining and renewing your PSARA License across India.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <a href="#contact">
          <Button size="lg" className="bg-primary hover:bg-green-hover text-primary-foreground text-base px-8 py-6 shadow-[var(--shadow-button)]">
            Get Free Consultation
          </Button>
        </a>
        <a href="tel:+919876543210">
          <Button
            size="lg"
            variant="outline"
            className="border-[hsl(var(--text-on-dark-muted))] text-[hsl(var(--text-on-dark))] hover:bg-[hsl(var(--navy-lighter))] text-base px-8 py-6"
          >
            <Phone size={18} className="mr-2" />
            Call Now
          </Button>
        </a>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {badges.map((b) => (
          <div key={b} className="flex items-center gap-2 text-on-dark-muted text-sm">
            <CheckCircle size={18} className="text-primary flex-shrink-0" />
            {b}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
