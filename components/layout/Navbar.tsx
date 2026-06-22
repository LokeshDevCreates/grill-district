"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Flame, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#why-us", label: "About" },
  { href: "#deals", label: "Deals" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const sectionIds = ["menu", "why-us", "deals", "reviews", "delivery", "gallery", "order", "contact"];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { itemCount } = useCart();

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver — track which section is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      // Offset for fixed navbar height (64px) + announcement bar (36px)
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "glass border-b border-white/10 shadow-glass py-2"
            : "bg-transparent py-4"
        )}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
            aria-label="Scroll to top — Grill District"
          >
            <div className="w-9 h-9 rounded-lg bg-brand-gradient flex items-center justify-center shadow-neon group-hover:scale-110 transition-transform">
              <Flame className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bebas text-2xl tracking-widest gradient-text">
              Grill District
            </span>
          </button>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium font-oswald tracking-wide transition-all duration-200",
                    activeSection === link.href
                      ? "text-brand-orange bg-brand-orange/10"
                      : "text-brand-white/70 hover:text-brand-white hover:bg-white/5"
                  )}
                  aria-current={activeSection === link.href ? "page" : undefined}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Cart badge + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Cart badge — shows when items added */}
            {itemCount > 0 && (
              <button
                onClick={() => scrollTo("#order")}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-brand-orange/30 text-white font-oswald font-semibold text-sm btn-magnetic"
                aria-label={`View cart — ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
              >
                <ShoppingBag className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                <span className="text-brand-orange">{itemCount}</span>
                <span className="text-white/70">{itemCount === 1 ? "item" : "items"}</span>
              </button>
            )}

            <button
              onClick={() => scrollTo("#order")}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white font-oswald font-semibold text-sm tracking-wide btn-magnetic shadow-neon neon-border"
              aria-label="Order Now"
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              Order Now
            </button>

            <button
              className="md:hidden p-2 rounded-lg text-brand-white glass"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 flex flex-col"
          style={{ background: "rgba(11,11,11,0.97)" }}
        >
          {/* Close button top-right */}
          <div className="flex justify-end px-4 pt-4">
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg glass text-white"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-neon">
                <Flame className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <span className="font-bebas text-3xl tracking-widest gradient-text">Grill District</span>
            </div>

            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col items-center gap-5" role="list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={cn(
                        "text-3xl font-bebas tracking-widest transition-colors",
                        activeSection === link.href
                          ? "text-brand-orange"
                          : "text-brand-white/80 hover:text-brand-orange"
                      )}
                      aria-current={activeSection === link.href ? "page" : undefined}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {itemCount > 0 && (
              <button
                onClick={() => scrollTo("#order")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-brand-orange/30 text-white font-oswald font-semibold"
                aria-label={`View cart — ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
              >
                <ShoppingBag className="w-5 h-5 text-brand-orange" aria-hidden="true" />
                <span className="text-brand-orange font-bold">{itemCount}</span> item{itemCount !== 1 ? "s" : ""} in cart
              </button>
            )}

            <button
              onClick={() => scrollTo("#order")}
              className="mt-2 px-8 py-4 rounded-2xl bg-brand-gradient text-white font-bebas text-2xl tracking-widest shadow-neon btn-magnetic"
              aria-label="Order Now"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}
