"use client";

import { Flame, Instagram, Twitter, Youtube, Facebook, Mail } from "lucide-react";

const footerLinks = {
  Menu: ["Burgers", "Loaded Fries", "Grilled Specials", "Craft Shakes", "Combo Deals"],
  Company: ["About Us", "Careers", "Press", "Sustainability", "Blog"],
  Support: ["FAQs", "Contact Us", "Track Order", "Allergy Info", "Feedback"],
};

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/5" role="contentinfo">
      {/* Newsletter */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-bebas text-3xl tracking-widest gradient-text">Stay In The Know</p>
            <p className="text-white/50 text-sm mt-1">Late-night drops, exclusive deals, new menu alerts.</p>
          </div>
          <form
            className="flex gap-2 w-full max-w-md"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="your@email.com"
              required
              autoComplete="email"
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-brand-gradient text-white font-oswald font-semibold text-sm btn-magnetic shadow-neon whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4" aria-label="Grill District home">
              <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-neon">
                <Flame className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <span className="font-bebas text-2xl tracking-widest gradient-text">Grill District</span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Bold flavors. Urban energy. The finest gourmet burgers crafted for the modern generation. Order online or visit us tonight.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6" role="list" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`Follow us on ${social.label}`}
                  role="listitem"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-white/50 hover:text-brand-orange hover:border-brand-orange/30 transition-colors"
                >
                  <social.icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3 className="font-oswald font-semibold text-white tracking-wide mb-4 text-sm uppercase">
                {category}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/50 hover:text-brand-orange text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Grill District. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
