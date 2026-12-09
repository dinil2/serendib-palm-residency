import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from '@/hooks/useLenis';
import { injectHotelJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Rooms } from '@/components/sections/Rooms';
import { Dining } from '@/components/sections/Dining';
import { Explore } from '@/components/sections/Explore';
import { Essentials } from '@/components/sections/Essentials';

export function App() {
  useLenis();

  useEffect(() => {
    injectHotelJsonLd();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Rooms />
        <Dining />
        <Explore />
        <Essentials />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </MotionConfig>
  );
}

export default App;
