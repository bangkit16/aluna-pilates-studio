"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "dewi candra",
    time: "2 bulan lalu",
    text: "Salah satu tempat olahraga favoritku. Semua staf dan coach-nya the best, ramahnya dan ngajarinya. Semoga semakin berkembang usahanya dan semakin lengkap fasilitasnya.",
  },
  {
    name: "Bambang Wibisono",
    time: "10 bulan lalu",
    text: "Tempat kebugaran yang sangat nyaman.",
  },
  {
    name: "Aluna Trenggalek",
    time: "2 bulan lalu",
    text: "Tempat sangat nyaman.",
  },
];

function Stars() {
  return (
    <span className="flex gap-1" aria-label="5 dari 5 bintang">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-terra text-terra" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="py-28 md:py-36"
      data-testid="testimonials-section"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
              data-testid="testimonials-eyebrow"
            >
              Kata Mereka
            </p>
            <div className="mt-6 flex items-end gap-4">
              <span
                className="font-serif text-8xl leading-none tracking-tight md:text-9xl"
                data-testid="rating-score"
              >
                5,0
              </span>
            </div>
            <div className="mt-4" data-testid="rating-stars">
              <Stars />
            </div>
            <p className="mt-4 text-sm text-ink/60">
              Berdasarkan <strong className="text-ink">11 ulasan</strong> di Google Maps
            </p>
            <a
              href="https://www.google.com/maps/search/Aluna+Pilates+Studio+Tulungagung"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="testimonials-google-link"
              className="mt-6 inline-block border-b border-sage pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sage transition-colors duration-300 hover:text-sage-deep"
            >
              Lihat semua ulasan
            </a>
          </motion.div>

          <div className="flex flex-col gap-6 md:col-span-7 md:col-start-6">
            {reviews.map((r, i) => (
              <motion.blockquote
                key={r.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-ink/10 bg-cream p-8 transition-colors duration-500 hover:border-sage/40"
                data-testid={`review-card-${i + 1}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <Stars />
                  <Quote className="h-5 w-5 text-sage/40" aria-hidden="true" />
                </div>
                <p className="mt-5 font-serif text-xl italic leading-relaxed text-ink/85 md:text-2xl">
                  &ldquo;{r.text}&rdquo;
                </p>
                <footer className="mt-6 text-xs text-ink/50">
                  <strong className="font-sans font-bold uppercase tracking-[0.14em] text-ink">
                    {r.name}
                  </strong>
                  <span className="ml-3">
                    {r.time} · Google Maps
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}