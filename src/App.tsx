import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedActivity, setSelectedActivity] = useState<string>('Iniciación y primeros pasos');

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DisciplinesSection onSelectActivity={setSelectedActivity} />
        <LocationSection />
        <ContactSection selectedActivity={selectedActivity} />
      </main>
      <Footer />
    </div>
  );
}
