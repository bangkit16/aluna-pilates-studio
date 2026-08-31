"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const links = [
  { label: "Tentang", href: "#tentang" },
  { label: "Kelas", href: "#kelas" },
  { label: "Galeri", href: "#galeri" },
  { label: "Jadwal", href: "#jadwal" },
  { label: "Testimoni", href: "#testimoni" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "bg-cream/85 backdrop-blur-md border-b border-ink/10" : "bg-transparent border-b border-transparent"
      }`}
      data-testid="main-navbar"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10 h-16">
        <a href="#beranda" className="flex items-center gap-3" data-testid="nav-logo-link">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage ring-2 ring-terra">
            <span className="font-serif text-lg leading-none text-cream">A</span>
          </span>
          <span className="font-serif text-2xl tracking-tight">Aluna</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" data-testid="nav-links">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70 transition-colors duration-300 hover:text-sage"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="https://wa.me/6281252244062"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="nav-whatsapp-button"
          className="group flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-sage"
        >
          <MessageCircle className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
          <span className="hidden sm:inline">Reservasi</span>
        </a>
      </div>
    </motion.header>
  );
}