import React from 'react';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5491100000000" // Replace with actual number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center"
      aria-label="Contactanos por WhatsApp"
    >
      <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse-slow opacity-40 group-hover:opacity-60 scale-150 transition-opacity duration-300"></div>
      <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl transform group-hover:-translate-y-1 group-hover:scale-110 transition-all duration-300">
        <MessageCircle size={32} fill="white" className="text-white" />
      </div>
    </a>
  );
}
