import { Clock, MapPin, Package, Smartphone } from "lucide-react";

const deliveryFeatures = [
  {
    icon: Clock,
    title: "30 Min or Less",
    description: "We track every order in real-time. Late? It's on us.",
    stat: "< 30 min",
    color: "text-brand-orange",
  },
  {
    icon: Smartphone,
    title: "App Ordering",
    description: "Order from the app or web. Quick reorder your favorites.",
    stat: "iOS & Android",
    color: "text-blue-400",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Watch your rider on the map in real-time. No more guessing.",
    stat: "Real-Time GPS",
    color: "text-green-400",
  },
  {
    icon: Package,
    title: "Premium Packaging",
    description: "Insulated packaging keeps every order hot and fresh on arrival.",
    stat: "Eco-Friendly",
    color: "text-purple-400",
  },
];

export default function DeliverySection() {
  return (
    <section
      id="delivery"
      className="py-24 bg-brand-black relative overflow-hidden"
      aria-labelledby="delivery-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-orange/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-red/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
              Delivery Experience
            </p>
            <h2
              id="delivery-heading"
              className="font-bebas text-[clamp(3rem,6vw,5rem)] leading-none text-brand-white mb-6"
            >
              From Our Grill <br />
              <span className="gradient-text">To Your Door</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10">
              We obsess over every step of the delivery process so your burger arrives exactly as it left our kitchen — hot, juicy, and ready to devour.
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" role="list" aria-label="Delivery features">
              {deliveryFeatures.map((feature) => (
                <div
                  key={feature.title}
                  role="listitem"
                  className="glass rounded-2xl p-5 group hover:border-brand-orange/20 transition-all duration-300"
                >
                  <div className={`mb-3 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="font-oswald font-semibold text-white text-base mb-1">{feature.title}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
                  <p className={`text-xs font-oswald font-semibold mt-2 ${feature.color}`}>
                    {feature.stat}
                  </p>
                </div>
              ))}
            </div>

            {/* App CTAs */}
            <div className="flex flex-wrap gap-4 mt-8" role="group" aria-label="Download app">
              <a
                href="#"
                className="flex items-center gap-3 glass px-5 py-3 rounded-xl hover:border-brand-orange/30 transition-all btn-magnetic"
                aria-label="Download on the App Store"
              >
                <span className="text-2xl" aria-hidden="true">🍎</span>
                <div>
                  <p className="text-white/40 text-xs">Download on the</p>
                  <p className="text-white font-oswald font-semibold text-sm">App Store</p>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 glass px-5 py-3 rounded-xl hover:border-brand-orange/30 transition-all btn-magnetic"
                aria-label="Get it on Google Play"
              >
                <span className="text-2xl" aria-hidden="true">🤖</span>
                <div>
                  <p className="text-white/40 text-xs">Get it on</p>
                  <p className="text-white font-oswald font-semibold text-sm">Google Play</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right — App mockup visual */}
          <div className="relative flex justify-center">
            <div
              className="absolute w-80 h-80 rounded-full bg-brand-orange/10 blur-3xl"
              aria-hidden="true"
            />
            {/* Phone mockup */}
            <div
              className="relative z-10 glass rounded-[40px] w-64 h-[500px] p-4 shadow-glass border border-white/10"
              role="img"
              aria-label="Grill District mobile app mockup showing live order tracking"
            >
              {/* Screen content */}
              <div className="bg-brand-gray rounded-[30px] h-full p-4 flex flex-col gap-4 overflow-hidden">
                {/* Status bar */}
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs">9:41</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-1.5 rounded-full bg-white/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>
                </div>

                {/* Header */}
                <div>
                  <p className="text-white/50 text-xs">Order Status</p>
                  <p className="text-white font-oswald font-semibold text-base">On the way! 🚀</p>
                </div>

                {/* Map placeholder */}
                <div className="flex-1 rounded-2xl bg-brand-black/50 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-brand-orange/20 flex items-center justify-center animate-pulse">
                      <MapPin className="w-8 h-8 text-brand-orange" aria-hidden="true" />
                    </div>
                  </div>
                  {/* Grid lines */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: "linear-gradient(rgba(255,107,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.5) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Order detail */}
                <div className="glass-orange rounded-2xl p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white text-xs font-semibold">Double Smash Burger</p>
                      <p className="text-white/50 text-xs">Est. arrival: 8 min</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-brand-gradient flex items-center justify-center">
                      <Clock className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full w-3/4 rounded-full bg-brand-gradient"
                      role="progressbar"
                      aria-valuenow={75}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Order delivery progress: 75%"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <div
              className="absolute top-8 right-0 glass px-4 py-3 rounded-2xl max-w-[180px] shadow-glass"
              aria-live="polite"
              aria-label="Order notification"
            >
              <p className="text-white text-xs font-semibold">🎉 Order Confirmed!</p>
              <p className="text-white/40 text-xs mt-0.5">Double Smash + Fries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
