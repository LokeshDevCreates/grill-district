import { Flame } from "lucide-react";

const announcements = [
  "🔥 FREE delivery on orders over $30",
  "⚡ Order before midnight for late-night deals",
  "🏆 Voted #1 Burger in Downtown NY",
  "🎉 New: District Special — Now Available!",
  "🛵 30 min delivery or your next order is free",
];

export default function AnnouncementBar() {
  const doubled = [...announcements, ...announcements];

  return (
    <div
      className="bg-brand-gradient py-2.5 overflow-hidden"
      role="complementary"
      aria-label="Announcements"
    >
      <div
        className="marquee-track"
        aria-live="off"
      >
        {doubled.map((text, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-6 whitespace-nowrap"
            aria-hidden={i >= announcements.length}
          >
            <span className="text-white text-xs sm:text-sm font-oswald font-medium tracking-wide">
              {text}
            </span>
            <Flame className="w-3 h-3 text-white/50" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
