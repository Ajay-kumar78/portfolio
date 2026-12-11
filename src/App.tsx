import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { NAV_LINKS } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function PortfolioContent() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceOption: string) => {
      setSelectedService(serviceOption);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const updateActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 48) {
        setActiveSection('contact');
        return;
      }

      const probeY = window.scrollY + 120;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111827] dark:bg-[#0A0A0A] dark:text-white">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <div className="relative isolate overflow-hidden bg-white dark:bg-[#0A0A0A]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.85)_10%,#000_25%,#000_75%,rgba(0,0,0,0.85)_90%,transparent_100%)]"
          >
            <div className="hero-grid-pattern absolute -inset-12 opacity-90 [mask-image:linear-gradient(to_bottom,#000_0%,#000_52%,rgba(0,0,0,0.45)_75%,rgba(0,0,0,0.12)_90%,transparent_100%)]" />
            <div className="absolute left-1/2 top-[24rem] h-[520px] w-[min(860px,92vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.09)_0%,rgba(37,99,235,0.02)_45%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14)_0%,rgba(59,130,246,0.04)_45%,transparent_72%)]" />
            <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent via-white/55 to-white dark:via-[#0A0A0A]/55 dark:to-[#0A0A0A]" />
          </div>
          <Hero onNavigate={handleNavigate} />
          <TechMarquee />
          <About />
        </div>
        <Services onSelectService={handleSelectService} />
        <Projects onNavigate={handleNavigate} />
        <Process />
        <Testimonials />
        <Contact selectedService={selectedService} />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
      <Analytics />
    </ThemeProvider>
  );
}
