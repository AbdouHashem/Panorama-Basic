import { useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { EventsSection } from './components/EventsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HallsSection } from './components/HallsSection';
import { Header } from './components/Header';
import { HeroBooking } from './components/HeroBooking';
import { IntroSection } from './components/IntroSection';
import { IslandSection } from './components/IslandSection';
import { RoomsSection } from './components/RoomsSection';
import { SiteDataProvider } from './context/SiteDataContext';
import { SHOW_ROOMS_SECTION } from './data/content.ar';

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <SiteDataProvider>
      <div className="min-h-screen flex flex-col bg-[var(--white)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--dome-blue)] focus:text-[var(--white)]"
        >
          تخطي إلى المحتوى الرئيسي
        </a>

        <Header onOpenAdmin={() => setAdminOpen(true)} />

        <main id="main-content" className="flex-1">
          <HeroBooking />
          <IntroSection />
          {SHOW_ROOMS_SECTION && <RoomsSection />}
          <FacilitiesSection />
          <IslandSection />
          <HallsSection />
          <EventsSection />
          <GallerySection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingWhatsApp />

        {adminOpen && <AdminDashboard onClose={() => setAdminOpen(false)} />}
      </div>
    </SiteDataProvider>
  );
}
