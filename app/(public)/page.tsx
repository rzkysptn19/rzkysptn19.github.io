import { Navbar } from "@/components/public/Navbar";
import { Hero } from "@/components/public/Hero";
import { ProjectsGrid } from "@/components/public/ProjectsGrid";
import { Skills } from "@/components/public/Skills";
import { Journey } from "@/components/public/Journey";
import { About } from "@/components/public/About";
import { InquirySection } from "@/components/public/InquirySection";
import { Footer } from "@/components/public/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#080b11]">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <Journey />
        <Skills />
        <ProjectsGrid />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
}
