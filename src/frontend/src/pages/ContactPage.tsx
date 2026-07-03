import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

function RevealSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className || ""}`}
    >
      {children}
    </div>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit to backend via actor.addInquiry
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We would love to hear from you. Reach out for reservations,
            inquiries, or just to say hello.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <RevealSection>
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Get in Touch
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-warm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Phone</h3>
                    <a
                      href="tel:+918432877788"
                      className="text-sm text-muted-foreground hover:text-primary"
                      data-ocid="contact.phone_link"
                    >
                      +91 84328 77788
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-warm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/10">
                    <MessageCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">WhatsApp</h3>
                    <a
                      href="https://wa.me/918432877788"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary"
                      data-ocid="contact.whatsapp_link"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-warm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Address</h3>
                    <p className="text-sm text-muted-foreground">
                      Shop No 1–2, Opposite Samudayik Kendra, Behind WTP, Kalyan
                      Colony, D-Block, Malviya Nagar, Jaipur, Rajasthan 302017
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-warm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">
                      Opening Hours
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Mon–Sun: 7:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Contact Form / Map */}
          <RevealSection>
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Send a Message
              </h2>
              {submitted ? (
                <div
                  className="rounded-xl bg-card p-6 text-center shadow-warm"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle className="mx-auto mb-3 h-12 w-12 text-green-500" />
                  <p className="text-foreground">
                    Thank you! We will get back to you soon.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-xl bg-card p-6 shadow-warm"
                  data-ocid="contact.form"
                >
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        placeholder="Your name"
                        data-ocid="contact.input.name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        placeholder="your@email.com"
                        data-ocid="contact.input.email"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        placeholder="+91 84328 77788"
                        data-ocid="contact.input.phone"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        placeholder="How can we help you?"
                        data-ocid="contact.input.message"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
                    data-ocid="contact.submit_button"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </RevealSection>
        </div>
      </Section>

      {/* Map */}
      <Section variant="muted">
        <RevealSection>
          <a
            href="https://maps.app.goo.gl/WoatBKeCm83PnfAS6?g_st=ac"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-96 items-center justify-center rounded-xl bg-muted shadow-warm transition-smooth hover:bg-muted/80"
            data-ocid="contact.map_link"
          >
            <div className="text-center">
              <MapPin className="mx-auto mb-2 h-10 w-10 text-accent" />
              <span className="font-display text-lg font-medium text-foreground">
                View on Google Maps
              </span>
              <p className="mt-1 text-sm text-muted-foreground">
                Malviya Nagar, Jaipur
              </p>
            </div>
          </a>
        </RevealSection>
      </Section>
    </div>
  );
}
