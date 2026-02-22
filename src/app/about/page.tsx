import { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Award, Target, Eye, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story | Nexus Grand Hotel & Suites",
  description: "Learn about the vision, hospitality philosophy, and technology-driven experience behind Nexus Grand Hotel & Suites in Victoria Island.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      {/* Brand Story */}
      <section className="section-container pb-0">
        <SectionHeader
          subtitle="Our Legacy"
          title="Where Comfort Meets Connection"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6 text-foreground/70 text-lg leading-relaxed">
            <p>
              Founded with the vision of redefining executive hospitality in West Africa, Nexus Grand Hotel & Suites stands as a beacon of modern luxury in Victoria Island, Lagos. Our journey began with a simple yet powerful premise: that luxury should be seamless, efficient, and deeply connected.
            </p>
            <p>
              The &quot;Nexus&quot; in our name represents the intersection of sophisticated comfort and the fast-paced world of global business. We have created a space where global executives can find a sanctuary that complements their lifestyle, providing the tools for productivity and the environment for profound relaxation.
            </p>
            <p className="font-serif italic text-gold text-2xl border-l-2 border-gold/30 pl-8 my-10">
              &quot;We don&apos;t just provide a room; we provide a connection to the city, to your work, and to the best version of yourself.&quot;
            </p>
            <p>
              Since our inception, we have been committed to delivering a hospitality experience that is both international in standard and local in warmth. Every detail, from our smart room controls to our curated dining experiences, is designed with the discerning traveler in mind.
            </p>
          </div>
          <div className="relative aspect-square">
            <div className="absolute inset-0 border border-gold/20 translate-x-6 translate-y-6 z-0" />
            <div className="relative z-10 w-full h-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000"
                alt="Nexus Grand Hotel & Suites Exterior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section className="bg-midnight py-24 mt-32">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 border border-gold/10 bg-background hover:border-gold/30 transition-all">
              <Eye className="text-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                To be the preferred destination for the global business traveler in Lagos, recognized for our seamless blend of technology and timeless luxury.
              </p>
            </div>
            <div className="p-10 border border-gold/10 bg-background hover:border-gold/30 transition-all">
              <Target className="text-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                To provide a frictionless hospitality experience through innovative technology, executive-grade comfort, and anticipatory service.
              </p>
            </div>
            <div className="p-10 border border-gold/10 bg-background hover:border-gold/30 transition-all">
              <ShieldCheck className="text-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold mb-4">Our Values</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Integrity in service, excellence in detail, and a commitment to providing a secure, productive environment for every guest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech-Driven Experience */}
      <section className="section-container py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80&w=1000"
              alt="Smart Room Interface"
              fill
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeader
              subtitle="The Future of Hospitality"
              title="Technology-Driven Comfort"
              description="At Nexus Grand, we believe technology should enhance, not complicate. Our guest rooms are equipped with state-of-the-art smart systems."
            />
            <ul className="space-y-6">
              {[
                { title: "One-Touch Control", desc: "Manage lighting, temperature, and curtains from your bedside tablet." },
                { title: "Ultra-Fast Connectivity", desc: "Dedicated gigabit fiber-optic internet for uninterrupted work and streaming." },
                { title: "Contactless Service", desc: "Request room service or housekeeping instantly via our WhatsApp concierge." },
              ].map((item, i) => (
                <li key={i} className="flex gap-6">
                  <div className="w-2 h-2 bg-gold rounded-full mt-2.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                    <p className="text-foreground/60 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="bg-midnight py-24 border-y border-gold/10">
        <div className="section-container">
          <SectionHeader
            centered
            subtitle="Recognition"
            title="Excellence Acknowledged"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { year: "2023", title: "Best Business Hotel", body: "Lagos Hospitality Awards" },
              { year: "2023", title: "Tech Innovation Award", body: "West African Travel Expo" },
              { year: "2022", title: "Luxury Suite of the Year", body: "Continental Hotel Review" },
              { year: "2021", title: "Excellence in Service", body: "Corporate Traveler's Choice" },
            ].map((award, i) => (
              <div key={i} className="text-center group p-8 border border-transparent hover:border-gold/20 transition-all">
                <Award className="text-gold mx-auto mb-6 opacity-40 group-hover:opacity-100 transition-opacity" size={48} />
                <span className="text-gold font-bold block mb-2">{award.year}</span>
                <h4 className="text-lg font-serif font-bold mb-1">{award.title}</h4>
                <p className="text-foreground/50 text-xs uppercase tracking-widest">{award.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
