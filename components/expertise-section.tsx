import { Card } from '@/components/ui/card';
import { Award, Zap, CheckCircle } from 'lucide-react';

export function ExpertiseSection() {
  const advantages = [
    {
      icon: Award,
      title: 'Credibilidad Técnica Verificada',
      description: 'Ingenieros técnicos colegiados COIAA con especialización agrícola. Proyectos certificados conforme a normativa técnica comunitaria y autonómica andaluza. Documentación administrativa lista para trámites públicos.',
      color: 'text-primary',
    },
    {
      icon: Zap,
      title: 'Tecnología y Precisión',
      description: 'Equipamiento GPS RTK de precisión centimétrica y software de diseño CAD especializado. Mediciones verificadas en tiempo real y documentación georreferenciada con máxima exactitud técnica.',
      color: 'text-secondary',
    },
    {
      icon: CheckCircle,
      title: 'Confianza Operacional',
      description: 'Respuesta en 24-48 horas, seguimiento de proyectos transparente, y coordinación directa con profesionales técnicos. Trabajamos como extensión del equipo técnico de nuestros clientes.',
      color: 'text-primary',
    },
  ];

  return (
    <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Por Qué Confían en Nosotros</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Tres pilares que garantizan resultados técnicos confiables y documentación administrativa válida
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={idx}
                className="p-8 text-center hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className={`${item.color} w-8 h-8`} />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
