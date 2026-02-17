import { useState } from "react";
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
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    state: "",
    requirement: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast({ title: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    toast({ title: "Enquiry submitted!", description: "Our team will contact you within 30 minutes." });
    setFormData({ name: "", phone: "", email: "", service: "", state: "", requirement: "" });
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-background">
      <div ref={ref} className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <div className="section-heading">
          <h2 className="text-foreground">Get in Touch</h2>
          <p>Reach out for a free consultation today.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {/* Left — Contact info */}
          <div className="md:col-span-2 space-y-4">
            <div className="card-elevated p-6 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-green-light flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Phone size={20} className="text-primary" />
              </div>
              <h4 className="font-display font-semibold text-foreground mb-1">Call Us</h4>
              <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                +91 98765 43210
              </a>
            </div>
            <div className="card-elevated p-6 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-green-light flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <MessageCircle size={20} className="text-primary" />
              </div>
              <h4 className="font-display font-semibold text-foreground mb-1">WhatsApp Us</h4>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                +91 98765 43210
              </a>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm px-1 pt-2">
              <Clock size={14} className="text-primary" />
              <span>Average response time: within 30 mins</span>
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 card-elevated p-8 lg:p-10 space-y-4">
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
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                <SelectValue placeholder="Select Service" />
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
            >
              <Send size={18} />
              Submit Enquiry
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
