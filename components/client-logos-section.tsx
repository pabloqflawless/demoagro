'use client';

import { useState, useEffect } from 'react';

export function ClientLogosSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const clients = [
    {
      name: 'Urban Abogados',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/urban-ZydkSVvSZeCCPoqd096RqdDSAA8TYg.webp',
    },
    {
      name: 'Eurofresh Distribution',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eurofresh-lOHQK3dE2ht605KE2o4UJYKVLopaIW.webp',
    },
    {
      name: 'Ayuntamiento de Vélez-Málaga',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/velezmlagayto-2DQLzTcPQbqB8FZyBKA16R8VSlDIaC.webp',
    },
    {
      name: 'Abonos Vélez',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/abonos%20velez%20%281%29-ZrkF0hNJPyQ1jt6861CtdnRsUYG6X1.webp',
    },
    {
      name: 'Esmeren Energías Renovables',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/esmeren-q0b2qDI1qOBEgxCStx5EFTNDAfE0SA.webp',
    },
    {
      name: 'El Jardín de Almayate',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/el_jardin_de_almayate_sl_logo-IKMnJOG2PSfoZkj3do9MZn0HsfZyTw.webp',
    },
    {
      name: 'Torre Biznaga',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/torre%20biznaga-M9O44LzhWcrOlboy31NadbXwstanb4.webp',
    },
    {
      name: 'Agrotrapiche Servicios Agrícolas',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/agrotrapiche-mgSAGbcoq3JQ2etZpy93q72ow0yX9t.webp',
    },
    {
      name: 'Aquagest Andalucía',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aquagest-FleQOsMJxgwCPSTU2n9tYrqylFrwMV.webp',
    },
    {
      name: 'Ayuntamiento de El Borge',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/borge-v7aczAHYXTO78Qc2IaqMz2X6LjgprS.webp',
    },
    {
      name: 'Ayuntamiento de Benamargosa',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aytobenamargosa-N1UGyzgzDudUgTJE9G5pfEMPEZg4eb.webp',
    },
    {
      name: 'Gámez y Recio - Abogados',
      logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gamez%20recio-cgc9D5sLECTdvMfwABne9NyfyV3CMO.webp',
    },
  ];

  const itemsPerView = 4;
  const itemWidth = 160;
  const gap = 32;

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestros Clientes</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Empresas, instituciones públicas y profesionales que confían en nuestro expertise técnico
          </p>
        </div>

        {/* Carrusel sin recuadro */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-8 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${currentIndex * (itemWidth + gap)}px))`,
            }}
          >
            {clients.map((client, idx) => (
              <div key={idx} className="flex-shrink-0 w-40 h-28 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.name}
                  title={client.name}
                  className="max-w-full max-h-full object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>

          {/* Indicadores - Solo 7 puntos */}
          <div className="flex gap-2 justify-center mt-8">
            {Array.from({ length: 7 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex % clients.length
                    ? 'bg-primary w-8'
                    : 'bg-muted-foreground/40 hover:bg-muted-foreground/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-foreground/80">
            Más de 500 proyectos completados con éxito en toda Andalucía desde 1998
          </p>
        </div>
      </div>
    </section>
  );
}
