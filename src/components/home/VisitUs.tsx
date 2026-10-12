import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function VisitUs() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888";

  return (
    <section id="visit-us" className="py-12 md:py-16" style={{ background: "#362321" }}>
      <ScrollReveal className="section-container">
        <div className="text-center mb-12">
          <span className="text-sm font-600 uppercase tracking-widest" style={{ color: "#C8A36E" }}>
            Temukan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-700 mt-3" style={{ color: "white" }}>
            Kunjungi Toko Kami 📍
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden" style={{ height: "360px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.356!2d119.4265403!3d-5.126273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbefd0000bd8501%3A0xb3d219cdb807ac1e!2sFreeNow%20Bakery!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(20%) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="FreeNow Location on Google Maps"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            {[
              {
                icon: <MapPin size={20} style={{ color: "#C8A36E" }} />,
                label: "Alamat",
                value: "Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia",
              },
              {
                icon: <Clock size={20} style={{ color: "#C8A36E" }} />,
                label: "Jam Buka",
                value: "Setiap hari: 07.00 sampai 23.00 WITA",
              },
              {
                icon: <MessageCircle size={20} style={{ color: "#C8A36E" }} />,
                label: "WhatsApp",
                value: `+${waNumber}`,
                href: `https://wa.me/${waNumber}`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(200,163,110,0.15)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(200,163,110,0.15)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-600 uppercase tracking-wider mb-1" style={{ color: "#C8A36E" }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-500 hover:text-white transition-colors"
                      style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-500" style={{ color: "rgba(255,255,255,0.8)" }}>
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo FreeNow! Saya ingin memesan 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              id="visit-us-whatsapp-btn"
              className="btn-primary w-full justify-center text-base py-4"
            >
              <MessageCircle size={18} />
              Chat via WhatsApp
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
