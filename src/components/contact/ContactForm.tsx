"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Inquiries & Coffee Consultation",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message: `[Topic: ${form.subject}]\n\n${form.message}`,
        }),
      });
      if (res.ok) {
        toast.success("Message sent! Our Concierge team will respond shortly.");
        setForm({
          name: "",
          email: "",
          subject: "General Inquiries & Coffee Consultation",
          message: "",
        });
      } else {
        toast.error("Failed to send message. Please try again or reach out via WhatsApp.");
      }
    } catch {
      toast.error("Network issue. Please contact us via WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      <div>
        <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider mb-1 block" htmlFor="contact-name">
          Full Name <span className="text-[#007042]">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] bg-[#F7F7F7] focus:bg-white focus:outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] text-sm text-[#3D3935] transition-all"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider mb-1 block" htmlFor="contact-email">
          Email Address <span className="text-[#007042]">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          required
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] bg-[#F7F7F7] focus:bg-white focus:outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] text-sm text-[#3D3935] transition-all"
          placeholder="email@domain.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>

      <div>
        <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider mb-1 block" htmlFor="contact-subject">
          Inquiry Topic
        </label>
        <select
          id="contact-subject"
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] bg-[#F7F7F7] focus:bg-white focus:outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] text-sm text-[#3D3935] transition-all cursor-pointer"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        >
          <option value="General Inquiries & Coffee Consultation">General Inquiries & Coffee Consultation</option>
          <option value="Wholesale Coffee Beans & Roastery Supply">Wholesale Coffee Beans & Roastery Supply</option>
          <option value="Cupping Sessions & Barista Workshops">Cupping Sessions & Barista Workshops</option>
          <option value="Table & Community Space Reservations">Table & Community Space Reservations</option>
          <option value="Partnership, Events & Media">Partnership, Events & Media</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-bold text-[#1E3932] uppercase tracking-wider mb-1 block" htmlFor="contact-message">
          Your Message <span className="text-[#007042]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={3}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDEEEE] bg-[#F7F7F7] focus:bg-white focus:outline-none focus:border-[#007042] focus:ring-1 focus:ring-[#007042] text-sm text-[#3D3935] resize-none transition-all"
          placeholder="Tell us about your inquiry or requirements..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <button
        id="contact-submit-btn"
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-3 justify-center text-sm font-semibold rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 mt-1"
      >
        {loading ? (
          "Sending Message..."
        ) : (
          <>
            <Send size={15} /> Send to Concierge
          </>
        )}
      </button>
    </form>
  );
}
