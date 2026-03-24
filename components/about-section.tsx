import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              25+ Años de <span className="text-primary">Experiencia Técnica Agrícola</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Desde 1998, nuestro equipo de ingenieros técnicos colegiados (COIAA) ha especializado más de 500 proyectos en toda Andalucía. Nos enfocamos en soluciones de ingeniería agrícola real: topografía de precisión, diseño de infraestructuras de riego, y conformidad regulatoria con normativas comunitarias y autonómicas.
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Trabajamos con agricultores independientes, empresas de producción agrícola, cooperativas, y administraciones públicas. Nuestro éxito se basa en comprensión profunda de la realidad agrícola andaluza, tecnología de medición de última generación (GPS RTK), y entrega de documentación técnica certificada.
            </p>

            <div className="space-y-4">
              {[
                'Ingenieros técnicos colegiados con especialización agrícola',
                'Tecnología GPS RTK para mediciones de precisión centimétrica',
                'Proyectos certificados conforme a normativa CRTC y ambiental',
                'Respuesta técnica en 24-48 horas para consultas',
                'Documentación administrativa lista para trámites públicos',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <span className="text-foreground/80 text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 bg-card border-border/50 text-center">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <p className="text-foreground/70">Años Operando desde 1998</p>
            </Card>
            <Card className="p-6 bg-card border-border/50 text-center">
              <div className="text-4xl font-bold text-secondary mb-2">500+</div>
              <p className="text-foreground/70">Proyectos Completados</p>
            </Card>
            <Card className="p-6 bg-card border-border/50 text-center">
              <div className="text-4xl font-bold text-primary mb-2">30+</div>
              <p className="text-foreground/70">Municipios en Andalucía</p>
            </Card>
            <Card className="p-6 bg-card border-border/50 text-center">
              <div className="text-4xl font-bold text-secondary mb-2">48h</div>
              <p className="text-foreground/70">Tiempo Respuesta Máximo</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
