import { Link } from "@tanstack/react-router";
import { Clock, Coffee, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40" data-ocid="footer">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-display font-bold text-primary">
              <Coffee className="h-6 w-6 text-accent" />
              <span>POTROSA</span>
            </div>
            <p className="text-sm text-muted-foreground">
              From Soil To Soul — Experience handcrafted chai, signature
              refreshments and café moments in the heart of Jaipur.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Menu", to: "/menu" },
                { label: "Gallery", to: "/gallery" },
                { label: "Reservations", to: "/reservation" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground transition-smooth hover:text-primary"
                    data-ocid={`footer.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  Shop No 1–2, Opposite Samudayik Kendra, Behind WTP, Kalyan
                  Colony, D-Block, Malviya Nagar, Jaipur, Rajasthan 302017
                </span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-accent" />
                <a
                  href="tel:+918432877788"
                  className="hover:text-primary"
                  data-ocid="footer.phone_link"
                >
                  +91 84328 77788
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4 text-accent" />
                <span>Mon–Sun: 7:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">
              Opening Hours
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Monday – Friday: 7:00 AM – 10:00 PM</li>
              <li>Saturday – Sunday: 8:00 AM – 11:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {year} POTROSA. Built with love using{" "}
            <a
              href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=potrosa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
