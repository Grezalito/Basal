import React from 'react';
import { Home, Zap, Heart, ShieldCheck, Wrench, Clock } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: <Wrench className="w-10 h-10 text-basal-orange" />,
      title: 'Platea GRATIS',
      description: 'Bonificamos 100% la mano de obra de tu platea. Un ahorro inicial inigualable para que empieces ya mismo.',
      highlight: true
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-basal-blue" />,
      title: 'Ladrillo Exterior',
      description: 'Fachada sólida y tradicional. Máxima durabilidad, seguridad extrema contra impactos y clima, con cero mantenimiento.',
    },
    {
      icon: <Heart className="w-10 h-10 text-basal-blue" />,
      title: 'Wood Framing Interior',
      description: 'El corazón de tu casa. Aislamiento termoacústico superior que te ahorra energía en invierno y verano.',
    },
    {
      icon: <Zap className="w-10 h-10 text-basal-blue" />,
      title: 'Híbrido Perfecto',
      description: 'Lo mejor de dos mundos. La solidez indiscutible del ladrillo unida a la eficiencia técnica de la construcción en seco.',
    },
    {
      icon: <Clock className="w-10 h-10 text-basal-blue" />,
      title: 'Tiempos Récord',
      description: 'Al utilizar sistemas prefabricados y estandarizados, reducimos drásticamente los meses de obra tradicional.',
    },
    {
      icon: <Home className="w-10 h-10 text-basal-blue" />,
      title: 'Semillave en Mano',
      description: 'Entregamos tu casa lista para que le des las terminaciones finales a tu gusto. Control total de tu presupuesto.',
    }
  ];

  return (
    <section id="beneficios" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-basal-blue mb-6 tracking-tight">
            ¿Por qué elegir <span className="text-basal-orange">Basal</span>?
          </h2>
          <p className="text-lg text-gray-600">
            Nuestra propuesta de valor es simple: la máxima seguridad exterior con el mayor confort interior. Una evolución habitacional real.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border ${
                benefit.highlight ? 'border-basal-orange/50 relative overflow-hidden' : 'border-gray-100'
              }`}
            >
              {benefit.highlight && (
                <div className="absolute top-0 right-0 bg-basal-orange text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  OFERTA EXCLUSIVA
                </div>
              )}
              <div className="mb-6 bg-gray-50 inline-block p-4 rounded-xl">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold text-basal-blue mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
