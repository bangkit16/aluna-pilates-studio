"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="kontak"
      className="bg-sand py-28 md:py-36"
      data-testid="contact-section"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:grid-cols-12 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5"
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
            data-testid="contact-eyebrow"
          >
            Kunjungi Kami
          </p>
          <h2
            className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
            data-testid="contact-heading"
          >
            Mulai perjalananmu <em className="text-terra-dark">hari ini.</em>
          </h2>

          <div className="mt-10 space-y-7">
            <div className="flex gap-4" data-testid="contact-address">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" />
              <p className="max-w-sm text-sm leading-relaxed text-ink/70 md:text-base">
                Jl. Ki Mangun Sarkoro, Dusun Krajan, Beji, Kec. Tulungagung, Kabupaten Tulungagung,
                Jawa Timur 66233
                <span className="mt-1 block text-xs text-ink/40">Plus code: WW52+M3 Beji</span>
              </p>
            </div>
            <div className="flex gap-4" data-testid="contact-phone">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-sage" />
              <a
                href="tel:+6281252244062"
                className="text-sm text-ink/70 transition-colors duration-300 hover:text-sage md:text-base"
                data-testid="contact-phone-link"
              >
                0812-5224-4062
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://wa.me/6281252244062?text=Halo%20Aluna%2C%20saya%20ingin%20reservasi%20kelas%20pilates."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-button"
              className="inline-flex items-center gap-3 rounded-full bg-sage px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-sage-deep"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Aluna+Pilates+Studio+Tulungagung"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-directions-button"
              className="inline-flex items-center gap-3 rounded-full border border-ink/20 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-sage hover:text-sage"
            >
              <Navigation className="h-4 w-4" />
              Petunjuk Arah
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <div
            className="h-full min-h-[380px] overflow-hidden rounded-2xl border border-ink/10"
            data-testid="contact-map"
          >
            <iframe
              title="Peta lokasi Aluna Pilates Studio"
              src="https://maps.google.com/maps?q=Aluna%20Pilates%20Studio%20Tulungagung&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-[380px] w-full grayscale-[35%]"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}