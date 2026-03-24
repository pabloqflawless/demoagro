import { Card } from '@/components/ui/card';
import { Lightbulb, MapPin, Droplets, BarChart3, Leaf } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      title: 'Levantamientos Topográficos',
      description: 'Mediciones de precisión centimétrica con tecnología GPS RTK. Planos técnicos de parcelación, replanteo de cultivos, y estudios de pendientes para optimización agrícola. Certificados y conformes para trámites administrativos.',
      icon: MapPin,
      color: 'text-primary',
    },
    {
      title: 'Diseño de Riego',
      description: 'Proyectos integrales de sistemas de riego por goteo, aspersión y microirrigación. Cálculo de necesidades hídricas, dimensionamiento de tuberías, y optimización del consumo de agua para máxima eficiencia y sostenibilidad.',
      icon: Droplets,
      color: 'text-secondary',
    },
    {
      title: 'Proyectos Técnicos Agrícolas',
      description: 'Estudios de viabilidad de explotaciones, ampliación de cultivos, instalaciones de invernaderos, balsas de riego, y obras civiles. Documentación técnica conforme a normativa nacional y autonómica andaluza.',
      icon: Lightbulb,
      color: 'text-primary',
    },
    {
      title: 'Evaluaciones Ambientales',
      description: 'Informes de impacto ambiental, estudios de sostenibilidad, análisis de cuencas hidrográficas, y conformidad con normativa ambiental europea. Respaldos para solicitudes administrativas y licencias.',
      icon: Leaf,
      color: 'text-secondary',
    },
    {
      title: 'Informes Técnicos Certificados',
      description: 'Dictámenes profesionales para trámites administrativos, valoraciones de explotaciones, peritajes, y documentación para conformidad regulatoria ante organismos públicos y cooperativas.',
      icon: BarChart3,
      color: 'text-primary',
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Servicios de Ingeniería Agrícola</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Soluciones técnicas especializadas para agricultores, empresas agroalimentarias, cooperativas y administraciones públicas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50"
              >
                <div className={`${service.color} mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
