import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Competences } from "@/components/sections/Competences";
import { Projets } from "@/components/sections/Projets";
import { Parcours } from "@/components/sections/Parcours";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground relative">
      <div className="fixed inset-0 z-[-1] pointer-events-none bg-[url('/hero-bg.png')] bg-cover bg-center opacity-10 mix-blend-screen"></div>
      <Navbar />
      <main>
        <Hero />
        <Competences />
        <Projets />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
