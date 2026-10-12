"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success("Pesan berhasil dikirim! Kami akan segera merespons. 😊");
        setForm({ name: "", email: "", message: "" });
      } else {
        toast.error("Gagal mengirim pesan. Coba lagi.");
      }
    } catch {
      toast.error("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="form-label" htmlFor="contact-name">Nama</label>
        <input
          id="contact-name"
          type="text"
          required
          className="form-input"
          placeholder="Nama lengkap kamu"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          required
          className="form-input"
          placeholder="email@kamu.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-message">Pesan</label>
        <textarea
          id="contact-message"
          required
          rows={4}
          className="form-input resize-none"
          placeholder="Tulis pesanmu di sini..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <button
        id="contact-submit-btn"
        type="submit"
        disabled={loading}
        className="btn-primary py-3 justify-center"
      >
        {loading ? "Mengirim..." : <><Send size={16} /> Kirim Pesan</>}
      </button>
    </form>
  );
}
