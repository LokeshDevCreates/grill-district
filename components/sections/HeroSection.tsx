"use client";

import { useEffect, useRef } from "react";
import { Star, Clock, ChevronDown, Flame, Zap } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { burgers } from "@/lib/data";

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const { addItem, items } = useCart();
  const featuredBurger = burgers[0]; // Double Smash Burger
  const inCart = items.some((i) => i.burger.id === featuredBurger.id);

  useEffect(() => {
    const el = particlesRef.current;
    if (!el) return;

    const emojis = ["🧅", "🥬", "🍅", "🧀", "🥓", "🌶️", "🍔"];
    const particles = Array.from({ length: 12 }, (_, i) => {
      const span = document.createElement("span");
      span.textContent = emojis[i % emojis.length];
      span.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 20 + 14}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.4 + 0.2};
        animation: floatParticle ${Math.random() * 4 + 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 4}s;
        pointer-events: none;
        user-select: none;
        filter: blur(0.5px);
      `;
      return span;
    });

    particles.forEach((p) => el.appendChild(p));
    return () => particles.forEach((p) => el.removeChild(p));
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-black"
      aria-label="Hero section"
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-gray/30 to-transparent" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,107,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating ingredient particles */}
      <div
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-brand-orange/20">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" aria-hidden="true" />
              <span className="text-sm font-oswald text-brand-orange tracking-wide">
                Now Open Late — Until 2AM
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-bebas text-[clamp(4rem,10vw,7.5rem)] leading-none tracking-wider">
                <span className="block text-brand-white">BURGERS</span>
                <span className="block gradient-text">THAT HIT</span>
                <span className="block text-brand-white">DIFFERENT</span>
              </h1>
              <p className="mt-6 text-white/60 text-lg sm:text-xl max-w-md leading-relaxed font-inter">
                Smoky grills. Loaded flavors. Late-night cravings solved. Premium gourmet burgers crafted for the bold.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4" role="group" aria-label="Call to action buttons">
              <button
                onClick={() => {
                  const el = document.getElementById("order");
                  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
                }}
                className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-brand-gradient text-white font-oswald font-semibold text-base tracking-wide btn-magnetic shadow-neon neon-border"
              >
                <Flame className="w-5 h-5" aria-hidden="true" />
                Order Online
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("menu");
                  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
                }}
                className="flex items-center gap-2 px-7 py-4 rounded-2xl glass text-brand-white font-oswald font-semibold text-base tracking-wide btn-magnetic hover:border-brand-orange/30 transition-colors"
              >
                Explore Menu
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Social proof chips */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Rating */}
              <div className="glass px-4 py-2.5 rounded-xl flex items-center gap-2">
                <div className="flex" aria-label="4.9 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-white text-sm font-semibold">4.9</span>
                <span className="text-white/40 text-sm">/ 12k+ reviews</span>
              </div>

              {/* Delivery */}
              <div className="glass px-4 py-2.5 rounded-xl flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                <span className="text-white text-sm font-semibold">25–35 min</span>
                <span className="text-white/40 text-sm">delivery</span>
              </div>

              {/* Speed badge */}
              <div className="glass-orange px-4 py-2.5 rounded-xl flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                <span className="text-brand-orange text-sm font-semibold">Fast Delivery</span>
              </div>
            </div>
          </div>

          {/* Right — Hero image + floating card */}
          <div className="relative flex justify-center items-center">
            {/* Glow behind image */}
            <div
              className="absolute w-80 h-80 rounded-full bg-brand-orange/20 blur-3xl"
              aria-hidden="true"
            />

            {/* Main burger image */}
            <div className="relative z-10 animate-float">
              <div className="w-72 h-72 sm:w-96 sm:h-96 relative">
                <Image
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
                  alt="Grill District signature Double Smash Burger"
                  fill
                  className="object-cover rounded-full"
                  priority
                  sizes="(max-width: 640px) 288px, 384px"
                  style={{ filter: "drop-shadow(0 0 40px rgba(255,107,0,0.3))" }}
                />
              </div>
            </div>

            {/* Floating order card */}
            <div
              className="absolute bottom-0 left-0 sm:-left-8 glass px-5 py-4 rounded-2xl shadow-glass z-20 max-w-[210px]"
              role="complementary"
              aria-label="Quick add — Most ordered burger"
            >
              <p className="text-white/50 text-xs mb-1">Most Ordered</p>
              <p className="text-white font-oswald font-semibold text-sm">Double Smash Burger</p>
              <p className="text-brand-orange font-bebas text-xl mt-1">$14.99</p>
              <button
                className="mt-2 w-full py-1.5 rounded-lg bg-brand-gradient text-white text-xs font-semibold btn-magnetic"
                onClick={() => {
                  addItem(featuredBurger);
                  const el = document.getElementById("order");
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                aria-label={inCart ? "Double Smash Burger added — go to order" : "Add Double Smash Burger to order"}
              >
                {inCart ? "✓ Added!" : "Add to Order"}
              </button>
            </div>

            {/* Floating rating card top right */}
            <div
              className="absolute top-4 right-0 sm:-right-4 glass px-4 py-3 rounded-2xl z-20"
              role="complementary"
              aria-label="Restaurant rating"
            >
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" aria-hidden="true" />
                <span className="text-white font-bold text-lg">4.9</span>
              </div>
              <p className="text-white/40 text-xs">12k+ happy customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce"
        aria-hidden="true"
      >
        <span className="text-xs font-oswald tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
