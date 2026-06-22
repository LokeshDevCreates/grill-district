"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import type { Testimonial } from "@/types";

const avatarColors = [
  "from-orange-500 to-red-500",
  "from-purple-500 to-pink-500",
  "from-blue-500 to-cyan-500",
  "from-green-500 to-teal-500",
  "from-yellow-500 to-orange-500",
  "from-rose-500 to-pink-500",
];

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <article
      className="glass rounded-3xl p-6 w-[320px] shrink-0 flex flex-col gap-4 hover:border-brand-orange/20 transition-all duration-300 group"
      aria-label={`Review by ${testimonial.name}`}
    >
      {/* Stars */}
      <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" aria-hidden="true" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-white/70 text-sm leading-relaxed flex-1">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* User */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/5">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold shrink-0`}
          aria-hidden="true"
        >
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-white text-sm font-semibold font-oswald">{testimonial.name}</p>
          <p className="text-white/40 text-xs">{testimonial.handle} · {testimonial.date}</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  // Duplicate for seamless loop
  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="reviews"
      className="py-24 bg-brand-gray overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="text-center">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
            Customer Love
          </p>
          <h2
            id="reviews-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
          >
            They&apos;re <span className="gradient-text">Obsessed</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            Real customers, real reactions. The proof is in the burger.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-container relative" aria-label="Customer reviews carousel" tabIndex={0}>
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #1A1A1A, transparent)" }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #1A1A1A, transparent)" }}
          aria-hidden="true"
        />

        <div
          className="marquee-track"
          role="list"
          aria-label="Customer testimonials"
        >
          {allTestimonials.map((t, i) => (
            <div key={`${t.id}-${i}`} role="listitem" className="px-3">
              <TestimonialCard testimonial={t} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "12,000+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "98%", label: "Would Recommend" },
            { value: "50k+", label: "Orders Delivered" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-6 text-center">
              <p className="font-bebas text-4xl gradient-text">{stat.value}</p>
              <p className="text-white/50 text-sm mt-1 font-oswald">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
