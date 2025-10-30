import { LanguageProvider } from './LanguageContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AlumniNetwork } from './components/AlumniNetwork';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Hero />
        <Services />
        <AlumniNetwork />
        <Contact />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
