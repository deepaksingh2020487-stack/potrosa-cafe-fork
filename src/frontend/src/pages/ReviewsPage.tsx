import { Section } from "@/components/Section";
import { StarRating } from "@/components/StarRating";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const approvedReviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    text: "Best chai in Jaipur! The kulhad chai here is absolutely divine. A must-visit spot for chai lovers.",
    date: "2024-12-15",
  },
  {
    id: 2,
    name: "Priya Patel",
    rating: 5,
    text: "The ambiance is so warm and cozy. Perfect place to unwind with friends over a cup of masala chai.",
    date: "2024-11-28",
  },
  {
    id: 3,
    name: "Amit Kumar",
    rating: 4,
    text: "Great sandwiches and amazing cold coffee. Service is quick and friendly. Will definitely come back!",
    date: "2024-11-10",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    rating: 5,
    text: "POTROSA has become my daily ritual. The tandoori chai is something you must try at least once!",
    date: "2024-10-22",
  },
  {
    id: 5,
    name: "Vikram Singh",
    rating: 5,
    text: "Authentic flavors, great prices, and wonderful staff. This is what a real Indian café should be.",
    date: "2024-10-05",
  },
  {
    id: 6,
    name: "Neha Reddy",
    rating: 4,
    text: "Love the lassi and rose milk here. The place is always clean and the staff is very courteous.",
    date: "2024-09-18",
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

export function ReviewsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Customer Reviews
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            See what our guests have to say about their POTROSA experience.
          </p>
        </div>
      </section>

      {/* Reviews Grid */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {approvedReviews.map((review, i) => (
            <RevealSection key={review.id}>
              <div
                className="rounded-xl bg-card p-6 shadow-warm"
                data-ocid={`reviews.item.${i + 1}`}
              >
                <StarRating rating={review.rating} className="mb-3" />
                <p className="mb-4 text-sm leading-relaxed text-foreground italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-primary">
                    {review.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {review.date}
                  </span>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </Section>
    </div>
  );
}
