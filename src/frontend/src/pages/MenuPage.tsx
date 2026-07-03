import { ImageWithFallback } from "@/components/ImageWithFallback";
import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface MenuItemData {
  id: number;
  category: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

const categories = [
  "All",
  "Tea",
  "Coffee",
  "Cold Drinks",
  "Sandwiches",
  "Lassi",
  "Specials",
];

const menuItems: MenuItemData[] = [
  {
    id: 1,
    category: "Tea",
    name: "Masala Chai",
    description:
      "Traditional Indian spiced tea with ginger, cardamom, and cloves",
    price: 40,
    image: "/assets/generated/masala-chai.dim_800x600.jpg",
  },
  {
    id: 2,
    category: "Tea",
    name: "Adrak Chai",
    description: "Strong ginger tea for the perfect morning kick",
    price: 35,
    image: "/assets/generated/adrak-chai.dim_800x600.jpg",
  },
  {
    id: 3,
    category: "Tea",
    name: "Elaichi Chai",
    description: "Fragrant cardamom-infused tea",
    price: 40,
    image: "/assets/generated/elaichi-chai.dim_800x600.jpg",
  },
  {
    id: 4,
    category: "Coffee",
    name: "Filter Coffee",
    description: "South Indian style filter coffee with frothy milk",
    price: 50,
    image: "/assets/generated/filter-coffee.dim_800x600.jpg",
  },
  {
    id: 5,
    category: "Coffee",
    name: "Cold Coffee",
    description: "Chilled coffee blended with ice cream",
    price: 80,
    image: "/assets/generated/cold-coffee.dim_800x600.jpg",
  },
  {
    id: 6,
    category: "Cold Drinks",
    name: "Lemon Soda",
    description: "Refreshing lemon soda with mint and spices",
    price: 60,
    image: "/assets/generated/lemon-soda.dim_800x600.jpg",
  },
  {
    id: 7,
    category: "Cold Drinks",
    name: "Mango Shake",
    description: "Creamy mango milkshake with real fruit pulp",
    price: 90,
    image: "/assets/generated/mango-shake.dim_800x600.jpg",
  },
  {
    id: 8,
    category: "Sandwiches",
    name: "Veg Grilled Sandwich",
    description: "Grilled vegetable sandwich with cheese and chutney",
    price: 70,
    image: "/assets/generated/veg-grilled-sandwich.dim_800x600.jpg",
  },
  {
    id: 9,
    category: "Sandwiches",
    name: "Paneer Tikka Sandwich",
    description: "Spicy paneer tikka in toasted bread",
    price: 90,
    image: "/assets/generated/paneer-tikka-sandwich.dim_800x600.jpg",
  },
  {
    id: 10,
    category: "Lassi",
    name: "Sweet Lassi",
    description: "Traditional Punjabi sweet yogurt drink",
    price: 60,
    image: "/assets/generated/sweet-lassi.dim_800x600.jpg",
  },
  {
    id: 11,
    category: "Lassi",
    name: "Mango Lassi",
    description: "Creamy mango and yogurt blend",
    price: 80,
    image: "/assets/generated/mango-lassi.dim_800x600.jpg",
  },
  {
    id: 12,
    category: "Specials",
    name: "Kulhad Chai",
    description: "Chai served in traditional clay cups for authentic flavor",
    price: 50,
    image: "/assets/generated/kulhad-chai.dim_800x600.jpg",
  },
  {
    id: 13,
    category: "Specials",
    name: "Tandoori Chai",
    description: "Smoky chai prepared in a tandoor for unique taste",
    price: 60,
    image: "/assets/generated/tandoori-chai.dim_800x600.jpg",
  },
  {
    id: 14,
    category: "Specials",
    name: "Rose Milk",
    description: "Fragrant rose-flavored milk with nuts",
    price: 70,
    image: "/assets/generated/rose-milk.dim_800x600.jpg",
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

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Our Menu
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore our handcrafted selection of chai, coffee, refreshments, and
            more.
          </p>
        </div>
      </section>

      {/* Filters */}
      <Section>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-card pl-10 pr-4 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              data-ocid="menu.search_input"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filter by:</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-smooth ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
              data-ocid={`menu.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center" data-ocid="menu.empty_state">
            <p className="text-muted-foreground">No items found.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, _i) => (
              <RevealSection key={item.id}>
                <div className="group overflow-hidden rounded-xl bg-card shadow-warm transition-smooth hover:shadow-elevated">
                  <div className="relative h-52 overflow-hidden bg-muted">
                    <ImageWithFallback
                      src={item.image || "/assets/images/placeholder.svg"}
                      alt={item.name}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                      ₹{item.price}
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="mb-2 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {item.category}
                    </span>
                    <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
