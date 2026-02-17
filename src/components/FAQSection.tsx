import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

const FAQSection = () => (
  <section id="faq" className="py-20 lg:py-28 section-light">
    <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-card border border-border rounded-xl px-5"
          >
            <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
