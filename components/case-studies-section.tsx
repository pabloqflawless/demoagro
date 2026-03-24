import { Card } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export function CaseStudiesSection() {
  const caseStudies = [
    {
      title: 'Topografía Precisión Centimétrica',
      description: 'Levantamiento topográfico de 85 hectáreas con GPS RTK. Replanteo de parcelas y diseño de accesos agrícolas conforme a normativa municipal.',
      client: 'Empresa agroalimentaria, Axarquía',
      result: 'Documentación certificada en 3 semanas. Proyecto ejecutado sin desviaciones presupuestarias.',
    },
    {
      title: 'Diseño Sistema de Riego Integral',
      description: 'Proyecto completo de riego por goteo en cultivos subtropicales. Cálculo de necesidades hídricas, dimensionamiento red de tuberías, automatización.',
      client: 'Cooperativa agraria, 80 hectáreas',
      result: 'Ahorro de 35% en consumo de agua. Aumento de rendimiento 18% verificado en primera campaña.',
    },
    {
      title: 'Informe Ambiental Conformidad',
      description: 'Evaluación de impacto ambiental para ampliación de invernadero. Análisis de cuenca hidrográfica y conformidad con normativa europea.',
      client: 'Productor privado, Vélez-Málaga',
      result: 'Aprobación administrativa en 40 días. Proyecto ejecutado sin obstáculos regulatorios.',
    },
  ];

  return (
    <section id="case-studies" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Proyectos Técnicos Verificados</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Casos reales que demuestran nuestra experiencia técnica y fiabilidad operacional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, idx) => (
            <Card
              key={idx}
              className="p-8 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3">{study.title}</h3>
              <p className="text-foreground/70 mb-4 leading-relaxed">{study.description}</p>
              
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-foreground/60">Cliente</p>
                  <p className="text-foreground font-medium">{study.client}</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-foreground/60">Resultado</p>
                    <p className="text-foreground font-medium">{study.result}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
