import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const agencyDocs = [
  "PAN Card of the Agency",
  "GST Registration (if applicable)",
  "Office Address Proof (Rent Agreement / Ownership Deed)",
  "Incorporation Documents (Certificate of Incorporation, MOA, AOA)",
];

const personalDocs = [
  "Aadhaar Card",
  "PAN Card",
  "Passport Size Photograph",
  "Address Proof (Utility Bill / Bank Statement)",
];

const DocumentsSection = () => (
  <section id="documents" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Documents Required
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Keep these documents ready for a smooth application process.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Agency Documents */}
        <div>
          <h3 className="font-display text-xl font-bold text-foreground mb-4">
            Agency Documents
          </h3>
          <Accordion type="single" collapsible className="space-y-2">
            {agencyDocs.map((doc, i) => (
              <AccordionItem
                key={i}
                value={`agency-${i}`}
                className="bg-card border border-border rounded-xl px-4"
              >
                <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">
                  {doc}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm">
                  Ensure the document is valid and up-to-date. Self-attested copies are typically required.
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Director/Partner Documents */}
        <div>
          <h3 className="font-display text-xl font-bold text-foreground mb-4">
            Director / Partner Documents
          </h3>
          <Accordion type="single" collapsible className="space-y-2">
            {personalDocs.map((doc, i) => (
              <AccordionItem
                key={i}
                value={`personal-${i}`}
                className="bg-card border border-border rounded-xl px-4"
              >
                <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">
                  {doc}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm">
                  Original document for verification and a self-attested photocopy for submission.
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  </section>
);

export default DocumentsSection;
