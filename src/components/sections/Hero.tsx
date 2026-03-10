import React from 'react';
import { Button } from '../ui/Button';
import { MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-basal-blue">
      {/* Background graphic/overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-basal-blue via-[#0d2242] to-[#16305a] opacity-90"></div>
        {/* Subtle grid pattern for technical/architectural feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-white font-medium text-sm mb-6 border border-white/20 tracking-wider">
          EVOLUCIÓN HABITACIONAL
        </span>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight max-w-4xl">
          Tu hogar definitivo <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-basal-orange to-[#ff8c42]">te espera.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl font-light">
          Construimos tu casa prefabricada con el sistema híbrido perfecto: wood framing interior para confort térmico y ladrillo sólido exterior para máxima seguridad.
        </p>
        
        <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer" className="group">
          <Button variant="primary" size="lg" className="text-lg md:text-xl gap-3">
            Hacé tu consulta ahora
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </Button>
        </a>

        {/* Image Renders */}
        <div className="mt-16 flex flex-col md:flex-row gap-8 justify-center items-center w-full max-w-6xl">
          <img src="/images/render-1.png" alt="Casa Prefabricada Basal - Exterior" className="w-full md:w-1/2 object-cover rounded-2xl shadow-2xl border 4 border-white/10 hover:scale-[1.02] transition-transform duration-500" />
          <img src="/images/render-2.png" alt="Casa Prefabricada Basal - Interior" className="w-full md:w-1/2 object-cover rounded-2xl shadow-2xl border 4 border-white/10 hover:scale-[1.02] transition-transform duration-500" />
        </div>

        {/* Floating cards for tech validation */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 text-white text-sm md:text-base opacity-80">
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-xl">1</div>
            <span>Diseño Premium</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="w-12 h-12 rounded-full bg-basal-orange/20 text-basal-orange flex items-center justify-center font-bold text-xl">2</div>
            <span>Construcción Rápida</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 col-span-2 md:col-span-1">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-xl">3</div>
            <span>Semillave en mano</span>
          </div>
        </div>
      </div>
    </section>
  );
}
