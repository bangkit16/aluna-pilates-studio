# PRD — Aluna Pilates Studio (Company Profile)

## Problem Statement (asli)

Buatkan company profile studio pilates berdasarkan data Google Maps: Aluna Pilates Studio, rating 5,0 (11 ulasan), Jl. Ki Mangun Sarkoro, Dusun Krajan, Beji, Kec. Tulungagung, Kabupaten Tulungagung, Jawa Timur 66233, buka · tutup pukul 20.00, telp 0812-5224-4062, plus code WW52+M3 Beji. Brand identity dari logo: hijau sage, ring terracotta, serif elegan.

## User Personas

- Calon member di Tulungagung yang mencari studio pilates pertama di kota
- Member aktif yang ingin melihat jadwal & reservasi cepat via WhatsApp

## Core Requirements (static)

- Bahasa Indonesia, single-page marketing site
- Hero, Tentang, Kelas, Galeri, Jadwal & Jam Buka, Testimoni, Kontak + Peta
- Kontak langsung via WhatsApp (wa.me/6281252244062) & telepon — tanpa backend/form
- Foto stok pilates berkualitas (Unsplash)
- Awwwards-level: kinetic hero masked reveal, marquee editorial, manifesto bernomor, framer-motion, lenis smooth scroll, parallax hero

## Arsitektur

- Frontend-only React (CRA + craco), Tailwind, framer-motion, lenis, react-fast-marquee
- Font: Cormorant Garamond (serif) + Manrope (sans) via @fontsource
- Palet: cream #F7F5F0, sage #6B7F5E, terracotta #C4A08F, ink #1A1B1A
- Komponen: Navbar, Hero (parallax + masked reveal), Marquee, Manifesto (01–03), Classes (hover image preview), Gallery (bento), Schedule (sage-deep), Testimonials (5,0 / 11 ulasan), Contact (Maps embed), Footer

## Implemented

- 2026-08-31: Seluruh halaman company profile selesai & terverifikasi via screenshot (hero, manifesto, kelas, jadwal, testimoni, kontak+peta, footer); tanpa error konsol.

## Backlog

- P0: (kosong — MVP lengkap)
- P1: Jadwal kelas detail per sesi (pagi/siang/sore), harga paket
- P1: Foto asli studio menggantikan foto stok
- P2: Halaman blog/tips pilates, integrasi Instagram feed
- P2: Form booking online dengan admin panel (butuh backend)

## Credentials

- Tidak ada login/auth. Lihat /app/memory/test_credentials.md.

## Next Tasks

- Konfirmasi jam operasional per hari & jadwal sesi kelas ke pemilik
- Ganti foto stok dengan foto asli studio
