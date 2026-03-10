import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Benefits } from "@/components/sections/Benefits";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col relative w-full overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Benefits Section */}
      <Benefits />
      
      {/* Placeholder for future sections like Models (Modelos), Testimonials, CTA Banner */}
      <section id="modelos" className="py-24 bg-white hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-basal-blue mb-6">Nuestros Modelos</h2>
          <p className="text-gray-600">Próximamente...</p>
        </div>
      </section>

      {/* Footer Section */}
      <Footer />

      {/* Floating Global Components */}
      <FloatingWhatsApp />
    </main>
  );
}
