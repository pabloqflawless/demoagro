import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section 
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fTESkDPRWcC8O5GCEQFPGdx0DdNsSG.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay más oscuro para mejor contraste */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-pretty drop-shadow-lg">
            Ingeniería Técnica Agrícola en <span className="text-primary drop-shadow-md">Vélez-Málaga</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-2 text-pretty leading-relaxed drop-shadow-md">
            Gabinete técnico con 25+ años de experiencia desde 1998
          </p>
          <p className="text-lg text-white/85 mb-8 text-pretty leading-relaxed drop-shadow-md">
            Especializados en levantamientos topográficos con GPS RTK, diseño de sistemas de riego por goteo y aspersión, estudios de viabilidad agrícola, informes técnicos para conformidad regulatoria, y evaluaciones de impacto ambiental. Confiamos en agricultores independientes, empresas agroalimentarias, cooperativas y administraciones públicas en toda Andalucía.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg h-12 px-8 shadow-lg">
              Consulta Técnica Gratuita
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/20 text-lg h-12 px-8 shadow-lg backdrop-blur-sm">
              Portafolio de Proyectos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
