import { Link, useLocation } from "@tanstack/react-router";
import { Coffee, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reserve", to: "/reservation" },
  { label: "Contact", to: "/contact" },
  { label: "Reviews", to: "/reviews" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-subtle border-border"
          : "bg-card border-transparent"
      }`}
      data-ocid="navbar"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-display font-bold text-primary"
          data-ocid="navbar.logo"
        >
          <Coffee className="h-6 w-6 text-accent" />
          <span>POTROSA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-smooth ${
                location.pathname === link.to
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              data-ocid={`navbar.link.${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admin"
            className="ml-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
            data-ocid="navbar.admin_button"
          >
            Admin
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label="Toggle menu"
          data-ocid="navbar.mobile_toggle"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition-smooth ${
                  location.pathname === link.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-ocid={`navbar.mobile_link.${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/admin"
              className="mt-2 rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
              data-ocid="navbar.mobile_admin_button"
            >
              Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
