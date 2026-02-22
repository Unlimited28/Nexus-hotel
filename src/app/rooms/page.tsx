import { Metadata } from "next";
import Image from "next/image";
import { Check, Coffee, Wifi, Tv, Wind, ShieldCheck, User } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Luxury Rooms & Suites | Nexus Grand Hotel & Suites",
  description: "Explore our executive accommodations, from Deluxe Rooms to the Presidential Suite. Each designed for the modern business traveler in Lagos.",
};

const rooms = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: "₦120,000",
    description: "The Deluxe Room offers a perfect blend of comfort and functionality. Designed for the modern business traveler, it features a spacious workstation, a plush king-sized bed, and panoramic views of Victoria Island's skyline.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    ],
    features: ["42 sqm", "King Size Bed", "High-speed Wi-Fi", "Mini Bar", "4K Smart TV", "Rain Shower", "Work Desk"],
    capacity: "2 Adults",
  },
  {
    id: "executive",
    name: "Executive Suite",
    price: "₦250,000",
    description: "Elevate your stay in our Executive Suite. Featuring a separate living area for meetings or relaxation, this suite is tailored for high-level professionals who require additional space and privacy without compromising on luxury.",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1591088398332-8a77d399c845?auto=format&fit=crop&q=80&w=800",
    ],
    features: ["75 sqm", "Separate Living Area", "Executive Lounge Access", "Nespresso Machine", "Premium Toiletries", "Walk-in Closet", "Evening Turndown Service"],
    capacity: "2 Adults, 1 Child",
  },
  {
    id: "presidential",
    name: "Presidential Suite",
    price: "₦450,000",
    description: "The pinnacle of luxury at Nexus Grand. Our Presidential Suite offers an expansive floor plan with a dining area, a private office, and a terrace overlooking the Atlantic. Includes 24/7 dedicated butler service for a truly bespoke experience.",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
    ],
    features: ["150 sqm", "Dining Room & Pantry", "Private Office", "Atlantic Ocean View", "Personal Butler", "Jacuzzi Tub", "Airport Limousine Transfer"],
    capacity: "4 Adults",
  },
];

export default function RoomsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="section-container">
        <SectionHeader
          subtitle="Accommodations"
          title="Refined Living Spaces"
          description="Each of our rooms and suites is a masterpiece of contemporary design, offering a sanctuary of calm amidst the vibrant energy of Lagos."
        />

        <div className="space-y-32">
          {rooms.map((room, index) => (
            <div key={room.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2 space-y-4">
                <div className="relative aspect-[16/9] overflow-hidden border border-gold/10">
                  <Image
                    src={room.images[0]}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-video overflow-hidden border border-gold/10">
                    <Image
                      src={room.images[1]}
                      alt={`${room.name} detail`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-midnight flex flex-col justify-center p-6 border border-gold/10">
                    <span className="text-gold font-bold text-2xl">{room.price}</span>
                    <span className="text-foreground/50 text-xs uppercase tracking-widest mt-1">Per Night</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 px-3 py-1 bg-gold/10 text-gold text-xs font-bold uppercase tracking-widest border border-gold/20">
                    <User size={14} /> {room.capacity}
                  </div>
                  <div className="w-px h-4 bg-gold/30" />
                  <span className="text-foreground/60 text-xs uppercase tracking-[0.2em]">Luxury Accommodation</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{room.name}</h2>
                <p className="text-foreground/70 text-lg leading-relaxed mb-8">
                  {room.description}
                </p>

                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10">
                  {room.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <Check size={18} className="text-gold shrink-0" />
                      <span className="text-foreground/80 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/2348123456789?text=Hello%2C%20I%E2%80%99d%20like%20to%20book%20the%20${encodeURIComponent(room.name)}%20at%20Nexus%20Grand%20Hotel%20%26%20Suites.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full md:w-auto"
                >
                  Book {room.name} via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Section */}
      <section className="bg-midnight mt-32 py-24 border-y border-gold/10">
        <div className="section-container">
          <SectionHeader
            centered
            subtitle="At a Glance"
            title="Room Amenities"
            className="mb-16"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: Wifi, label: "High-Speed Wi-Fi" },
              { icon: Coffee, label: "Nespresso Coffee" },
              { icon: Tv, label: "Smart IPTV" },
              { icon: Wind, label: "Climate Control" },
              { icon: ShieldCheck, label: "Digital Safe" },
              { icon: Coffee, label: "Premium Mini Bar" },
              { icon: User, label: "24/7 Service" },
              { icon: Check, label: "Daily Laundry" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center text-gold">
                  <item.icon size={28} />
                </div>
                <span className="text-sm font-medium tracking-wide text-foreground/80">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
