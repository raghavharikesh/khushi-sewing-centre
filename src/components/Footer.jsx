import React from "react";

export default function Footer({ onNav }) {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-0">
      <div className="thread-line" />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-violet-500 flex items-center justify-center text-white text-sm">
                🧵
              </div>
              <span className="font-display font-bold text-white text-base">
                Khushi Sewing Centre
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Delhi's trusted boutique & stitching school since 2014. Custom
              garments crafted with love.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-white font-semibold text-sm mb-3">Quick Links</div>
            <div className="space-y-2">
              {["Home", "Services", "Gallery", "Classes", "Contact"].map((n) => (
                <button
                  key={n}
                  onClick={() => onNav(n)}
                  className="block text-sm text-gray-400 hover:text-white transition text-left"
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white font-semibold text-sm mb-3">Contact</div>
            <div className="space-y-2 text-sm">
              <p>📍 Jarara, Khurja, Bulandshahar, UP–203131</p>
              <p>💬 +91 6369XXXXXX</p>
              <p>📸 @khushisewingcentre</p>
              <p>🕐 Mon–Sat: 10am – 7pm</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-5 text-center text-xs text-gray-500">
          © 2025 Khushi Sewing Centre · All rights reserved · Made with 🧵 & ❤️ in Delhi
        </div>
      </div>
    </footer>
  );
}
