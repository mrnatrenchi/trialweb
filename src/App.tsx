import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { DiscoverySection } from './components/sections/DiscoverySection';
import { EngagementsSection } from './components/sections/EngagementsSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ShowcaseSection } from './components/sections/ShowcaseSection';
import { StackSection } from './components/sections/StackSection';
import { SERVICE_PRACTICES } from './data/services';

export function App() {
  const [selectedTrack, setSelectedTrack] = useState<string>(SERVICE_PRACTICES[0].id);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection onSelectTrackForDiscovery={setSelectedTrack} />
        <ServicesSection
          selectedTrack={selectedTrack}
          onSelectTrackForDiscovery={setSelectedTrack}
        />
        <ProcessSection />
        <StackSection />
        <ShowcaseSection />
        <EngagementsSection />
        <DiscoverySection selectedTrack={selectedTrack} onTrackChange={setSelectedTrack} />
      </main>

      <Footer onSelectTrack={setSelectedTrack} />
    </>
  );
}

export default App;
