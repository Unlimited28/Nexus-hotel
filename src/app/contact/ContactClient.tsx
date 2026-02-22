"use client";

import { SectionHeader } from "@/components/ui/section-header";
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message. This is a demo form, but in a production environment, your inquiry would be sent to our executive team.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="pt-32 pb-20">
      <div className="section-container">
        <SectionHeader
          subtitle="Get In Touch"
          title="Connect With Excellence"
          description="Whether you're planning an executive stay, a corporate event, or have a specific inquiry, our team is ready to assist you with the highest level of hospitality."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Information */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gold mb-2">
                  <MapPin size={24} />
                  <h4 className="font-serif text-xl font-bold">Our Location</h4>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  12 Admiralty Way, Victoria Island,<br />
                  Lagos, Nigeria
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gold mb-2">
                  <Phone size={24} />
                  <h4 className="font-serif text-xl font-bold">Direct Lines</h4>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Reservations: +234 812 345 6789<br />
                  Front Desk: +234 812 345 6000
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gold mb-2">
                  <Mail size={24} />
                  <h4 className="font-serif text-xl font-bold">Email Us</h4>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  reservations@nexusgrandhotel.com<br />
                  concierge@nexusgrandhotel.com
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gold mb-2">
                  <Clock size={24} />
                  <h4 className="font-serif text-xl font-bold">Inquiry Hours</h4>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Front Desk: 24/7<br />
                  Sales: 8:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            <div className="p-8 bg-midnight border border-gold/10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#25D366]/10 text-[#25D366] flex items-center justify-center rounded-full shrink-0">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Instant Reservation</h4>
                  <p className="text-foreground/60 text-sm mb-4">Chat directly with our booking agents for immediate confirmation.</p>
                  <a
                    href="https://wa.me/2348123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Start Chat <Send size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-[350px] w-full border border-gold/10 grayscale brightness-75 hover:grayscale-0 transition-all duration-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15858.96677465715!2d3.424355599999999!3d6.4272183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf53280e4953f%3A0x7d06637953287019!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-midnight p-10 md:p-16 border border-gold/10">
            <h3 className="text-3xl font-serif font-bold mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-gold font-bold">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-background border border-gold/10 px-4 py-3 text-foreground focus:border-gold outline-none transition-colors rounded-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-gold font-bold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-background border border-gold/10 px-4 py-3 text-foreground focus:border-gold outline-none transition-colors rounded-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-widest text-gold font-bold">Subject</label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-background border border-gold/10 px-4 py-3 text-foreground focus:border-gold outline-none transition-colors rounded-sm"
                  placeholder="Reservation Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-gold font-bold">Your Message</label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-background border border-gold/10 px-4 py-3 text-foreground focus:border-gold outline-none transition-colors rounded-sm resize-none"
                  placeholder="Tell us more about your requirements..."
                />
              </div>
              <button
                type="submit"
                className="btn-gold w-full flex items-center justify-center gap-3"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
