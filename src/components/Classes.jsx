import React from "react";

const COURSES = [
  {
    level: "Beginner",
    title: "Basic Stitching Course",
    duration: "1 Month",
    price: "₹2,500",
    headerGrad: "from-violet-500 to-violet-700",
    border: "border-violet-200",
    popular: true,
    schedule: "Morning (9–11am) & Evening (5–7pm) batches",
    items: [
      "Machine & hand stitching basics",
      "Salwar, kameez & blouse cutting",
      "Taking accurate body measurements",
      "Pattern making fundamentals",
      "Alteration & repair techniques",
      "Course completion certificate",
    ],
  },
  {
    level: "Advanced",
    title: "Designer Stitching Course",
    duration: "2 Months",
    price: "₹4,000",
    headerGrad: "from-rose-500 to-fuchsia-600",
    border: "border-rose-200",
    popular: false,
    schedule: "Morning (9–11am) & Evening (5–7pm) batches",
    items: [
      "Designer suits, gowns & dresses",
      "Embroidery & embellishment work",
      "Bridal wear tailoring",
      "Boutique & business basics",
      "Advanced pattern drafting",
      "Advanced certificate + portfolio",
    ],
  },
];

const PERKS = [
  { icon: "👩‍🏫", title: "Expert Instructors", desc: "Learn from master tailors with 10+ years of experience." },
  { icon: "🏆", title: "Certificate Course", desc: "Get a recognized certificate to start your own boutique." },
  { icon: "🕐", title: "Flexible Timings", desc: "Morning & evening batches — fit classes around your schedule." },
  { icon: "🧵", title: "Hands-on Practice", desc: "Stitch real garments from day one, not just theory." },
];

export default function Classes({ onNav }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <span className="inline-block rounded-full text-xs font-semibold px-5 py-1.5 bg-violet-50 text-violet-600 border border-violet-100 mb-3">
          Learn to Stitch
        </span>
        <h2 className="font-display font-bold text-3xl mb-2">
          Stitching classes for everyone
        </h2>
        <p className="text-gray-400 text-base">
          From zero to designer — we teach it all, with personal attention & practical training.
        </p>
      </div>

      {/* Course cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {COURSES.map((c) => (
          <div
            key={c.title}
            className={`bg-white border-2 ${c.border} rounded-2xl overflow-hidden shadow-sm card-hover`}
          >
            {/* Header */}
            <div className={`bg-gradient-to-br ${c.headerGrad} px-6 py-6 text-white relative`}>
              {c.popular && (
                <span className="absolute top-4 right-4 bg-white/25 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                  ⭐ Most Popular
                </span>
              )}
              <div className="text-xs uppercase tracking-widest opacity-75 mb-1">{c.level}</div>
              <h3 className="font-display font-bold text-xl leading-tight mb-3">{c.title}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black">{c.price}</span>
                <span className="opacity-75 text-sm">/ {c.duration}</span>
              </div>
              <p className="text-xs text-white/70 mt-2">{c.schedule}</p>
            </div>

            {/* Features */}
            <div className="p-5">
              <ul className="space-y-2.5 mb-5">
                {c.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <span className="text-teal-500 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNav("Contact")}
                className="w-full btn-gradient text-white font-semibold py-3 rounded-full text-sm"
              >
                Enroll Now →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Perks */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {PERKS.map((p) => (
          <div key={p.title} className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm">
            <div className="text-3xl mb-2">{p.icon}</div>
            <div className="font-semibold text-sm text-gray-800 mb-1">{p.title}</div>
            <div className="text-xs text-gray-400 leading-relaxed">{p.desc}</div>
          </div>
        ))}
      </div>

      {/* Free demo banner */}
      <div className="bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-100 rounded-2xl p-6 text-center">
        <div className="text-4xl mb-3">🎓</div>
        <h3 className="font-display font-bold text-xl mb-2">
          Not sure which course? Get a free demo class!
        </h3>
        <p className="text-gray-500 text-sm mb-4 max-w-md mx-auto">
          Come in for a 1-hour demo session before you enroll. See our teaching style,
          meet the instructors — no payment needed.
        </p>
        <button
          onClick={() => onNav("Contact")}
          className="btn-gradient text-white font-semibold px-7 py-3 rounded-full text-sm shadow"
        >
          Book Free Demo →
        </button>
      </div>
    </div>
  );
}
