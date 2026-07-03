import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Calendar,
  CheckCircle,
  Clock,
  FileText,
  Phone,
  User,
  Users,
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

export function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit to backend via actor.addReservation
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Reserve a Table
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Book your spot and we will have everything ready for you.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-xl">
          <RevealSection>
            {submitted ? (
              <div
                className="rounded-xl bg-card p-8 text-center shadow-warm"
                data-ocid="reservation.success_state"
              >
                <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
                <h2 className="mb-2 font-display text-2xl font-bold text-foreground">
                  Reservation Received!
                </h2>
                <p className="text-muted-foreground">
                  Thank you, {formData.name}. We have received your reservation
                  request and will confirm shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-xl bg-card p-6 shadow-warm md:p-8"
                data-ocid="reservation.form"
              >
                <h2 className="mb-6 font-display text-xl font-semibold text-foreground">
                  Booking Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <User className="h-4 w-4 text-accent" />
                      Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                      placeholder="Your full name"
                      data-ocid="reservation.input.name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <Phone className="h-4 w-4 text-accent" />
                      Phone
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                      placeholder="+91 99999 99999"
                      data-ocid="reservation.input.phone"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                      >
                        <Calendar className="h-4 w-4 text-accent" />
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        data-ocid="reservation.input.date"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="res-time"
                        className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                      >
                        <Clock className="h-4 w-4 text-accent" />
                        Time
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                        data-ocid="reservation.input.time"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <Users className="h-4 w-4 text-accent" />
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                      data-ocid="reservation.input.guests"
                    >
                      {Array.from({ length: 10 }).map((_, i) => (
                        <option key={`guest-${i + 1}`} value={i + 1}>
                          {i + 1} {i === 0 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="res-notes"
                      className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <FileText className="h-4 w-4 text-accent" />
                      Notes (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
                      placeholder="Any special requests..."
                      data-ocid="reservation.input.notes"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-primary py-3 font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
                  data-ocid="reservation.submit_button"
                >
                  Submit Reservation
                </button>
              </form>
            )}
          </RevealSection>
        </div>
      </Section>
    </div>
  );
}
