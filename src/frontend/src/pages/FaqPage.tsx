import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: "What are your opening hours?",
    answer:
      "We are open every day from 7:00 AM to 10:00 PM. On weekends, we extend our hours until 11:00 PM.",
  },
  {
    question: "Do you accept table reservations?",
    answer:
      "Yes! You can reserve a table through our website or by calling us directly. We recommend booking in advance for weekends.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes, we have limited parking space available behind our shop. Street parking is also available in the area.",
  },
  {
    question: "Do you offer home delivery?",
    answer:
      "Currently, we do not offer home delivery. However, you can always visit us for the full POTROSA experience.",
  },
  {
    question: "Are there vegan options on the menu?",
    answer:
      "Yes, we have several vegan-friendly options including our fruit coolers, certain chai varieties, and select sandwiches.",
  },
  {
    question: "Do you have Wi-Fi?",
    answer:
      "Yes, we offer free high-speed Wi-Fi for all our guests. Ask our staff for the password when you visit.",
  },
  {
    question: "Can I host a private event at POTROSA?",
    answer:
      "Absolutely! We love hosting private gatherings, birthday celebrations, and small corporate events. Contact us for details.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, UPI, and all major credit/debit cards. Digital wallets like Paytm and Google Pay are also welcome.",
  },
];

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

function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={`faq-${item.question.slice(0, 20)}-${i}`}
          className="rounded-xl border border-border bg-card shadow-subtle"
          data-ocid={`faq.item.${i + 1}`}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between p-5 text-left"
            data-ocid={`faq.toggle.${i + 1}`}
          >
            <span className="font-medium text-foreground">{item.question}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === i && (
            <div className="px-5 pb-5 text-sm text-muted-foreground">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function FaqPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Everything you need to know about POTROSA.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <RevealSection>
            <FaqAccordion items={faqData} />
          </RevealSection>
        </div>
      </Section>
    </div>
  );
}
