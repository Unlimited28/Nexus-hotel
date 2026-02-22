"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Rooms", href: "/rooms" },
  { name: "About", href: "/about" },
  { name: "Amenities", href: "/amenities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 md:px-12",
        isScrolled
          ? "py-4 bg-background/95 backdrop-blur-sm border-b border-gold/10 shadow-lg"
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-widest uppercase transition-colors hover:text-gold",
                pathname === link.href ? "text-gold" : "text-foreground/80"
              )}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/2348123456789?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20a%20reservation%20at%20Nexus%20Grand%20Hotel%20%26%20Suites."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold !px-6 !py-2 text-xs tracking-widest uppercase"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 top-[72px] bg-background z-50 flex flex-col items-center justify-center gap-8 transition-transform duration-500 lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "text-xl font-medium tracking-widest uppercase",
              pathname === link.href ? "text-gold" : "text-foreground"
            )}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <a
          href="https://wa.me/2348123456789?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20a%20reservation%20at%20Nexus%20Grand%20Hotel%20%26%20Suites."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold w-64"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
