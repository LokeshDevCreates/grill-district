"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus, Flame } from "lucide-react";
import { burgers } from "@/lib/data";
import type { Burger } from "@/types";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

const categories = ["All", "Beef", "Chicken", "Veggie", "Premium"];

function BurgerCard({ burger }: { burger: Burger }) {
  const { addItem, removeItem, updateQty, items } = useCart();
  const cartItem = items.find((i) => i.burger.id === burger.id);
  const qty = cartItem?.quantity ?? 0;

  const handleAdd = () => {
    addItem(burger);
  };

  const handleIncrease = () => updateQty(burger.id, qty + 1);
  const handleDecrease = () => {
    if (qty === 1) removeItem(burger.id);
    else updateQty(burger.id, qty - 1);
  };

  return (
    <article
      className="burger-card relative glass rounded-3xl overflow-hidden group transition-all duration-500 flex flex-col"
      aria-label={`${burger.name} — $${burger.price.toFixed(2)}`}
    >
      {/* Badge */}
      {burger.badge && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-brand-gradient text-white text-xs font-oswald font-semibold tracking-wide shadow-neon-sm">
          {burger.badge}
        </div>
      )}

      {/* In-cart indicator */}
      {qty > 0 && (
        <div className="absolute top-4 right-4 z-10 w-6 h-6 rounded-full bg-brand-orange flex items-center justify-center shadow-neon-sm" aria-hidden="true">
          <span className="text-white text-xs font-bold">{qty}</span>
        </div>
      )}

      {/* Image */}
      <div className="img-zoom relative h-52 w-full bg-brand-gray">
        <Image
          src={burger.image}
          alt={burger.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-oswald font-semibold text-white text-lg leading-tight">
              {burger.name}
            </h3>
            {burger.spiceLevel && burger.spiceLevel > 1 && (
              <div className="flex shrink-0" aria-label={`Spice level: ${burger.spiceLevel} out of 3`}>
                {Array.from({ length: burger.spiceLevel }).map((_, i) => (
                  <Flame key={i} className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                ))}
              </div>
            )}
          </div>
          <p className="text-white/50 text-sm mt-1.5 leading-relaxed line-clamp-2">
            {burger.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <span className="font-bebas text-2xl gradient-text" aria-label={`Price: $${burger.price.toFixed(2)}`}>
            ${burger.price.toFixed(2)}
          </span>

          {qty === 0 ? (
            <button
              onClick={handleAdd}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-oswald font-semibold bg-brand-gradient text-white shadow-neon-sm hover:shadow-neon transition-all btn-magnetic"
              aria-label={`Add ${burger.name} to order`}
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2" role="group" aria-label={`${burger.name} quantity`}>
              <button
                onClick={handleDecrease}
                className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white hover:border-brand-red/50 hover:text-brand-red transition-all"
                aria-label={`Remove one ${burger.name}`}
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span
                className="font-bebas text-xl text-brand-orange w-5 text-center"
                aria-live="polite"
                aria-label={`${qty} in cart`}
              >
                {qty}
              </span>
              <button
                onClick={handleIncrease}
                className="w-8 h-8 rounded-lg bg-brand-gradient flex items-center justify-center text-white shadow-neon-sm transition-all btn-magnetic"
                aria-label={`Add another ${burger.name}`}
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Hover glow border */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,107,0,0.3)" }}
        aria-hidden="true"
      />
    </article>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { itemCount, total } = useCart();

  const filtered =
    activeCategory === "All"
      ? burgers
      : burgers.filter((b) => b.category === activeCategory);

  return (
    <section
      id="menu"
      className="py-24 bg-brand-black relative overflow-hidden"
      aria-labelledby="menu-heading"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">Our Menu</p>
          <h2
            id="menu-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none gradient-text"
          >
            Featured Burgers
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            Every burger hand-crafted, flame-grilled, and built to make you come back.
          </p>
        </div>

        {/* Category filter */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-12"
          role="group"
          aria-label="Filter burgers by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-xl font-oswald font-medium text-sm tracking-wide transition-all duration-200 btn-magnetic",
                activeCategory === cat
                  ? "bg-brand-gradient text-white shadow-neon-sm"
                  : "glass text-white/60 hover:text-white hover:border-brand-orange/20"
              )}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Burger grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Burger menu items"
        >
          {filtered.map((burger) => (
            <div key={burger.id} role="listitem">
              <BurgerCard burger={burger} />
            </div>
          ))}
        </div>

        {/* Sticky cart summary — appears when items are added */}
        {itemCount > 0 && (
          <div
            className="mt-10 glass-orange rounded-2xl p-5 flex items-center justify-between gap-4 border border-brand-orange/20"
            role="status"
            aria-live="polite"
            aria-label={`Cart: ${itemCount} item${itemCount !== 1 ? "s" : ""}, total $${total.toFixed(2)}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-neon-sm shrink-0">
                <Flame className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="text-white font-oswald font-semibold text-sm">
                  {itemCount} item{itemCount !== 1 ? "s" : ""} in your order
                </p>
                <p className="text-brand-orange font-bebas text-lg leading-none">
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>
            <a
              href="#order"
              className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white font-oswald font-semibold text-sm btn-magnetic shadow-neon"
              aria-label={`Proceed to order — ${itemCount} items, $${total.toFixed(2)}`}
            >
              Order Now →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
