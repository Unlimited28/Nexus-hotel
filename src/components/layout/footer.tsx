import Link from "next/link";
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight border-t border-gold/10 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <Logo />
          <p className="text-foreground/60 leading-relaxed font-sans text-sm">
            Experience refined luxury in the heart of Victoria Island. We blend modern executive comfort with exceptional hospitality to create seamless stays for the global traveler.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-background transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-background transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-background transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {["Home", "Rooms", "About Us", "Amenities", "Gallery", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" us", "")}`}
                  className="text-foreground/70 hover:text-gold transition-colors text-sm uppercase tracking-wider"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold mb-8">Rooms & Suites</h4>
          <ul className="space-y-4">
            {["Deluxe Room", "Executive Suite", "Presidential Suite"].map((item) => (
              <li key={item}>
                <Link href="/rooms" className="text-foreground/70 hover:text-gold transition-colors text-sm uppercase tracking-wider">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold mb-8">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="text-gold shrink-0" size={20} />
              <span className="text-foreground/70 text-sm leading-relaxed">
                12 Admiralty Way, Victoria Island,<br />Lagos, Nigeria
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="text-gold shrink-0" size={20} />
              <span className="text-foreground/70 text-sm">+234 812 345 6789</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="text-gold shrink-0" size={20} />
              <span className="text-foreground/70 text-sm">reservations@nexusgrandhotel.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-foreground/40 text-xs tracking-widest uppercase">
          © {currentYear} Nexus Grand Hotel & Suites. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <Link href="#" className="text-foreground/40 hover:text-gold text-xs tracking-widest uppercase transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-foreground/40 hover:text-gold text-xs tracking-widest uppercase transition-colors">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
