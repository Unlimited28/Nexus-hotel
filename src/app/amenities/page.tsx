import { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Waves, Utensils, Briefcase, Dumbbell, Car, Clock, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "World-Class Amenities | Nexus Grand Hotel & Suites",
  description: "Experience our infinity pool, fine dining, executive conference facilities, and more at Lagos' premier luxury hotel.",
};

const amenities = [
  {
    id: "pool",
    name: "Infinity Pool",
    description: "Located on our 12th-floor rooftop, our infinity pool offers a breathtaking panoramic view of the Lagos skyline and the Atlantic Ocean. A perfect retreat for an evening swim or a morning lap session.",
    details: ["Temperature Controlled", "Poolside Bar & Grill", "Luxury Cabanas", "Open 6:00 AM - 10:00 PM"],
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200",
    icon: Waves,
  },
  {
    id: "dining",
    name: "The Meridian Restaurant",
    description: "Experience a culinary journey led by our world-class executive chefs. We specialize in contemporary fusion, blending local West African flavors with international fine-dining techniques.",
    details: ["Private Dining Rooms", "Extensive Wine Cellar", "Gourmet Breakfast Buffet", "24/7 Room Service"],
    image: "https://images.unsplash.com/photo-1550966842-28a2a2b9633e?auto=format&fit=crop&q=80&w=1200",
    icon: Utensils,
  },
  {
    id: "conference",
    name: "Executive Conference Center",
    description: "Equipped with the latest in audiovisual technology, our meeting spaces are designed for productivity and impact. Ideal for board meetings, executive retreats, and international summits.",
    details: ["Smart Presentation Systems", "Video Conferencing Facilities", "Full Catering Support", "Dedicated Event Manager"],
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=1200",
    icon: Briefcase,
  },
  {
    id: "fitness",
    name: "Elite Fitness Club",
    description: "Stay active with our state-of-the-art TechnoGym equipment. Our fitness center provides everything you need for a complete workout, from strength training to cardiovascular endurance.",
    details: ["Personal Training Available", "Steam & Sauna Rooms", "Yoga & Pilates Studio", "Complimentary Refreshments"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200",
    icon: Dumbbell,
  },
  {
    id: "transfer",
    name: "VIP Airport Transfer",
    description: "Begin and end your journey in comfort. Our fleet of premium luxury vehicles ensures a safe, timely, and executive-level transfer between the hotel and Murtala Muhammed International Airport.",
    details: ["BMW & Mercedes Fleet", "On-board Wi-Fi", "Professional Chauffeurs", "Meet & Greet Service"],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200",
    icon: Car,
  },
  {
    id: "lounge",
    name: "Nexus Executive Lounge",
    description: "An exclusive space for our suite guests. Enjoy complimentary breakfast, afternoon tea, and evening cocktails in a quiet, sophisticated environment designed for work and networking.",
    details: ["Quiet Zones for Focus", "Complimentary Bar", "Dedicated Concierge", "International Press"],
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
    icon: Shield,
  },
];

export default function AmenitiesPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container">
        <SectionHeader
          subtitle="Guest Services"
          title="World-Class Amenities"
          description="At Nexus Grand, we offer a comprehensive range of facilities designed to meet the needs of the modern executive traveler."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item) => (
            <div key={item.id} className="bg-midnight border border-gold/10 overflow-hidden hover:border-gold/30 transition-all duration-500 group flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gold/90 text-background flex items-center justify-center">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">{item.name}</h3>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <p className="text-foreground/60 text-sm leading-relaxed mb-8 flex-grow">
                  {item.description}
                </p>
                <div className="space-y-3 pt-6 border-t border-gold/10">
                  {item.details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span className="text-foreground/80 text-xs uppercase tracking-widest">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Highlight */}
      <section className="bg-background py-32 mt-20 relative overflow-hidden">
        <div className="section-container relative z-10 bg-midnight border border-gold/10 p-12 lg:p-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                subtitle="Exclusive Access"
                title="Nexus Concierge 24/7"
                description="Our dedicated lifestyle managers are available around the clock to assist with restaurant reservations, travel arrangements, and local recommendations. Booking via WhatsApp ensures instant connectivity."
              />
              <div className="grid grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <Clock className="text-gold shrink-0" size={24} />
                  <div>
                    <h5 className="font-bold text-sm mb-1 uppercase tracking-widest">Instant Booking</h5>
                    <p className="text-foreground/50 text-xs">Real-time reservation assistance.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield className="text-gold shrink-0" size={24} />
                  <div>
                    <h5 className="font-bold text-sm mb-1 uppercase tracking-widest">VIP Security</h5>
                    <p className="text-foreground/50 text-xs">Uncompromising guest safety.</p>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <a
                  href="https://wa.me/2348123456789?text=Hello%2C%20I%20need%20assistance%20from%20the%20concierge."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Contact Concierge
                </a>
              </div>
            </div>
            <div className="relative aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&q=80&w=1000"
                alt="Hotel Lobby Concierge"
                fill
                className="object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
