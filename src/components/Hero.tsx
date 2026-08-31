"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MapPin, Clock, ArrowDown } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1717500252297-b09508db7ceb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwc3R1ZGlvJTIwaW50ZXJpb3IlMjBjYWxtfGVufDB8fHx8MTc4ODE0MjU4Mnww&ixlib=rb-4.1.0&q=85&w=1400&auto=format";

const reveal = {
  hidden: { y: "115%" },
  show: (i: number) => ({
    y: "0%",
    transition: { delay: 0.25 + i * 0.14, duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.8 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="beranda"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-16 flex"
      data-testid="hero-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full border border-terra/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-[-6%] h-[380px] w-[380px] rounded-full border border-sage/30"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-12 md:px-10 lg:pt-4">
        <div className="relative z-10 md:col-span-7">
          <div className="overflow-hidden">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={0}
              className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
              data-testid="hero-eyebrow"
            >
              Studio Pilates Pertama di Tulungagung
            </motion.p>
          </div>

          <h1 className="mt-6 font-serif leading-[0.9] tracking-tight" data-testid="hero-heading">
            <span className="block overflow-hidden">
              <motion.span variants={reveal} initial="hidden" animate="show" custom={1} className="block text-[22vw] md:text-[11rem]">
                Aluna
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={2}
                className="block font-sans text-sm font-bold uppercase tracking-[0.55em] text-terra-dark md:text-base"
              >
                Pilates Studio
              </motion.span>
            </span>
          </h1>

          <div className="overflow-hidden">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 max-w-md text-base leading-relaxed text-ink/70 md:text-lg"
              data-testid="hero-tagline"
            >
              Ruang untuk bernapas, bergerak, dan kembali pada diri sendiri.
              Setiap sesi dibimbing coach yang ramah dan berpengalaman.
            </motion.p>
          </div>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={0}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="https://wa.me/6281252244062"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-whatsapp"
              className="rounded-full bg-sage px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-sage-deep"
            >
              Reservasi via WhatsApp
            </a>
            <a
              href="#kelas"
              data-testid="hero-cta-classes"
              className="rounded-full border border-ink/20 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-sage hover:text-sage"
            >
              Lihat Kelas
            </a>
          </motion.div>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-ink/60"
            data-testid="hero-meta"
          >
            <span className="flex items-center gap-2" data-testid="hero-rating">
              <Star className="h-4 w-4 fill-terra text-terra" />
              <strong className="font-serif text-xl text-ink">5,0</strong> · 11 ulasan Google
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-sage" /> Buka · Tutup pukul 20.00
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sage" /> Beji, Tulungagung
            </span>
          </motion.div>
        </div>

        <div className="relative md:col-span-5" data-testid="hero-image-frame">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-[999px] md:max-w-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              src={HERO_IMG}
              alt="Suasana studio Aluna Pilates dengan reformer"
              style={{ y: imgY, scale: imgScale }}
              className="h-full w-full object-cover"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-sage-deep/15" aria-hidden="true" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-4 bottom-10 hidden rounded-2xl bg-cream/90 px-5 py-4 shadow-xl shadow-ink/5 backdrop-blur md:block"
            data-testid="hero-review-badge"
          >
            <p className="font-serif text-lg italic leading-snug">
              &ldquo;Best studio pilates,
              <br />
              best coach, best semuanya.&rdquo;
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
              Ulasan Pengunjung
            </p>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#tentang"
        aria-label="Gulir ke bawah"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        data-testid="hero-scroll-indicator"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown className="h-5 w-5 text-ink/40" />
        </motion.span>
      </motion.a>
    </section>
  );
}