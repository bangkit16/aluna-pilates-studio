import { MessageCircle, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink py-16 text-cream" data-testid="main-footer">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage ring-2 ring-terra">
              <span className="font-serif text-2xl leading-none text-cream">A</span>
            </span>
            <div>
              <p className="font-serif text-3xl tracking-tight">Aluna</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-terra">
                Pilates Studio
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs text-cream/60">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-terra" /> Beji, Tulungagung, Jawa Timur
            </span>
            <a
              href="tel:+6281252244062"
              className="flex items-center gap-2 transition-colors duration-300 hover:text-cream"
              data-testid="footer-phone-link"
            >
              <Phone className="h-3.5 w-3.5 text-terra" /> 0812-5224-4062
            </a>
            <a
              href="https://wa.me/6281252244062"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors duration-300 hover:text-cream"
              data-testid="footer-whatsapp-link"
            >
              <MessageCircle className="h-3.5 w-3.5 text-terra" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-8 text-[11px] text-cream/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Aluna Pilates Studio — Studio Pilates Pertama di Tulungagung.</p>
          <p>Rating 5,0 dari 11 ulasan di Google Maps.</p>
        </div>
      </div>
    </footer>
  );
}