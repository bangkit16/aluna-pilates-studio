"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const classes = [
  {
    no: "01",
    name: "Reformer Pilates",
    desc: "Latihan presisi di atas mesin reformer untuk kekuatan inti, postur, dan fleksibilitas.",
    img: "https://images.unsplash.com/photo-1747239069226-55382c570116?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRvaW5nJTIwcGlsYXRlc3xlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=900&auto=format",
  },
  {
    no: "02",
    name: "Mat Pilates",
    desc: "Aliran gerak di atas matras yang membangun kontrol, keseimbangan, dan napas.",
    img: "https://images.unsplash.com/photo-1747239685045-fcbcf98985db?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGRvaW5nJTIwcGlsYXRlc3xlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=900&auto=format",
  },
  {
    no: "03",
    name: "Private Session",
    desc: "Sesi personal satu lawan satu, dirancang khusus untuk tubuh dan tujuanmu.",
    img: "https://images.unsplash.com/photo-1747240549807-fc3962949818?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwY2xhc3MlMjByZWZvcm1lcnxlbnwwfHx8fDE3ODgxNDI1ODJ8MA&ixlib=rb-4.1.0&q=85&w=900&auto=format",
  },
  {
    no: "04",
    name: "Group Class",
    desc: "Energi bersama dalam kelompok kecil — tetap terpantau penuh oleh coach.",
    img: "https://images.unsplash.com/photo-1717500252297-b09508db7ceb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxwaWxhdGVzJTIwc3R1ZGlvJTIwaW50ZXJpb3IlMjBjYWxtfGVufDB8fHx8MTc4ODE0MjU4Mnww&ixlib=rb-4.1.0&q=85&w=900&auto=format",
  },
];

export default function Classes() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="kelas"
      className="bg-sand py-28 md:py-36"
      data-testid="classes-section"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.34em] text-sage"
              data-testid="classes-eyebrow"
            >
              Kelas & Layanan
            </p>
            <h2
              className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl"
              data-testid="classes-heading"
            >
              Pilih ritmemu.
            </h2>
          </div>
          <a
            href="https://wa.me/6281252244062?text=Halo%20Aluna%2C%20saya%20ingin%20bertanya%20tentang%20kelas%20pilates."
            target="_blank"
            rel="noopener noreferrer"
            data-testid="classes-ask-button"
            className="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sage transition-colors duration-300 hover:text-sage-deep"
          >
            Tanya ketersediaan
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {classes.map((c, i) => (
              <motion.div
                key={c.no}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActive(i)}
                className={`group cursor-default border-t border-ink/10 py-8 transition-colors duration-500 last:border-b ${
                  active === i ? "bg-transparent" : ""
                }`}
                data-testid={`class-item-${c.no}`}
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-lg italic text-terra-dark">{c.no}</span>
                  <div className="flex-1">
                    <h3
                      className={`font-serif text-3xl tracking-tight transition-colors duration-300 md:text-4xl ${
                        active === i ? "text-sage-deep" : "text-ink"
                      }`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-2 max-w-md text-sm leading-relaxed text-ink/60 transition-opacity duration-500 md:text-base ${
                        active === i ? "opacity-100" : "opacity-70"
                      }`}
                    >
                      {c.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div
            className="relative hidden lg:col-span-5 lg:block"
            data-testid="class-image-preview"
          >
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-2xl">
              <AnimatePresence mode="popLayout">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <motion.img
                  key={active}
                  src={classes[active].img}
                  alt={classes[active].name}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                  data-testid="class-preview-image"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/50 to-transparent p-6">
                <p className="font-serif text-xl italic text-cream">{classes[active].name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}