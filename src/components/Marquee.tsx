"use client";

import MarqueeLib from "react-fast-marquee";
import { Asterisk } from "lucide-react";

const items = [
  "First Pilates Studio di Tulungagung",
  "Reformer Pilates",
  "Coach Ramah & Berpengalaman",
  "Rating 5,0 di Google Maps",
  "Ruang yang Tenang & Nyaman",
];

export default function Marquee() {
  return (
    <div className="border-y border-cream/10 bg-sage py-6" data-testid="editorial-marquee">
      <MarqueeLib speed={35} gradient={false} pauseOnHover>
        {items.map((item) => (
          <span key={item} className="mx-8 flex items-center gap-8">
            <span className="font-serif text-2xl italic text-cream md:text-3xl">{item}</span>
            <Asterisk className="h-5 w-5 text-terra" aria-hidden="true" />
          </span>
        ))}
      </MarqueeLib>
    </div>
  );
}