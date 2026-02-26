import { useMemo, useState } from "react";
import { Phone, MessageCircle, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ContactSection = () => {
  const { toast } = useToast();
  const { ref, visible } = useScrollReveal();

  const PHONE_DISPLAY = "+91 95583 50004";
  const PHONE_E164 = "919558350004";
  const TEL_LINK = `tel:+${PHONE_E164}`;
  const WA_LINK = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
    "Hi, I need help with PSARA License (New/Renewal)."
  )}`;

  const initial = useMemo(
    () => ({
      name: "",
      phone: "",
      email: "",
      service: "",
      state: "",
      requirement: "",
      company: "",
    }),
    []
  );

  const [formData, setFormData] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const onlyDigits = (v: string) => v.replace(/\D/g, "");

  const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbwbTKQdTNaC7ICxxKwglZ1qhm3Js-Fn__9mVTIvJrgvgQWZsz3HpM259d7rab6EgVnN/exec";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.company) return;

    if (!formData.name || !formData.phone || !formData.service) {
      toast({
        title: "Please fill required fields.",
        description: "Name, Phone and Service are required.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          state: formData.state,
          requirement: formData.requirement,
          source: "psara-website",
          company: formData.company || "",
        }),
      });

      if (!response.ok) throw new Error("Network error");

      const text = await response.text();
      let result: { ok?: boolean; error?: string };
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("Invalid response from Apps Script");
      }

      if (result.ok) {
        toast({
          title: "Enquiry submitted!",
          description: "Our team will contact you within 30 minutes.",
        });
        setFormData(initial);
      } else {
        throw new Error(result.error || "Submission failed");
      }
    } catch {
      toast({
        title: "Submission failed",
        description: "Please try again or contact us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-background">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="section-heading">
          <h2 className="text-foreground">Get in Touch</h2>
          <p>Reach out for a free consultation today.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {/* Left — Contact info */}
          <div className="md:col-span-2 space-y-4">
            <a href={TEL_LINK} className="card-elevated p-6 group cursor-pointer block">
              <div className="w-10 h-10 rounded-xl bg-green-light flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Phone size={20} className="text-primary" />
              </div>
              <h4 className="font-display font-semibold text-foreground mb-1">Call Us</h4>
              <span className="text-muted-foreground text-sm group-hover:text-primary transition-colors">
                {PHONE_DISPLAY}
              </span>
            </a>

            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="card-elevated p-6 group cursor-pointer block">
              <div className="w-10 h-10 rounded-xl bg-green-light flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <MessageCircle size={20} className="text-primary" />
              </div>
              <h4 className="font-display font-semibold text-foreground mb-1">WhatsApp Us</h4>
              <span className="text-muted-foreground text-sm group-hover:text-primary transition-colors">
                Chat with us instantly
              </span>
            </a>

            <div className="flex items-center gap-2 text-muted-foreground text-sm px-1 pt-2">
              <Clock size={14} className="text-primary" />
              <span>Average response time: within 30 mins</span>
            </div>
          </div>

          {/* Right — Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 card-elevated p-8 lg:p-10 space-y-4"
          >
            <div className="mb-2">
              <h3 className="font-display font-semibold text-foreground text-lg">
                Get Free Consultation
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                Share your details — we'll call you back shortly.
              </p>
            </div>

            {/* honeypot hidden field */}
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="absolute opacity-0 pointer-events-none h-0 w-0"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12 rounded-xl"
              />
              <Input
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: onlyDigits(e.target.value).slice(0, 10),
                  })
                }
                required
                className="h-12 rounded-xl"
              />
            </div>

            <Input
              placeholder="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 rounded-xl"
            />

            <Select
              value={formData.service}
              onValueChange={(v) => setFormData({ ...formData, service: v })}
            >
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Select Service *" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New PSARA License</SelectItem>
                <SelectItem value="renewal">PSARA License Renewal</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="h-12 rounded-xl"
            />

            <Textarea
              placeholder="Your Requirement"
              rows={4}
              value={formData.requirement}
              onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
              className="rounded-xl resize-none"
            />

            <Button
              type="submit"
              size="lg"
              className="w-full text-base"
              disabled={submitting}
            >
              <Send size={18} />
              {submitting ? "Submitting..." : "Submit Enquiry"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
