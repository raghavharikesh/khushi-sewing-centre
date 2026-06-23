import React, { useState } from "react";

const INFO = [
  {
    icon: "📍",
    title: "Visit Us",
    value: "Jarara, khurja, Bulandshahr  – 203131",
    sub: "Near Raghav farm house",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: "🕐",
    title: "Working Hours",
    value: "Mon – Sat: 10am – 7pm",
    sub: "Sunday: By appointment only",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    value: "+91 6369XXXXXX",
    sub: "Quick replies within 1 hour",
    bg: "bg-teal-50",
    border: "border-teal-100",
  },
  {
    icon: "📸",
    title: "Instagram",
    value: "@khushisewingcentre",
    sub: "See our latest work",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "Order a garment",
    msg: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please fill in your name and phone number.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <span className="inline-block rounded-full text-xs font-semibold px-5 py-1.5 bg-rose-50 text-rose-600 border border-rose-100 mb-3">
          Get in Touch
        </span>
        <h2 className="font-display font-bold text-3xl mb-2">
          We'd love to hear from you
        </h2>
        <p className="text-gray-400 text-base">
          Order a garment, book a class, or just say hello. We respond fast!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
              <div className="text-6xl">🎉</div>
              <div className="font-display font-bold text-2xl text-gray-800">
                Message sent!
              </div>
              <p className="text-gray-400 text-sm max-w-xs">
                Thank you, <strong>{form.name}</strong>! We'll call you back at{" "}
                <strong>{form.phone}</strong> within 24 hours.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: "", phone: "", type: "Order a garment", msg: "" }); }}
                className="mt-2 btn-gradient text-white text-sm font-semibold px-6 py-2.5 rounded-full"
              >
                Send another message
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-800 mb-2">Send us a message</h3>

              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm px-4 py-2.5 rounded-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  I want to
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition bg-white"
                >
                  <option>Order a garment</option>
                  <option>Join stitching classes</option>
                  <option>Book a free demo class</option>
                  <option>Get a price quote</option>
                  <option>Ask something else</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Message (optional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us more about what you need..."
                  value={form.msg}
                  onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full btn-gradient text-white font-semibold py-3 rounded-full text-sm shadow"
              >
                Send Message ✉️
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-4">
          {INFO.map((c) => (
            <div
              key={c.title}
              className={`${c.bg} ${c.border} border rounded-2xl p-4 flex items-start gap-4`}
            >
              <div className="text-3xl">{c.icon}</div>
              <div>
                <div className="font-semibold text-sm text-gray-700">{c.title}</div>
                <div className="text-sm text-gray-800 font-medium mt-0.5">{c.value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{c.sub}</div>
              </div>
            </div>
          ))}

          {/* WhatsApp quick button */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 transition text-white font-semibold py-3 rounded-2xl text-sm shadow"
          >
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
