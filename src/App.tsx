import ThreeJSBackground from './components/ThreeJSBackground';
import HeroSection from './components/HeroSection';
import AnatomySection from './components/AnatomySection';
import LandingPageSection from './components/LandingPageSection';

// Diagnostický log pro validaci JSX funkčnosti bez React importu
console.log('DEBUG: JSX transform test - render without React import');

function App() {
  return (
    <>
      <ThreeJSBackground />
      <main id="app-container">
        <HeroSection />
        <AnatomySection />
        <LandingPageSection />
      </main>
    </>
  );
}

export default App;