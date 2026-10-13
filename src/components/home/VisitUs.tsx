import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function VisitUs() {
  const waNumber = process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890";

  return (
    <section id="visit-us" className="py-20 md:py-28" style={{ background: "#1E3932" }}>
      <ScrollReveal className="section-container">
        <div className="text-center mb-14">
          <span className="text-xs font-700 uppercase tracking-widest text-[#D2A049] bg-white/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Find Our Sanctuary
          </span>
          <h2 className="text-3xl md:text-5xl font-800 text-white tracking-tight">
            Visit Our Flagship Roastery 📍
          </h2>
          <p className="mt-3 text-base text-white/70 max-w-md mx-auto">
            Experience freshly brewed aromas, a serene atmosphere, and our warm barista hospitality in Central Jakarta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{ height: "380px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.86469443574!2d106.8335!3d-6.1915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4370d0ef04f%3A0x6b3ffb9148d8bcf5!2sMenteng%2C%20Central%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(10%) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coffeehouse Lab Central Jakarta on Google Maps"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            {[
              {
                icon: <MapPin size={20} style={{ color: "#5CA61F" }} />,
                label: "Flagship Address",
                value: "Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat, DKI Jakarta 10330",
                href: "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat",
              },
              {
                icon: <Clock size={20} style={{ color: "#5CA61F" }} />,
                label: "Opening Hours",
                value: "Daily: 07:00 AM – 11:00 PM WIB",
              },
              {
                icon: <MessageCircle size={20} style={{ color: "#5CA61F" }} />,
                label: "WhatsApp Concierge",
                value: `+${waNumber}`,
                href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee & table reservations 😊")}`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-700 uppercase tracking-wider mb-1" style={{ color: "#D2A049" }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-500 hover:text-white transition-colors"
                      style={{ color: "rgba(255,255,255,0.85)" }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-500" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Coffeehouse Lab! I would like to inquire about coffee & table reservations 😊")}`}
              target="_blank"
              rel="noopener noreferrer"
              id="visit-us-whatsapp-btn"
              className="btn-pill-primary w-full justify-center text-sm uppercase tracking-wider py-4 mt-2"
            >
              <MessageCircle size={18} />
              Contact Concierge via WhatsApp
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
