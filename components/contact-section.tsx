'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { ContactModal } from '@/components/contact-modal';

export function ContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmitForm = (formData: {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
  }) => {
    console.log('Form submitted:', formData);
    // Aquí puedes agregar lógica de envío (API call, email, etc.)
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Solicita Consulta Técnica</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Respuesta garantizada en 24-48 horas. Consulta técnica inicial gratuita sin compromiso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 text-center border-border/50">
            <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Correo Técnico</h3>
            <p className="text-foreground/70">agrogestaxarquia@gmail.com</p>
            <p className="text-xs text-foreground/60 mt-2">Respuesta: 24-48 horas</p>
          </Card>

          <Card className="p-6 text-center border-border/50">
            <Phone className="w-8 h-8 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Teléfono</h3>
            <p className="text-foreground/70">952 50 33 12</p>
            <p className="text-sm text-foreground/60 mt-1">Móvil: 656 853 661</p>
          </Card>

          <Card className="p-6 text-center border-border/50">
            <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Ubicación</h3>
            <p className="text-foreground/70 text-sm">C/ María Zambrano nº 2</p>
            <p className="text-foreground/70 text-sm">29700 Vélez-Málaga</p>
          </Card>
        </div>

        {/* CTA Button para abrir modal */}
        <div className="max-w-2xl mx-auto text-center">
          <Card className="p-8 border-border/50 bg-primary/5">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Envía tu solicitud ahora
            </h3>
            <p className="text-foreground/70 mb-6">
              Rellena el formulario rápido y recibe una respuesta técnica en 24-48 horas
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8"
            >
              Solicitar Consulta Técnica (Gratuita)
            </Button>
          </Card>
        </div>
      </div>

      {/* Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
      />
    </section>
  );
}
