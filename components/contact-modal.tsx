'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
  }) => void;
}

export function ContactModal({ isOpen, onClose, onSubmit }: ContactModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  // Cerrar modal con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Resetear estado al abrir/cerrar
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setErrors({});
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar error del campo cuando cambia
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Correo inválido';
    }
    if (formData.phone && !/^[\d\s\-\+]+$/.test(formData.phone)) {
      newErrors.phone = 'Teléfono inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.service) {
      newErrors.service = 'Selecciona un tipo de proyecto';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Describe tu proyecto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      try {
        // Enviar datos a la API
        const response = await fetch('/api/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('Error al enviar el formulario');
        }

        // Si llegó aquí, el envío fue exitoso
        onSubmit(formData);
        // Resetear form
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        setCurrentStep(1);
        onClose();
      } catch (error) {
        console.error('Error:', error);
        // El formulario aún se resetea, pero el usuario sabrá que hubo un error
        alert('Hubo un error al enviar tu solicitud. Por favor intenta de nuevo.');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay oscurecido */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border/50">
          {/* Header */}
          <div className="sticky top-0 bg-card border-b border-border/50 p-6 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Solicita Consulta Técnica</h2>
              <p className="text-sm text-foreground/60 mt-1">Paso {currentStep} de 2</p>
            </div>
            <button
              onClick={onClose}
              className="text-foreground/60 hover:text-foreground transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Barra de progreso */}
          <div className="px-6 pt-4">
            <div className="w-full bg-muted rounded-full h-1">
              <div
                className="bg-primary h-1 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 2) * 100}%` }}
              />
            </div>
          </div>

          {/* Contenido */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Paso 1: Datos básicos */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nombre <span className="text-primary">*</span>
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    className={`border-border/50 ${errors.name ? 'border-red-500' : ''}`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Correo Electrónico <span className="text-primary">*</span>
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu.correo@example.com"
                    className={`border-border/50 ${errors.email ? 'border-red-500' : ''}`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Teléfono</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+34 91 234 5678"
                    className={`border-border/50 ${errors.phone ? 'border-red-500' : ''}`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>
            )}

            {/* Paso 2: Servicio y mensaje */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tipo de Proyecto <span className="text-primary">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                      errors.service ? 'border-red-500' : 'border-border/50'
                    }`}
                  >
                    <option value="">Selecciona tipo de proyecto...</option>
                    <option value="topography">Levantamiento Topográfico (GPS RTK)</option>
                    <option value="irrigation">Diseño Sistema de Riego</option>
                    <option value="technical">Proyecto Técnico Agrícola</option>
                    <option value="environmental">Estudio Ambiental</option>
                    <option value="reports">Informe Técnico Certificado</option>
                    <option value="other">Otro - Especificar en mensaje</option>
                  </select>
                  {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Descripción del Proyecto <span className="text-primary">*</span>
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe tu proyecto: ubicación, superficie, tipo de cultivo, necesidades específicas..."
                    className={`border-border/50 min-h-32 ${errors.message ? 'border-red-500' : ''}`}
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <p className="text-sm text-foreground/80">
                    ✓ Respuesta garantizada en 24-48 horas<br />
                    ✓ Consulta técnica inicial gratuita<br />
                    ✓ Sin compromiso
                  </p>
                </div>
              </div>
            )}

            {/* Botones */}
            <div className="flex gap-3 justify-between pt-6 border-t border-border/50">
              <Button
                type="button"
                variant="outline"
                onClick={currentStep === 1 ? onClose : handlePrevStep}
                className="px-6"
              >
                {currentStep === 1 ? 'Cancelar' : 'Atrás'}
              </Button>

              {currentStep === 1 && (
                <Button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                >
                  Siguiente
                </Button>
              )}

              {currentStep === 2 && (
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                >
                  Enviar Solicitud
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in;
        }
      `}</style>
    </>
  );
}
