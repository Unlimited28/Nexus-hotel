"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const galleryImages = [
  { id: 1, category: "Rooms", src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800", title: "Deluxe Suite" },
  { id: 2, category: "Dining", src: "https://images.unsplash.com/photo-1550966842-28a2a2b9633e?auto=format&fit=crop&q=80&w=800", title: "Fine Dining Area" },
  { id: 3, category: "Exterior", src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800", title: "Hotel Exterior" },
  { id: 4, category: "Amenities", src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800", title: "Rooftop Pool" },
  { id: 5, category: "Rooms", src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800", title: "Executive Suite" },
  { id: 6, category: "Dining", src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", title: "Cocktail Bar" },
  { id: 7, category: "Amenities", src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800", title: "Fitness Center" },
  { id: 8, category: "Rooms", src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800", title: "Presidential Bedroom" },
  { id: 9, category: "Exterior", src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800", title: "Main Lobby" },
  { id: 10, category: "Amenities", src: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800", title: "Conference Hall" },
  { id: 11, category: "Dining", src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800", title: "Gourmet Breakfast" },
  { id: 12, category: "Rooms", src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800", title: "Suite Bathroom" },
];

const categories = ["All", "Rooms", "Dining", "Exterior", "Amenities"];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="pt-32 pb-20">
      <div className="section-container">
        <SectionHeader
          subtitle="Visual Journey"
          title="The Grand Gallery"
          description="Immerse yourself in the visual splendor of Nexus Grand Hotel & Suites. From our meticulously designed suites to our world-class facilities."
          centered
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-8 py-2 text-xs uppercase tracking-[0.2em] font-bold border transition-all duration-300",
                activeCategory === category
                  ? "bg-gold text-background border-gold"
                  : "bg-transparent text-foreground border-gold/20 hover:border-gold/50"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square group cursor-pointer overflow-hidden border border-gold/10"
              onClick={() => setSelectedImage(image)}
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                <Maximize2 size={32} className="text-gold mb-4" />
                <span className="text-xs uppercase tracking-widest text-gold mb-1">{image.category}</span>
                <h4 className="text-lg font-serif font-bold">{image.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-10 right-10 text-gold hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>

          <div className="relative w-full max-w-6xl aspect-[16/9] md:aspect-auto md:max-h-[80vh] overflow-hidden shadow-2xl border border-gold/10">
            <Image
              src={selectedImage.src}
              alt={selectedImage.title}
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
            <span className="text-gold text-xs uppercase tracking-[0.3em] block mb-2">{selectedImage.category}</span>
            <h3 className="text-2xl md:text-3xl font-serif font-bold">{selectedImage.title}</h3>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="section-container text-center pt-20">
        <p className="text-foreground/60 mb-8 italic">Experience it for yourself.</p>
        <a
          href="https://wa.me/2348123456789"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          Book Your Reservation
        </a>
      </div>
    </div>
  );
}
