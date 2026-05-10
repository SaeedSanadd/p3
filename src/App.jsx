import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import AnomalyCanvas from './canvas/AnomalyCanvas';
import Preloader from './components/Preloader';

function App() {
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!hasLoaded) return;

    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      wheelMultiplier: 1.2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [hasLoaded]);

  return (
    <div className="relative z-0 bg-[#030014] selection:bg-purple-500/30">
      {!hasLoaded && <Preloader setHasLoaded={setHasLoaded} />}
      
      <CustomCursor />
      
      <div className="fixed inset-0 z-[-1]">
        <AnomalyCanvas />
      </div>
      
      <Hero hasLoaded={hasLoaded} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}

export default App;
