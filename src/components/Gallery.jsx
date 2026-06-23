import React, { useState } from "react";

const ITEMS = [
  { icon: "👘", label: "Anarkali Suit", tag: "Suits", color: "from-rose-100 to-rose-200", text: "text-rose-700", desc: "Floor-length Anarkali with heavy embroidery" },
  { icon: "🪡", label: "Embroidered Blouse", tag: "Blouses", color: "from-violet-100 to-violet-200", text: "text-violet-700", desc: "Backless design with mirror work" },
  { icon: "👗", label: "Maxi Dress", tag: "Dresses", color: "from-teal-100 to-teal-200", text: "text-teal-700", desc: "Flowy western maxi with side slit" },
  { icon: "💎", label: "Bridal Lehenga", tag: "Bridal", color: "from-amber-100 to-amber-200", text: "text-amber-700", desc: "Custom 3-piece bridal lehenga set" },
  { icon: "🧵", label: "Palazzo Suit", tag: "Suits", color: "from-fuchsia-100 to-fuchsia-200", text: "text-fuchsia-700", desc: "Printed palazzo with matching dupatta" },
  { icon: "✨", label: "Indo-Western", tag: "Dresses", color: "from-teal-100 to-violet-200", text: "text-violet-700", desc: "Fusion jacket-style kurta dress" },
  { icon: "🌸", label: "Straight Cut Suit", tag: "Suits", color: "from-pink-100 to-rose-200", text: "text-rose-700", desc: "Classic straight cut with kashmiri work" },
  { icon: "👑", label: "Reception Gown", tag: "Bridal", color: "from-amber-100 to-rose-200", text: "text-rose-700", desc: "Off-shoulder ball gown with train" },
  { icon: "🎀", label: "Designer Blouse", tag: "Blouses", color: "from-violet-100 to-pink-200", text: "text-violet-700", desc: "Cold shoulder with bow-back design" },
];

const TAGS = ["All", "Suits", "Blouses", "Dresses", "Bridal"];

export default function Gallery() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All" ? ITEMS : ITEMS.filter((i) => i.tag === activeTag);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <span className="inline-block rounded-full text-xs font-semibold px-5 py-1.5 bg-teal-50 text-teal-600 border border-teal-100 mb-3">
          Our Work
        </span>
        <h2 className="font-display font-bold text-3xl mb-2">Stitch by stitch</h2>
        <p className="text-gray-400 text-base">
          A glimpse of creations from Khushi Sewing Centre.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 justify-center mb-8 flex-wrap">
        {TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTag(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTag === t
                ? "bg-gradient-to-r from-rose-500 to-violet-500 text-white shadow"
                : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((g) => (
          <div
            key={g.label}
            className={`bg-gradient-to-b ${g.color} rounded-2xl p-6 flex flex-col items-center justify-center gap-3 card-hover border border-white shadow-sm cursor-pointer group`}
            style={{ aspectRatio: "3/4" }}
          >
            <div className="text-6xl group-hover:scale-110 transition-transform duration-200">
              {g.icon}
            </div>
            <div className={`text-sm font-bold ${g.text}`}>{g.label}</div>
            <div className="text-xs text-gray-500 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {g.desc}
            </div>
            <span className="text-xs bg-white/70 rounded-full px-3 py-0.5 text-gray-500 font-medium">
              {g.tag}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center bg-violet-50 border border-violet-100 rounded-2xl p-5">
        <div className="text-2xl mb-2">📸</div>
        <p className="text-sm text-gray-500">
          These are placeholder icons. Replace them with your real photos by adding images to the <code className="bg-white px-1.5 py-0.5 rounded text-rose-600 text-xs">public/gallery/</code> folder.
        </p>
      </div>
    </div>
  );
}
