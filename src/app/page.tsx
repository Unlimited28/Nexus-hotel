import Link from "next/link";
import Image from "next/image";
import { Coffee, Wifi, Waves, Utensils, Shield, Car, ArrowRight, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const featuredRooms = [
  {
    name: "Deluxe Room",
    price: "₦120,000",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
    features: ["King Bed", "City View", "Free Wi-Fi"],
  },
  {
    name: "Executive Suite",
    price: "₦250,000",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    features: ["Living Area", "Mini Bar", "Complimentary Breakfast"],
  },
  {
    name: "Presidential Suite",
    price: "₦450,000",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800",
    features: ["Private Terrace", "24/7 Butler", "Lounge Access"],
  },
];

const amenities = [
  { name: "Infinity Pool", icon: Waves, desc: "Rooftop oasis with city views" },
  { name: "Fine Dining", icon: Utensils, desc: "Chef-curated international cuisine" },
  { name: "Smart Rooms", icon: Wifi, desc: "Fully automated room controls" },
  { name: "Conference Room", icon: Shield, desc: "Executive meeting facilities" },
  { name: "Airport Transfer", icon: Car, desc: "Premium shuttle service" },
  { name: "Gourmet Coffee", icon: Coffee, desc: "Artesian blends in your room" },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2070"
            alt="Nexus Grand Hotel & Suites Exterior"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>

        <div className="section-container relative z-10 w-full">
          <div className="max-w-3xl">
            <span className="text-gold font-semibold tracking-[0.4em] uppercase mb-6 block animate-fade-in">
              Welcome to Nexus Grand
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-8 leading-[1.1] animate-slide-up">
              Experience Refined <br />
              <span className="text-gold">Luxury</span> in Lagos
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Executive comfort. Seamless booking. Exceptional hospitality in the heart of Victoria Island.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <a
                href="https://wa.me/2348123456789?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20a%20reservation%20at%20Nexus%20Grand%20Hotel%20%26%20Suites."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-lg"
              >
                Book via WhatsApp
              </a>
              <Link href="/rooms" className="btn-outline text-lg">
                Explore Rooms
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-[1px] h-20 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-background py-24 md:py-32">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000"
              alt="Luxury Hotel Lobby"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 border-[20px] border-background/20 m-4 pointer-events-none" />
          </div>
          <div>
            <SectionHeader
              subtitle="The Nexus Experience"
              title="Modern Luxury Blended with Executive Comfort"
              description="Nexus Grand Hotel & Suites is more than just a destination; it's a seamless connection between sophisticated luxury and modern efficiency. Located in the prestigious Victoria Island, we cater to the global executive who values time, technology, and refined hospitality."
            />
            <Link href="/about" className="group inline-flex items-center gap-2 text-gold font-bold tracking-widest uppercase text-sm border-b border-gold/30 pb-2 hover:border-gold transition-all">
              Learn Our Story <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="bg-midnight py-24 md:py-32">
        <div className="section-container">
          <SectionHeader
            centered
            subtitle="Our Accommodations"
            title="Suites Designed for the Discerning"
            description="Every room at Nexus Grand is a sanctuary of calm, equipped with smart technology and premium finishes."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredRooms.map((room) => (
              <div key={room.name} className="group bg-background border border-gold/10 overflow-hidden hover:border-gold/30 transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-2 border border-gold/20">
                    <span className="text-gold font-bold">{room.price}</span>
                    <span className="text-foreground/60 text-xs ml-1">/ Night</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-4">{room.name}</h3>
                  <ul className="space-y-3 mb-8">
                    {room.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-foreground/60 text-sm">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/rooms" className="block text-center border border-gold/20 py-3 text-xs tracking-[0.2em] uppercase font-bold hover:bg-gold hover:text-background transition-all">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/rooms" className="btn-outline">
              View All Accommodations
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Overview */}
      <section className="bg-background py-24 md:py-32">
        <div className="section-container">
          <SectionHeader
            centered
            subtitle="World-Class Services"
            title="Everything You Need, Exactly When You Need It"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {amenities.map((item) => (
              <div key={item.name} className="flex gap-6 group">
                <div className="w-16 h-16 shrink-0 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-all duration-500">
                  <item.icon size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold mb-2 group-hover:text-gold transition-colors">{item.name}</h4>
                  <p className="text-foreground/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-midnight py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal/5 blur-[150px] rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} className="fill-gold text-gold" />)}
            </div>
            <p className="text-2xl md:text-4xl font-serif italic text-foreground/90 leading-snug mb-12">
              &quot;The level of service at Nexus Grand is unparalleled. As a frequent business traveler, I appreciate the seamless check-in and the incredibly fast fiber-optic internet. It&apos;s my home away from home in Lagos.&quot;
            </p>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-2 border-gold/30 p-1 mb-4">
                <div className="w-full h-full bg-gold/20 rounded-full" />
              </div>
              <h5 className="font-bold tracking-widest uppercase text-sm">Alexander Okonjo</h5>
              <span className="text-gold text-xs mt-1 uppercase tracking-widest">Global Tech Executive</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-40 bg-background relative">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069"
            alt="Executive Lounge"
            fill
            className="object-cover"
          />
        </div>
        <div className="section-container relative z-10 text-center">
          <div className="max-w-3xl mx-auto bg-midnight/80 backdrop-blur-md p-12 md:p-20 border border-gold/20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Ready to Experience <span className="text-gold">Grandeur?</span></h2>
            <p className="text-xl text-foreground/70 mb-12">
              Secure your executive stay today via our seamless WhatsApp booking system.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="https://wa.me/2348123456789?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20a%20reservation%20at%20Nexus%20Grand%20Hotel%20%26%20Suites."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-12"
              >
                Reserve Your Stay Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
