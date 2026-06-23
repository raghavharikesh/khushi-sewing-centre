import React from "react";
import logo from "../assets/logo.png";

const STATS = [
  { num: "10+", label: "Years of Experience" },
  { num: "500+", label: "Happy Customers" },
  { num: "200+", label: "Students Trained" },
  { num: "50+", label: "Designs Per Month" },
];

const WHY = [
  {
    icon: "📐",
    title: "Perfect Fit, Every Time",
    desc: "Custom measurements for every garment — no ill-fitting clothes, ever.",
    bg: "bg-rose-50",
    border: "border-rose-100",
    accent: "text-rose-600",
  },
  {
    icon: "⚡",
    title: "On-Time Delivery",
    desc: "We respect your time. Orders are ready as promised, always.",
    bg: "bg-violet-50",
    border: "border-violet-100",
    accent: "text-violet-600",
  },
  {
    icon: "💖",
    title: "Love in Every Stitch",
    desc: "10+ years of passion poured into every piece we create.",
    bg: "bg-teal-50",
    border: "border-teal-100",
    accent: "text-teal-600",
  },
];

export default function Home({ onNav }) {
  return (
    <div className="animate-fade-in">

      {/* HERO */}
      <section className="hero-bg py-20 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side - Logo */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-300 to-violet-300 blur-3xl opacity-30 rounded-full"></div>

              <img
                src={logo}
                alt="Khushi Sewing Centre"
                className="relative w-72 md:w-96 rounded-full shadow-2xl border-8 border-white bg-white p-2"
              />
            </div>
          </div>

          {/* Right Side */}
          <div>
            <span className="inline-block rounded-full px-5 py-2 mb-6 bg-white shadow text-rose-600 border border-rose-100 text-sm font-semibold">
              ✨ Delhi's Trusted Boutique Since 2014
            </span>

            <h1 className="font-display font-black text-5xl md:text-6xl leading-tight mb-6">
              <span className="gradient-text">
                Stitched with love,
              </span>
              <br />
              <span className="text-gray-800">
                worn with pride.
              </span>
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Custom suits, blouses, lehengas and dresses stitched to perfection.
              Learn stitching with our beginner and advanced classes and create
              beautiful designs with confidence.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNav("Contact")}
                className="bg-gradient-to-r from-rose-500 to-violet-500 text-white px-7 py-3 rounded-full shadow-lg font-semibold hover:scale-105 transition"
              >
                ✂️ Place an Order
              </button>

              <button
                onClick={() => onNav("Classes")}
                className="border border-gray-200 bg-white px-7 py-3 rounded-full shadow font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                🧵 Join Classes
              </button>

              <button
                onClick={() => onNav("Gallery")}
                className="border border-gray-200 bg-white px-7 py-3 rounded-full shadow font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                🖼️ View Gallery
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.num} className="text-center">
              <div className="text-4xl font-black gradient-text">
                {s.num}
              </div>
              <div className="text-gray-400 mt-2 text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-3">
            Why choose Khushi?
          </h2>

          <p className="text-center text-gray-400 mb-12">
            Every stitch tells a story of care and craftsmanship.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {WHY.map((w) => (
              <div
                key={w.title}
                className={`${w.bg} ${w.border} border rounded-3xl p-8 hover:-translate-y-2 transition shadow-sm`}
              >
                <div className="text-5xl mb-5">
                  {w.icon}
                </div>

                <h3 className={`font-bold text-lg mb-3 ${w.accent}`}>
                  {w.title}
                </h3>

                <p className="text-gray-500 leading-relaxed">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-rose-500 via-violet-500 to-purple-600 py-16 px-4 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          Ready to look your best?
        </h2>

        <p className="text-white/80 mb-8">
          Book a measurement appointment or contact us on WhatsApp today.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onNav("Contact")}
            className="bg-white text-rose-600 px-7 py-3 rounded-full font-bold shadow"
          >
            Contact us now
          </button>

          <button
            onClick={() => onNav("Services")}
            className="border border-white/40 px-7 py-3 rounded-full font-semibold hover:bg-white/20 transition"
          >
            See all services
          </button>
        </div>
      </section>

    </div>
  );
}