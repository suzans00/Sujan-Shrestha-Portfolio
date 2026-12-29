import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import About from './components/sections/About.tsx';
import Certificates from './components/sections/Certificates.tsx';
import Contact from './components/sections/Contact.tsx';
import Footer from './components/sections/Footer.tsx';
import Hero from './components/sections/Hero.tsx';
import Journey from './components/sections/Journey.tsx';
import Loader from './components/sections/Loader.tsx';
import Navbar from './components/sections/Navbar.tsx';
import Projects from './components/sections/Projects.tsx';
import Resume from './components/sections/Resume.tsx';
import Services from './components/sections/Services.tsx';
import Skills from './components/sections/Skills.tsx';
import Cursor from './components/ui/Cursor.tsx';
import SmoothScroll from './components/ui/SmoothScroll.tsx';

export default function App() {
  const [ready, setReady] = useState(false);
  const [start, setStart] = useState(false);
  const [project, setProject] = useState<string | null>(null);
  const onReady = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => setStart(true), []);

  // Never hold the page back for more than a few seconds, whatever the 3D scene is doing.
  useEffect(() => { const t = setTimeout(onReady, 3500); return () => clearTimeout(t); }, [onReady]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Loader ready={ready} onDone={onDone} />
        <a href="#about" className="btn btn-dark fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Navbar />
        <main>
          <Hero start={start} onReady={onReady} />
          <About />
          <Skills />
          <Projects openId={project} onOpen={setProject} />
          <Journey />
          <Certificates />
          <Services onOpenProject={setProject} />
          <Resume />
          <Contact />
        </main>
        <Footer />
        <Cursor />
      </SmoothScroll>
    </MotionConfig>
  );
}
