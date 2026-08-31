"use client";

import { motion } from "framer-motion";
import { Clock, CalendarDays, MessageCircle } from "lucide-react";

const days = [
  { day: "Senin — Jumat", hours: "06.00 — 20.00" },
  { day: "Sabtu", hours: "06.00 — 20.00" },
  { day: "Minggu", hours: "06.00 — 20.00" },
];

export default function Schedule() {
  return (
    <section
      id="jadwal"
      className="bg-sage-deep py-28 text-cream md:py-36"
      data-testid="schedule-section"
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
            className="text-[11px] font-semibold uppercase tracking-[0.34em] text-terra"
            data-testid="schedule-eyebrow"
          >
            Jadwal & Jam Buka
          </p>
          <h2
            className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
            data-testid="schedule-heading"
          >
            Datang pagi, pulang <em className="text-terra">lebih ringan.</em>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70 md:text-base">
            Studio buka setiap hari hingga pukul 20.00. Kelas dibagi dalam sesi pagi, siang, dan
            sore — reservasi terlebih dahulu untuk memastikan tempatmu.
          </p>
          <a
            href="https://wa.me/6281252244062?text=Halo%20Aluna%2C%20saya%20ingin%20reservasi%20kelas%20pilates."
            target="_blank"
            rel="noopener noreferrer"
            data-testid="schedule-reserve-button"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-terra px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-cream"
          >
            <MessageCircle className="h-4 w-4" />
            Reservasi Kelas
          </a>
        </motion.div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="flex items-center gap-3 text-cream/60">
            <CalendarDays className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.24em]">
              Jam Operasional
            </span>
          </div>
          <div className="mt-6">
            {days.map((d, i) => (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-baseline justify-between border-b border-cream/15 py-6"
                data-testid={`schedule-row-${i + 1}`}
              >
                <span className="font-serif text-2xl tracking-tight md:text-3xl">{d.day}</span>
                <span className="text-sm font-semibold tracking-[0.12em] text-terra">
                  {d.hours}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 flex items-center gap-2 text-xs text-cream/50"
            data-testid="schedule-note"
          >
            <Clock className="h-3.5 w-3.5" />
            Sumber: Google Maps — Buka · Tutup pukul 20.00
          </motion.p>
        </div>
      </div>
    </section>
  );
}