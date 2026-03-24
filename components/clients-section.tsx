import { Card } from '@/components/ui/card';

export function ClientsSection() {
  const clientCategories = [
    {
      title: 'Agricultores Independientes',
      description: 'Explotaciones familiares y empresariales de pequeña/mediana dimensión. Asesoramiento en riego, topografía parcelaria, estudios de viabilidad, e informes para trámites administrativos.',
      icon: '🌾',
    },
    {
      title: 'Empresas Agroalimentarias',
      description: 'Productores agrícolas a escala comercial, empresas de transformación agroalimentaria, y gestores de invernaderos. Proyectos técnicos complejos con conformidad regulatoria garantizada.',
      icon: '🏭',
    },
    {
      title: 'Cooperativas y Administración Pública',
      description: 'Cooperativas agrarias, ayuntamientos, diputaciones provinciales, y organismos de cuencas. Estudios de viabilidad, proyectos infraestructurales, e informes para conformidad legal.',
      icon: '🏛️',
    },
  ];

  return (
    <section id="clients" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestros Clientes</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Asociaciones técnicas confiables en toda la cadena de valor agrícola andaluza
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientCategories.map((category, idx) => (
            <Card
              key={idx}
              className="p-8 text-center hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50"
            >
              <div className="text-5xl mb-4">{category.icon}</div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">{category.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{category.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-foreground/80 mb-4">
            Más de 500 proyectos completados en 30+ municipios andaluces confían en nuestra experiencia técnica.
          </p>
        </div>
      </div>
    </section>
  );
}
