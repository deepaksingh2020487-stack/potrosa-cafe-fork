import { ImageWithFallback } from "@/components/ImageWithFallback";
import { Section } from "@/components/Section";
import { StarRating } from "@/components/StarRating";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Coffee,
  Flame,
  GlassWater,
  Heart,
  Leaf,
  MapPin,
  Sandwich,
  Utensils,
} from "lucide-react";
import { motion } from "motion/react";

const signatureItems = [
  {
    icon: Coffee,
    title: "Signature Chai Collection",
    desc: "Handcrafted masala chai, adrak chai, and elichi chai brewed in traditional brass pots.",
    image: "/assets/generated/masala-chai.dim_800x600.jpg",
  },
  {
    icon: GlassWater,
    title: "Cold Refreshments",
    desc: "Refreshing cold coffee, iced teas, and seasonal fruit coolers.",
    image: "/assets/generated/cold-coffee.dim_800x600.jpg",
  },
  {
    icon: Sandwich,
    title: "Sandwich Collection",
    desc: "Grilled sandwiches with fresh veggies, cheese, and signature spreads.",
    image: "/assets/generated/paneer-tikka-sandwich.dim_800x600.jpg",
  },
  {
    icon: Flame,
    title: "Kulhad Specials",
    desc: "Authentic kulhad chai and desserts served in traditional clay cups.",
    image: "/assets/generated/mango-lassi.dim_800x600.jpg",
  },
];

const whyChoose = [
  {
    icon: Leaf,
    title: "Farm Fresh Ingredients",
    desc: "We source the finest tea leaves and fresh ingredients directly from local farms.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every cup is brewed with care and passion by our skilled chaiwalas.",
  },
  {
    icon: Utensils,
    title: "Authentic Recipes",
    desc: "Traditional Indian recipes passed down through generations.",
  },
];

const reviews = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "Best chai in Jaipur! The kulhad chai here is absolutely divine. A must-visit spot.",
  },
  {
    name: "Priya Patel",
    rating: 5,
    text: "The ambiance is so warm and cozy. Perfect place to unwind with friends.",
  },
  {
    name: "Amit Kumar",
    rating: 4,
    text: "Great sandwiches and amazing cold coffee. Service is quick and friendly.",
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

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/assets/images/hero-cafe.dim_1920x1080.jpg"
            alt="POTROSA Cafe Interior"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-4 font-display text-4xl font-bold text-white md:text-6xl lg:text-7xl">
              Welcome to POTROSA
            </h1>
            <p className="mx-auto mb-2 max-w-2xl text-xl font-medium text-white/95 md:text-2xl">
              From Soil To Soul
            </p>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80 md:text-xl">
              Experience handcrafted chai, signature refreshments and café
              moments.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
                data-ocid="hero.explore_menu_button"
              >
                Explore Menu
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-3.5 font-medium text-white backdrop-blur-sm transition-smooth hover:bg-white/20"
                data-ocid="hero.visit_us_button"
              >
                <MapPin className="h-4 w-4" />
                Visit Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Items */}
      <Section variant="muted">
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Signature Collection
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Discover our most loved offerings, crafted with passion and
              tradition.
            </p>
          </div>
        </RevealSection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatureItems.map((item, _i) => (
            <RevealSection key={item.title}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-xl bg-card shadow-warm transition-smooth hover:shadow-elevated"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            </RevealSection>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section>
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Why Customers Love Potrosa
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              We believe in quality, authenticity, and creating memorable
              experiences.
            </p>
          </div>
        </RevealSection>
        <div className="grid gap-8 md:grid-cols-3">
          {whyChoose.map((item) => (
            <RevealSection key={item.title}>
              <div className="rounded-xl bg-card p-6 shadow-warm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <item.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </Section>

      {/* Reviews */}
      <Section variant="muted">
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              What Our Guests Say
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Real stories from real customers who love POTROSA.
            </p>
          </div>
        </RevealSection>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <RevealSection key={review.name}>
              <div className="rounded-xl bg-card p-6 shadow-warm">
                <StarRating rating={review.rating} className="mb-3" />
                <p className="mb-4 text-sm text-foreground italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="font-medium text-primary">{review.name}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </Section>

      {/* Reservation CTA */}
      <Section variant="primary">
        <RevealSection>
          <div className="flex flex-col items-center text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
              Reserve Your Table
            </h2>
            <p className="mb-8 max-w-xl text-muted-foreground">
              Planning to visit? Book a table in advance and we will make sure
              everything is perfect for your arrival.
            </p>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
              data-ocid="home.reserve_table_button"
            >
              Book Now
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealSection>
      </Section>

      {/* Location Preview */}
      <Section>
        <RevealSection>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Visit Us
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Find us in the heart of Malviya Nagar, Jaipur.
            </p>
          </div>
        </RevealSection>
        <RevealSection>
          <div className="overflow-hidden rounded-xl bg-card shadow-warm">
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <h3 className="mb-4 font-display text-xl font-semibold text-foreground">
                  POTROSA Café
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>
                      Shop No 1–2, Opposite Samudayik Kendra, Behind WTP, Kalyan
                      Colony, D-Block, Malviya Nagar, Jaipur, Rajasthan 302017
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Coffee className="h-4 w-4 text-accent" />
                    <span>Mon–Sun: 7:00 AM – 10:00 PM</span>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href="tel:+918432877788"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
                    data-ocid="home.call_button"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://maps.app.goo.gl/WoatBKeCm83PnfAS6?g_st=ac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-smooth hover:bg-muted"
                    data-ocid="home.directions_button"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
              <a
                href="https://maps.app.goo.gl/WoatBKeCm83PnfAS6?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex min-h-[300px] items-center justify-center bg-muted transition-smooth hover:bg-muted/80"
                data-ocid="home.map_link"
              >
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8 text-accent" />
                  <span className="font-medium text-foreground">
                    Open in Google Maps
                  </span>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Malviya Nagar, Jaipur
                  </p>
                </div>
              </a>
            </div>
          </div>
        </RevealSection>
      </Section>
    </div>
  );
}
