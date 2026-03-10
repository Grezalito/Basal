import React from 'react';
import { Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-basal-blue pt-16 pb-8 border-t border-white/10 text-gray-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1 flex flex-col items-start pr-4">
            <div className="flex items-center gap-2 mb-6">
              <img src="/images/basal-icono.png" alt="Basal Logo" className="h-[40px] w-auto brightness-0 invert opacity-90" />
            </div>
            <p className="text-sm font-light text-gray-400 mb-6">
              Evolución habitacional. Tu casa prefabricada con sistema híbrido, diseñada para durar y darte el máximo confort.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-basal-orange hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-basal-orange hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">NAVEGACIÓN</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="#" className="hover:text-basal-orange transition-colors">Inicio</a></li>
              <li><a href="#beneficios" className="hover:text-basal-orange transition-colors">Beneficios</a></li>
              <li><a href="#modelos" className="hover:text-basal-orange transition-colors">Modelos</a></li>
              <li><a href="#contacto" className="hover:text-basal-orange transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">CONTACTO</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-basal-orange shrink-0 mt-0.5" />
                <span>Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-basal-orange shrink-0" />
                <span>+54 9 11 0000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-basal-orange shrink-0" />
                <span>hola@basalhobitat.com.ar</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">LEGALES</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="#" className="hover:text-basal-orange transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-basal-orange transition-colors">Política de Privacidad</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {currentYear} Basal. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado para convertir.</p>
        </div>
      </div>
    </footer>
  );
}
