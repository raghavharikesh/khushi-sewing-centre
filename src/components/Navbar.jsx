import React, { useState } from "react";
import logo from "../assets/logo.png";

const NAV_ITEMS = ["Home", "Services", "Gallery", "Classes", "Contact"];

export default function Navbar({ active, onNav }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="thread-line" />
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-violet-500 flex items-center justify-center text-white text-xl shadow-md">
            <img
              src={logo}
              alt="Khushi Sewing Centre"
              className="w-25 h-14 rounded-full object-cover shadow-md"
            />
          </div>
          <div>
            <div className="font-display font-black text-base leading-tight gradient-text">
              Khushi Sewing Centre
            </div>
            <div className="text-xs text-gray-400">Boutique & Stitching Classes · UP</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-1">
          {NAV_ITEMS.map((n) => (
            <button
              key={n}
              onClick={() => onNav(n)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                active === n
                  ? "bg-gradient-to-r from-rose-500 to-violet-500 text-white shadow"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-500 hover:text-gray-800 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2 flex flex-col gap-1">
          {NAV_ITEMS.map((n) => (
            <button
              key={n}
              onClick={() => { onNav(n); setMenuOpen(false); }}
              className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active === n
                  ? "bg-gradient-to-r from-rose-500 to-violet-500 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
