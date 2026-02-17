import { useState } from "react";
import { Phone, MessageCircle, Send } from "lucide-react";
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

const ContactSection = () => {
  const { toast } = useToast();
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
    toast({ title: "Enquiry submitted!", description: "Our team will contact you within 24 hours." });
    setFormData({ name: "", phone: "", email: "", service: "", state: "", requirement: "" });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground">Reach out for a free consultation today.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Left — Contact info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
              <Phone size={24} className="text-primary mb-3" />
              <h4 className="font-semibold text-foreground mb-1">Call Us</h4>
              <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                +91 98765 43210
              </a>
            </div>
            <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
              <MessageCircle size={24} className="text-primary mb-3" />
              <h4 className="font-semibold text-foreground mb-1">WhatsApp Us</h4>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Input
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <Input
              placeholder="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Select
              value={formData.service}
              onValueChange={(v) => setFormData({ ...formData, service: v })}
            >
              <SelectTrigger>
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
            />
            <Textarea
              placeholder="Your Requirement"
              rows={4}
              value={formData.requirement}
              onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
            />
            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary hover:bg-green-hover text-primary-foreground shadow-[var(--shadow-button)]"
            >
              <Send size={18} className="mr-2" />
              Submit Enquiry
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
