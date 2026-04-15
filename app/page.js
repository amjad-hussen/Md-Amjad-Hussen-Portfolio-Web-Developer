"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";
import Qualification from "@/components/Qualification";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface selection:bg-primary/30">
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <About />
        <TechStack />
        <Skills />
        <Qualification />
        <Projects />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
