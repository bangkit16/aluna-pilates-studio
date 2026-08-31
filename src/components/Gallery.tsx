"use client";

import { motion } from "framer-motion";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1717500252297-b09508db7ceb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwc3R1ZGlvJTIwaW50ZXJpb3IlMjBjYWxtfGVufDB8fHx8MTc4ODE0MjU4Mnww&ixlib=rb-4.1.0&q=85&w=1200&auto=format",
    alt: "Ruang studio dengan jajaran reformer",
    caption: "Ruang Studio",
    span: "md:col-span-7",
    ratio: "aspect-[16/10]",
  },
  {
    src: "https://images.unsplash.com/photo-1747239069226-55382c570116?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRvaW5nJTIwcGlsYXRlc3xlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=800&auto=format",
    alt: "Latihan kaki dengan strap di reformer",
    caption: "Sesi Reformer",
    span: "md:col-span-5",
    ratio: "aspect-[4/5] md:aspect-auto md:h-full",
  },
  {
    src: "https://images.unsplash.com/photo-1747240549807-fc3962949818?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwY2xhc3MlMjByZWZvcm1lcnxlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=800&auto=format",
    alt: "Gerakan plank di atas reformer",
    caption: "Kekuatan Inti",
    span: "md:col-span-5",
    ratio: "aspect-[4/5] md:aspect-auto md:h-full",
  },
  {
    src: "https://images.unsplash.com/photo-1747239685045-fcbcf98985db?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGRvaW5nJTIwcGlsYXRlc3xlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=1200&auto=format",
    alt: "Latihan pilates di studio",
    caption: "Gerak & Napas",
    span: "md:col-span-7",
    ratio: "aspect-[16/10]",
  },
];

export default function Gallery() {
  return (
    <section id="galeri" className="py-28 md:py-36" data-testid="gallery-section">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
            data-testid="gallery-eyebrow"
          >
            Galeri
          </p>
          <h2
            className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl"
            data-testid="gallery-heading"
          >
            Suasana di dalam <em className="text-terra-dark">Aluna.</em>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {photos.map((p, i) => (
            <motion.figure
              key={p.caption}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: (i % 2) * 0.12,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl ${p.span} ${p.ratio}`}
              data-testid={`gallery-item-${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/60 to-transparent p-6 opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream">
                  {p.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}