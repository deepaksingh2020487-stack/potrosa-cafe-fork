import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, Coffee, Heart, Leaf } from "lucide-react";

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    desc: "POTROSA started as a small chai stall with a dream to serve authentic Indian chai to everyone.",
  },
  {
    year: "2020",
    title: "Growing Community",
    desc: "Word spread and our little stall became a beloved spot for chai lovers across Jaipur.",
  },
  {
    year: "2022",
    title: "New Home",
    desc: "We moved to our current location in Malviya Nagar, expanding our menu and our family.",
  },
  {
    year: "2024",
    title: "From Soil To Soul",
    desc: "Today, POTROSA is more than a café — it is a community hub where every cup tells a story.",
  },
];

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "We use eco-friendly packaging and source ingredients from local, sustainable farms.",
  },
  {
    icon: Heart,
    title: "Community",
    desc: "POTROSA is a gathering place for friends, families, and strangers who become friends.",
  },
  {
    icon: Coffee,
    title: "Quality",
    desc: "We never compromise on the quality of our ingredients or the care in our preparation.",
  },
  {
    icon: Award,
    title: "Tradition",
    desc: "Our recipes honor generations of Indian culinary heritage while embracing modern tastes.",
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

export function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-primary/10">
        <div className="relative z-10 container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Our Story
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            From a humble chai stall to a beloved café — the journey of POTROSA.
          </p>
        </div>
      </section>

      {/* Story */}
      <Section>
        <RevealSection>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-foreground">
              POTROSA was born from a simple belief: that the best chai comes
              from the heart. What started as a small stall serving masala chai
              to morning commuters has grown into a warm, welcoming café where
              every cup is brewed with love and every guest is treated like
              family.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our name, POTROSA, reflects our philosophy — from the soil where
              our tea leaves grow to the soul of every person who walks through
              our doors. We are not just serving chai; we are sharing a piece of
              our heritage.
            </p>
          </div>
        </RevealSection>
      </Section>

      {/* Timeline */}
      <Section variant="muted">
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Journey
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Milestones that shaped who we are today.
            </p>
          </div>
        </RevealSection>
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />
          {timeline.map((item, i) => (
            <RevealSection key={item.year}>
              <div
                className={`relative mb-8 flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden w-1/2 md:block" />
                <div className="absolute left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground md:left-1/2">
                  {item.year.slice(2)}
                </div>
                <div
                  className={`ml-10 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <span className="mb-1 block text-sm font-bold text-primary">
                    {item.year}
                  </span>
                  <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section>
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Values
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              The principles that guide everything we do.
            </p>
          </div>
        </RevealSection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <RevealSection key={value.title}>
              <div className="rounded-xl bg-card p-6 text-center shadow-warm">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </Section>
    </div>
  );
}
