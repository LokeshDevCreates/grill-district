"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/lib/data";

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numericPart = parseFloat(target.replace(/[^0-9.]/g, ""));
          const prefix = target.replace(/[0-9.<>]/g, "").trim();
          const isDecimal = target.includes(".");
          let current = 0;
          const steps = 40;
          const increment = numericPart / steps;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericPart) {
              setDisplay(target);
              clearInterval(timer);
            } else {
              setDisplay(
                prefix + (isDecimal ? current.toFixed(1) : Math.floor(current).toString())
              );
            }
          }, 40);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}</span>;
}

export default function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="py-24 bg-brand-gray relative overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
            Why Choose Us
          </p>
          <h2
            id="why-us-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
          >
            The Grill District{" "}
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            From the flame to your plate, every detail is crafted to hit harder than the last.
          </p>
        </div>

        {/* Bento asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {/* Large feature — spans 2 cols on large */}
          <div className="lg:col-span-2 glass rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start gap-6 group hover:border-brand-orange/20 transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl group-hover:bg-brand-orange/10 transition-all"
              aria-hidden="true"
            />
            <div className="text-5xl" role="img" aria-label="Fire emoji">🔥</div>
            <div>
              <p className="font-oswald text-white/40 text-xs uppercase tracking-widest mb-1">
                {features[0].statLabel}
              </p>
              <p className="font-bebas text-5xl gradient-text mb-2">
                <AnimatedCounter target={features[0].stat} />
              </p>
              <h3 className="font-oswald font-semibold text-white text-xl mb-2">{features[0].title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{features[0].description}</p>
            </div>
          </div>

          {/* Single feature */}
          {features.slice(1).map((feature, i) => (
            <div
              key={feature.id}
              className={`glass rounded-3xl p-7 group hover:border-brand-orange/20 transition-all duration-300 relative overflow-hidden ${
                i === 3 ? "lg:col-span-2" : ""
              }`}
              role="article"
            >
              <div
                className="absolute bottom-0 left-0 w-40 h-40 bg-brand-orange/5 rounded-full blur-2xl group-hover:bg-brand-orange/8 transition-all"
                aria-hidden="true"
              />
              <div className="text-3xl mb-4" role="img" aria-label={`${feature.title} icon`}>
                {feature.icon}
              </div>
              <div className="flex items-end gap-2 mb-2">
                <p className="font-bebas text-4xl gradient-text">
                  <AnimatedCounter target={feature.stat} />
                </p>
                <p className="font-oswald text-white/40 text-xs uppercase tracking-widest mb-1">
                  {feature.statLabel}
                </p>
              </div>
              <h3 className="font-oswald font-semibold text-white text-lg mb-2">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />
    </section>
  );
}
