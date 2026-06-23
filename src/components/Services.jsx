import React from "react";

const SERVICES = [
  {
    icon: "✂️",
    title: "Salwar Suits",
    desc: "Punjabi, Anarkali, Straight cut & more — stitched to your exact measurements with premium finishing.",
    price: "From ₹800",
    gradient: "from-rose-400 to-fuchsia-500",
    badge: "Most Popular",
    badgeColor: "bg-rose-100 text-rose-700",
    features: ["Custom measurements", "All fabric types", "Lining available", "Ready in 7–10 days"],
  },
  {
    icon: "🪡",
    title: "Blouses",
    desc: "Saree blouses with designer backs, embroidery, mirror work & custom cuts for every occasion.",
    price: "From ₹500",
    gradient: "from-violet-400 to-violet-600",
    badge: null,
    features: ["Back neck designs", "Sleeve variations", "Embroidery work", "Padded options"],
  },
  {
    icon: "👗",
    title: "Dresses & Gowns",
    desc: "Western dresses, maxi gowns, and indo-western fusion for parties, casual wear & special events.",
    price: "From ₹1,200",
    gradient: "from-teal-400 to-teal-600",
    badge: null,
    features: ["Western & fusion styles", "Party & casual wear", "Lining & zip work", "Designer detailing"],
  },
  {
    icon: "💍",
    title: "Bridal Wear",
    desc: "Lehengas, bridal suits & reception gowns — crafted for your biggest day with meticulous attention.",
    price: "From ₹3,000",
    gradient: "from-amber-400 to-rose-500",
    badge: "Premium",
    badgeColor: "bg-amber-100 text-amber-700",
    features: ["Bridal consultation", "Heavy embroidery", "Multiple fittings", "Rush orders available"],
  },
];

export default function Services({ onNav }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <span className="inline-block rounded-full text-xs font-semibold px-5 py-1.5 bg-rose-50 text-rose-600 border border-rose-100 mb-3">
          Our Specialities
        </span>
        <h2 className="font-display font-bold text-3xl mb-2">Everything we stitch</h2>
        <p className="text-gray-400 text-base">
          Bring your fabric — or choose from ours. We handle the rest.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((s) => (
          <div
            key={s.title}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm card-hover"
          >
            {/* Color header */}
            <div className={`bg-gradient-to-r ${s.gradient} p-6 relative`}>
              <div className="text-5xl">{s.icon}</div>
              {s.badge && (
                <span className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${s.badgeColor}`}>
                  {s.badge}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-bold text-lg mb-1">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>

              {/* Features */}
              <ul className="grid grid-cols-2 gap-1 mb-4">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="text-teal-500 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="font-bold text-base gradient-text">{s.price}</span>
                <button
                  onClick={() => onNav("Contact")}
                  className="btn-gradient text-white text-xs font-semibold px-4 py-2 rounded-full"
                >
                  Book now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Process strip */}
      <div className="mt-12 bg-gradient-to-r from-violet-50 to-rose-50 border border-violet-100 rounded-2xl p-6">
        <h3 className="font-display font-bold text-xl text-center mb-6">How it works</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { step: "1", label: "Book Appointment", icon: "📅" },
            { step: "2", label: "Share Your Design", icon: "🎨" },
            { step: "3", label: "We Stitch It", icon: "🧵" },
            { step: "4", label: "Pick Up & Shine", icon: "✨" },
          ].map((p) => (
            <div key={p.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-white border border-violet-200 flex items-center justify-center text-2xl mx-auto mb-2 shadow-sm">
                {p.icon}
              </div>
              <div className="text-xs font-semibold text-violet-600 mb-0.5">Step {p.step}</div>
              <div className="text-sm text-gray-600 font-medium">{p.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
