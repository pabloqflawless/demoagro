import { Separator } from '@/components/ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20agrogest-DxwCdhR5V9SsoX3vbbtFFTwjvtCSoH.png"
                alt="Agrogest Logo"
                className="h-8 w-auto"
              />
              <span className="text-lg font-bold text-foreground">Agrogest</span>
            </div>
            <p className="text-sm text-foreground/70">
              Soluciones profesionales de ingeniería agrícola y rural.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#services" className="hover:text-primary transition-colors">Proyectos Técnicos</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Sistemas de Riego</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Estudios Ambientales</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Informes Técnicos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#about" className="hover:text-primary transition-colors">Sobre Nosotros</a></li>
              <li><a href="#expertise" className="hover:text-primary transition-colors">Nuestro Enfoque</a></li>
              <li><a href="#clients" className="hover:text-primary transition-colors">Clientes</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>Correo: agrogestaxarquia@gmail.com</li>
              <li>Tel: 952 50 33 12</li>
              <li>Móvil: 656 853 661</li>
              <li className="text-xs pt-2">C/ María Zambrano nº 2<br />29700 Vélez-Málaga</li>
            </ul>
          </div>
        </div>

        <Separator className="bg-border/50 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {currentYear} Agrogest. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-primary transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
