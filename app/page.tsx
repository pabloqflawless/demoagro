import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { ServicesSection } from '@/components/services-section';
import { AboutSection } from '@/components/about-section';
import { ExpertiseSection } from '@/components/expertise-section';
import { ClientsSection } from '@/components/clients-section';
import { ClientLogosSection } from '@/components/client-logos-section';
import { CaseStudiesSection } from '@/components/case-studies-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ExpertiseSection />
      <ClientsSection />
      <ClientLogosSection />
      <CaseStudiesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
