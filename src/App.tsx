import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { RakhiExperience } from './components/RakhiExperience';
import { WishGenerator } from './components/WishGenerator';
import { RakhiCollection } from './components/RakhiCollection';
import { MemorySection } from './components/MemorySection';
import { GiftReveal } from './components/GiftReveal';
import { CreatorSignature } from './components/CreatorSignature';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { VideoProvider } from './context/VideoContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollProgress } from './components/ScrollProgress';
import { JourneyRail } from './components/JourneyRail';
import { ToastViewport } from './components/ToastViewport';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const handleNavigate = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <ErrorBoundary>
      <VideoProvider>
        <div className="min-h-screen bg-[#0A0508] text-[#FFF7E6] font-sans selection:bg-[#D4AF37] selection:text-[#0A0508] relative overflow-x-hidden">
          <a href="#main-content" className="skip-link">Skip to experience</a>
          {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
          <ScrollProgress />
          <ParticleBackground density={typeof window !== 'undefined' && window.innerWidth < 640 ? 10 : 18} />
          <Navbar onNavigate={handleNavigate} />
          <JourneyRail />
          <main id="main-content" className="relative z-10">
            <Hero onStartExperience={() => handleNavigate('tie-rakhi')} onExploreStory={() => handleNavigate('memories')} />
            <RakhiExperience />
            <WishGenerator />
            <RakhiCollection onSelectRakhi={() => handleNavigate('tie-rakhi')} />
            <MemorySection />
            <GiftReveal />
            <CreatorSignature />
          </main>
          <Footer onNavigate={handleNavigate} />
          <ToastViewport />
        </div>
      </VideoProvider>
    </ErrorBoundary>
  );
}
