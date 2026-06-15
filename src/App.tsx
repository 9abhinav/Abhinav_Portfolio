import { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AnimatedCursor } from './components/AnimatedCursor';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('darkMode', true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden selection:bg-violet-500/30">
      {/* Background Interactive Overlays */}
      <ParticleBackground />
      <AnimatedCursor />

      {/* Floating Header */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Body Wrap */}
      <main className="relative z-10 space-y-8 pb-12">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Education />
        <Contact />
      </main>

      {/* Footer Banner */}
      <Footer />
    </div>
  );
}

export default App;
