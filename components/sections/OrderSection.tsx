"use client";

import { useState } from "react";
import { Flame, CheckCircle, AlertCircle, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

interface OrderForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

type FieldError = Partial<Record<keyof OrderForm, string>>;

const initialForm: OrderForm = { name: "", phone: "", address: "", notes: "" };

function validate(form: OrderForm): FieldError {
  const errors: FieldError = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!form.address.trim()) errors.address = "Delivery address is required.";
  return errors;
}

export default function OrderSection() {
  const { items, updateQty, removeItem, clearCart, total, itemCount } = useCart();
  const [form, setForm] = useState<OrderForm>(initialForm);
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedOrder, setSavedOrder] = useState<{ name: string; phone: string; itemCount: number; total: number } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof OrderForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstKey = Object.keys(newErrors)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSavedOrder({ name: form.name, phone: form.phone, itemCount, total });
    clearCart();
    setForm(initialForm);
    setSubmitting(false);
    setSubmitted(true);
  };

  // ── Success screen ─────────────────────────────────────
  if (submitted && savedOrder) {
    return (
      <section
        id="order"
        className="py-24 bg-brand-black relative"
        aria-labelledby="order-success-heading"
      >
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="glass rounded-3xl p-12 flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" aria-hidden="true" />
            </div>
            <div>
              <h2 id="order-success-heading" className="font-bebas text-5xl gradient-text mb-2">
                Order Received!
              </h2>
              <p className="text-white/60 text-base leading-relaxed">
                We&apos;ve got it, <strong className="text-white">{savedOrder.name}</strong>!
                Our team is firing up the grill right now.
                Confirmation coming to <strong className="text-white">{savedOrder.phone}</strong>.
              </p>
            </div>
            <div className="w-full glass-orange rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Your order</p>
                <p className="text-white font-oswald font-semibold">{savedOrder.itemCount} item{savedOrder.itemCount !== 1 ? "s" : ""}</p>
              </div>
              <p className="font-bebas text-3xl gradient-text">${savedOrder.total.toFixed(2)}</p>
            </div>
            <p className="text-brand-orange font-oswald font-semibold text-xl">⚡ ETA: 25–35 minutes</p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3 rounded-xl glass border border-white/10 text-white font-oswald font-semibold hover:border-brand-orange/30 transition-all btn-magnetic"
            >
              Place Another Order
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ── Main order section ─────────────────────────────────
  return (
    <section
      id="order"
      className="py-24 bg-brand-black relative overflow-hidden"
      aria-labelledby="order-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">Order Online</p>
          <h2
            id="order-heading"
            className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
          >
            Ready To <span className="gradient-text">Order Now?</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            Review your items, fill in your details, and we&apos;ll have it fired up and at your door in minutes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* ── LEFT: Cart summary ─────────────────── */}
          <div className="flex flex-col gap-6">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-oswald font-semibold text-white text-xl mb-5 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-orange" aria-hidden="true" />
                Your Order
                {itemCount > 0 && (
                  <span className="ml-auto text-sm font-medium text-white/40">
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </span>
                )}
              </h3>

              {items.length === 0 ? (
                /* Empty state */
                <div className="text-center py-10 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-3xl">
                    🍔
                  </div>
                  <div>
                    <p className="text-white font-oswald font-semibold text-lg">No items yet</p>
                    <p className="text-white/40 text-sm mt-1">Head to the menu and add some burgers!</p>
                  </div>
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient text-white font-oswald font-semibold text-sm btn-magnetic shadow-neon-sm"
                    aria-label="Go to menu to add items"
                  >
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    Browse Menu
                  </a>
                </div>
              ) : (
                /* Item list */
                <div>
                  <ul
                    className="flex flex-col divide-y divide-white/5"
                    role="list"
                    aria-label="Items in your order"
                  >
                    {items.map((item) => (
                      <li
                        key={item.burger.id}
                        className="py-4 flex items-center gap-4"
                        aria-label={`${item.burger.name}, quantity ${item.quantity}, $${(item.burger.price * item.quantity).toFixed(2)}`}
                      >
                        {/* Item name + unit price */}
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-oswald font-semibold text-sm truncate">
                            {item.burger.name}
                          </p>
                          <p className="text-white/40 text-xs mt-0.5">
                            ${item.burger.price.toFixed(2)} each
                          </p>
                        </div>

                        {/* Quantity stepper */}
                        <div
                          className="flex items-center gap-2 shrink-0"
                          role="group"
                          aria-label={`${item.burger.name} quantity`}
                        >
                          <button
                            onClick={() => updateQty(item.burger.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg glass border border-white/10 flex items-center justify-center text-white hover:border-brand-red/40 hover:text-brand-red transition-all"
                            aria-label={item.quantity === 1 ? `Remove ${item.burger.name}` : `Decrease ${item.burger.name} quantity`}
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span
                            className="font-bebas text-lg text-brand-orange w-4 text-center"
                            aria-live="polite"
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.burger.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-brand-gradient flex items-center justify-center text-white transition-all btn-magnetic"
                            aria-label={`Increase ${item.burger.name} quantity`}
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>

                        {/* Line total */}
                        <p
                          className="font-bebas text-xl gradient-text w-14 text-right shrink-0"
                          aria-label={`Subtotal: $${(item.burger.price * item.quantity).toFixed(2)}`}
                        >
                          ${(item.burger.price * item.quantity).toFixed(2)}
                        </p>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.burger.id)}
                          className="w-7 h-7 rounded-lg glass border border-white/5 flex items-center justify-center text-white/30 hover:text-brand-red hover:border-brand-red/30 transition-all shrink-0"
                          aria-label={`Remove ${item.burger.name} from order`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Totals */}
                  <div className="mt-5 pt-5 border-t border-white/10 space-y-2" aria-label="Order totals">
                    <div className="flex justify-between text-sm text-white/50">
                      <span>Subtotal</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-white/50">
                      <span>Delivery fee</span>
                      <span className="text-green-400">Free</span>
                    </div>
                    <div className="flex justify-between font-oswald font-bold text-white text-lg pt-2 border-t border-white/10">
                      <span>Total</span>
                      <span
                        className="font-bebas text-2xl gradient-text"
                        aria-label={`Order total: $${total.toFixed(2)}`}
                      >
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Clear cart */}
                  <button
                    onClick={clearCart}
                    className="mt-4 w-full py-2 rounded-xl glass border border-white/5 text-white/30 hover:text-brand-red hover:border-brand-red/20 text-sm font-oswald transition-all"
                    aria-label="Clear all items from cart"
                  >
                    Clear cart
                  </button>
                </div>
              )}
            </div>

            {/* Delivery guarantees */}
            <div className="glass rounded-2xl p-5 flex flex-col gap-3" aria-label="Delivery guarantees">
              {[
                { emoji: "🔥", text: "All orders flame-grilled fresh to order" },
                { emoji: "⚡", text: "Delivery in 30 minutes or the next one's free" },
                { emoji: "💬", text: "SMS updates every step of the way" },
                { emoji: "🚚", text: "Free delivery on every online order" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-lg" aria-hidden="true">{item.emoji}</span>
                  <span className="text-white/50 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Delivery details form ───────── */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h3 className="font-oswald font-semibold text-white text-xl mb-6 flex items-center gap-2">
              🛵 Delivery Details
            </h3>

            <form onSubmit={handleSubmit} noValidate aria-label="Delivery details form">
              <div className="flex flex-col gap-5">

                {/* Name */}
                <div>
                  <label htmlFor="field-name" className="block text-white/70 text-sm font-oswald font-medium mb-2">
                    Full Name <span className="text-brand-red" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    placeholder="Your full name"
                    className={cn(
                      "w-full px-4 py-3.5 rounded-xl bg-white/5 border text-white placeholder-white/25 text-sm transition-colors focus:outline-none focus:ring-2",
                      errors.name
                        ? "border-red-500/60 focus:ring-red-500/30"
                        : "border-white/10 focus:border-brand-orange focus:ring-brand-orange/20"
                    )}
                  />
                  {errors.name && (
                    <p id="error-name" className="flex items-center gap-1.5 text-red-400 text-xs mt-1.5" role="alert">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="field-phone" className="block text-white/70 text-sm font-oswald font-medium mb-2">
                    Phone Number <span className="text-brand-red" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "error-phone" : undefined}
                    placeholder="+1 (555) 000-0000"
                    className={cn(
                      "w-full px-4 py-3.5 rounded-xl bg-white/5 border text-white placeholder-white/25 text-sm transition-colors focus:outline-none focus:ring-2",
                      errors.phone
                        ? "border-red-500/60 focus:ring-red-500/30"
                        : "border-white/10 focus:border-brand-orange focus:ring-brand-orange/20"
                    )}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="flex items-center gap-1.5 text-red-400 text-xs mt-1.5" role="alert">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label htmlFor="field-address" className="block text-white/70 text-sm font-oswald font-medium mb-2">
                    Delivery Address <span className="text-brand-red" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="field-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.address}
                    aria-describedby={errors.address ? "error-address" : undefined}
                    placeholder="123 Main St, City, State"
                    className={cn(
                      "w-full px-4 py-3.5 rounded-xl bg-white/5 border text-white placeholder-white/25 text-sm transition-colors focus:outline-none focus:ring-2",
                      errors.address
                        ? "border-red-500/60 focus:ring-red-500/30"
                        : "border-white/10 focus:border-brand-orange focus:ring-brand-orange/20"
                    )}
                  />
                  {errors.address && (
                    <p id="error-address" className="flex items-center gap-1.5 text-red-400 text-xs mt-1.5" role="alert">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="field-notes" className="block text-white/70 text-sm font-oswald font-medium mb-2">
                    Special Instructions <span className="text-white/30 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="field-notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Allergies, sauce preferences, no onions… anything!"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 resize-none transition-colors"
                  />
                </div>

                {/* Cart warning if empty */}
                {items.length === 0 && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20" role="alert">
                    <AlertCircle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-yellow-300 text-sm">
                      Your cart is empty.{" "}
                      <a href="#menu" className="underline font-semibold hover:text-yellow-200 transition-colors">
                        Browse the menu
                      </a>{" "}
                      to add items before ordering.
                    </p>
                  </div>
                )}

                {/* Order summary mini preview above submit */}
                {items.length > 0 && (
                  <div
                    className="glass-orange rounded-xl p-4 flex items-center justify-between"
                    aria-label={`Ordering ${itemCount} items for $${total.toFixed(2)}`}
                  >
                    <div>
                      <p className="text-white/60 text-xs font-oswald uppercase tracking-wide">Order total</p>
                      <p className="font-bebas text-2xl gradient-text">${total.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-xs">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
                      <p className="text-green-400 text-xs font-oswald font-medium">Free delivery</p>
                    </div>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-brand-gradient text-white font-oswald font-semibold text-base tracking-wide btn-magnetic shadow-neon disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  aria-busy={submitting}
                  aria-label={
                    items.length === 0
                      ? "Add items to cart first"
                      : `Place order — ${itemCount} items, $${total.toFixed(2)}`
                  }
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                      Placing Your Order…
                    </>
                  ) : (
                    <>
                      <Flame className="w-5 h-5" aria-hidden="true" />
                      {items.length === 0 ? "Add Items to Order" : `Place Order — $${total.toFixed(2)}`}
                    </>
                  )}
                </button>

                <p className="text-center text-white/30 text-xs">
                  By ordering, you agree to our{" "}
                  <a href="#" className="text-brand-orange hover:underline">Terms of Service</a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
