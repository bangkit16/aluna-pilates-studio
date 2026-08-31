"use client";

import { motion } from "framer-motion";

const IMG =
  "https://images.unsplash.com/photo-1747240549807-fc3962949818?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwY2xhc3MlMjByZWZvcm1lcnxlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=1000&auto=format";

const chapters = [
  {
    no: "01",
    title: "Yang Pertama di Tulungagung",
    text: "Aluna adalah studio pilates pertama di Tulungagung. Kami menghadirkan latihan berkualitas dunia ke kota kecil yang kami cintai.",
  },
  {
    no: "02",
    title: "Gerak dengan Kesadaran",
    text: "Setiap gerakan dilakukan dengan napas dan kesadaran penuh. Bukan sekadar olahraga, melainkan cara merawat tubuh dan pikiran.",
  },
  {
    no: "03",
    title: "Ruang untuk Semua",
    text: "Staf dan coach kami dikenal ramah serta sabar membimbing. Pemula maupun berpengalaman, semua merasa seperti di rumah.",
  },
];

export default function Manifesto() {
  return (
    <section
      id="tentang"
      className="relative py-28 md:py-36"
      data-testid="manifesto-section"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
            data-testid="manifesto-eyebrow"
          >
            Tentang Aluna
          </p>
          <h2
            className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
            data-testid="manifesto-heading"
          >
            Tubuh yang kuat lahir dari <em className="text-terra-dark">gerak yang tenang.</em>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <div className="group overflow-hidden rounded-t-[999px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMG}
                alt="Latihan pilates di atas reformer"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                data-testid="manifesto-image"
              />
            </div>
          </motion.div>

          <div className="flex flex-col justify-center gap-14 md:col-span-6 md:col-start-7">
            {chapters.map((c, i) => (
              <motion.div
                key={c.no}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-[auto_1fr] gap-6 border-b border-ink/10 pb-12 last:border-b-0"
                data-testid={`manifesto-chapter-${c.no}`}
              >
                <span className="font-serif text-4xl italic text-sage/60 md:text-5xl">{c.no}</span>
                <div>
                  <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{c.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65 md:text-base">
                    {c.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}