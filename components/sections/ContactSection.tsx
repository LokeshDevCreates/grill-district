import { MapPin, Clock, Phone, Mail, Instagram, Twitter, Youtube } from "lucide-react";

const hours = [
  { day: "Monday – Thursday", time: "11:00 AM – 12:00 AM" },
  { day: "Friday – Saturday", time: "11:00 AM – 2:00 AM" },
  { day: "Sunday", time: "12:00 PM – 11:00 PM" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#", username: "@grilldistrict" },
  { icon: Twitter, label: "Twitter", href: "#", username: "@grilldistrict" },
  { icon: Youtube, label: "YouTube", href: "#", username: "Grill District" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-brand-gray relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
            Find Us
          </p>
          <h2
            id="contact-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
          >
            Come Dine <span className="gradient-text">With Us</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map placeholder */}
          <div
            className="lg:col-span-2 glass rounded-3xl overflow-hidden h-80 lg:h-full min-h-[320px] relative"
            role="img"
            aria-label="Map showing Grill District location at 420 District Avenue, Downtown, NY 10001"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-brand-gradient flex items-center justify-center shadow-neon animate-pulse">
                <MapPin className="w-10 h-10 text-white" aria-hidden="true" />
              </div>
              <div className="text-center">
                <p className="text-white font-oswald font-semibold text-xl">Grill District</p>
                <p className="text-white/50 text-sm mt-1">420 District Avenue, Downtown, NY 10001</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-brand-gradient text-white font-oswald font-semibold text-sm btn-magnetic shadow-neon-sm"
                aria-label="Open location in Google Maps (opens in new tab)"
              >
                Open in Maps
              </a>
            </div>
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: "linear-gradient(rgba(255,107,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              aria-hidden="true"
            />
          </div>

          {/* Info cards */}
          <div className="flex flex-col gap-5">
            {/* Address */}
            <div className="glass rounded-2xl p-6 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-brand-orange" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-oswald font-semibold text-white text-sm mb-1">Location</h3>
                <address className="text-white/50 text-sm not-italic leading-relaxed">
                  420 District Avenue<br />
                  Downtown, New York<br />
                  NY 10001
                </address>
              </div>
            </div>

            {/* Hours */}
            <div className="glass rounded-2xl p-6 flex gap-4 flex-1">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-brand-orange" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="font-oswald font-semibold text-white text-sm mb-3">Opening Hours</h3>
                <dl className="flex flex-col gap-2">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-2">
                      <dt className="text-white/50 text-xs">{h.day}</dt>
                      <dd className="text-brand-orange text-xs font-semibold whitespace-nowrap">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Contact */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-3">
              <h3 className="font-oswald font-semibold text-white text-sm">Get In Touch</h3>
              <a
                href="tel:+12125551234"
                className="flex items-center gap-3 text-white/60 hover:text-brand-orange transition-colors text-sm"
                aria-label="Call us at +1 (212) 555-1234"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                +1 (212) 555-1234
              </a>
              <a
                href="mailto:hello@grilldistrict.com"
                className="flex items-center gap-3 text-white/60 hover:text-brand-orange transition-colors text-sm"
                aria-label="Email us at hello@grilldistrict.com"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                hello@grilldistrict.com
              </a>
              <div className="pt-3 border-t border-white/5">
                <p className="text-white/40 text-xs mb-3 font-oswald uppercase tracking-wider">Follow Us</p>
                <div className="flex gap-3" role="list" aria-label="Social media links">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      role="listitem"
                      aria-label={`Follow us on ${social.label} as ${social.username}`}
                      className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/50 hover:text-brand-orange hover:border-brand-orange/30 transition-colors"
                    >
                      <social.icon className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
