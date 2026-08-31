import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import Classes from "@/components/Classes";
import Gallery from "@/components/Gallery";
import Schedule from "@/components/Schedule";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cream text-ink font-sans overflow-x-clip"
      data-testid="app-root"
    >
      <div className="noise-overlay" aria-hidden="true" />
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Classes />
        <Gallery />
        <Schedule />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}