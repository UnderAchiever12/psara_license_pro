import { FileCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const agencyDocs = [
  { title: "PAN Card of the Agency", desc: "Valid PAN card issued in the name of the agency. Self-attested copy required." },
  { title: "GST Registration (if applicable)", desc: "GST certificate if the agency's turnover exceeds the threshold limit." },
  { title: "Office Address Proof", desc: "Rent agreement, ownership deed, or utility bill for the registered office address." },
  { title: "Incorporation Documents", desc: "Certificate of Incorporation, MOA, AOA, or Partnership Deed as applicable." },
];

const personalDocs = [
  { title: "Aadhaar Card", desc: "Valid Aadhaar card of all directors/partners. Self-attested copy required." },
  { title: "PAN Card", desc: "Individual PAN card of each director/partner for identity verification." },
  { title: "Passport Size Photograph", desc: "Recent passport-size photographs with white background." },
  { title: "Address Proof", desc: "Utility bill, bank statement, or voter ID for residential address verification." },
];

const DocumentsSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="documents" className="py-20 lg:py-24 bg-background">
      <div ref={ref} className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Documents Required</h2>
          <p>Keep these documents ready for a smooth application process.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {[
            { title: "Agency Documents", docs: agencyDocs },
            { title: "Director / Partner Documents", docs: personalDocs },
          ].map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-2 mb-5">
                <FileCheck size={20} className="text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">
                  {group.title}
                </h3>
              </div>
              <Accordion type="single" collapsible className="space-y-2.5">
                {group.docs.map((doc, i) => (
                  <AccordionItem
                    key={i}
                    value={`${group.title}-${i}`}
                    className="bg-card border border-border rounded-2xl px-5 data-[state=open]:shadow-sm transition-shadow"
                  >
                    <AccordionTrigger className="text-[15px] font-medium text-foreground hover:no-underline py-4">
                      {doc.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm pb-4 leading-relaxed">
                      {doc.desc}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DocumentsSection;
