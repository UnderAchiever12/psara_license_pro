import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const faqs = [
  {
    q: "How long does it take to get a PSARA License?",
    a: "The timeline varies by state, but typically it takes 60–90 days from the date of application submission, depending on government processing and police verification.",
  },
  {
    q: "When should I apply for PSARA License renewal?",
    a: "You should apply for renewal at least 60 days before your current license expires to ensure uninterrupted business operations.",
  },
  {
    q: "Can I apply for a PSARA License in multiple states?",
    a: "Yes. You can apply for a multi-state PSARA license or apply separately in each state where you intend to operate your private security agency.",
  },
  {
    q: "Is police verification mandatory for PSARA License?",
    a: "Yes. Police verification of all directors, partners, and key personnel is a mandatory requirement under the PSARA Act, 2005.",
  },
  {
    q: "What happens if my PSARA License expires?",
    a: "Operating without a valid PSARA License is illegal and can attract penalties. It's critical to initiate the renewal process well before expiry.",
  },
];

const FAQSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="faq" className="py-20 lg:py-24 section-light">
      <div ref={ref} className={`container mx-auto max-w-3xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Frequently Asked Questions</h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-2xl px-6 data-[state=open]:shadow-sm transition-shadow"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline text-[15px] py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-[15px] pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
