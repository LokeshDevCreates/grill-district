"use client";

import { useState } from "react";
import { Check, Zap } from "lucide-react";
import { combos } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ComboSection() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="deals"
      className="py-24 bg-brand-black relative overflow-hidden"
      aria-labelledby="deals-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
            Combo Deals
          </p>
          <h2
            id="deals-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
          >
            Stack Your <span className="gradient-text">Savings</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            More food. Less spend. Pick your combo and feast like a champion.
          </p>
        </div>

        {/* Combo grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Combo deals"
        >
          {combos.map((combo) => {
            const isSelected = selected === combo.id;
            const isPopular = combo.popular;

            return (
              <div
                key={combo.id}
                role="article"
                className={cn(
                  "relative rounded-3xl p-6 flex flex-col gap-5 cursor-pointer transition-all duration-300 group",
                  isPopular
                    ? "bg-brand-gradient shadow-neon border border-brand-orange/50"
                    : "glass hover:border-brand-orange/20",
                  isSelected && !isPopular && "border-brand-orange/40 shadow-neon-sm"
                )}
                onClick={() => setSelected(isSelected ? null : combo.id)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(isSelected ? null : combo.id);
                  }
                }}
                aria-label={`${combo.name}${isSelected ? ", selected" : ""}`}
              >
                {/* Badge */}
                {combo.badge && (
                  <span
                    className={cn(
                      "absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-oswald font-semibold tracking-wide whitespace-nowrap",
                      isPopular
                        ? "bg-yellow-400 text-black"
                        : "bg-white/10 text-brand-orange border border-brand-orange/30"
                    )}
                  >
                    {combo.badge}
                  </span>
                )}

                {/* Pricing */}
                <div>
                  <div className="flex items-end gap-2">
                    <span
                      className={cn(
                        "font-bebas text-4xl",
                        isPopular ? "text-white" : "gradient-text"
                      )}
                    >
                      ${combo.price}
                    </span>
                    <span
                      className={cn(
                        "text-sm line-through mb-1",
                        isPopular ? "text-white/50" : "text-white/30"
                      )}
                      aria-label={`Original price: $${combo.originalPrice}`}
                    >
                      ${combo.originalPrice}
                    </span>
                  </div>
                  <h3
                    className={cn(
                      "font-oswald font-semibold text-lg mt-1",
                      isPopular ? "text-white" : "text-white"
                    )}
                  >
                    {combo.name}
                  </h3>
                  <p
                    className={cn(
                      "text-sm mt-1 leading-relaxed",
                      isPopular ? "text-white/80" : "text-white/50"
                    )}
                  >
                    {combo.description}
                  </p>
                </div>

                {/* Items list */}
                <ul className="flex flex-col gap-2 flex-1" role="list" aria-label={`${combo.name} includes`}>
                  {combo.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check
                        className={cn(
                          "w-4 h-4 shrink-0",
                          isPopular ? "text-white" : "text-brand-orange"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm",
                          isPopular ? "text-white/90" : "text-white/60"
                        )}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#order"
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "flex items-center justify-center gap-2 py-3 rounded-xl font-oswald font-semibold text-sm tracking-wide transition-all btn-magnetic",
                    isPopular
                      ? "bg-white text-brand-orange hover:bg-white/90"
                      : "bg-brand-gradient text-white shadow-neon-sm hover:shadow-neon"
                  )}
                  aria-label={`Order ${combo.name} for $${combo.price}`}
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  Get This Deal
                </a>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" aria-hidden="true" />
    </section>
  );
}
