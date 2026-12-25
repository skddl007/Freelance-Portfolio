import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { ServicesSection } from './components/ServicesSection';
import { FreelanceProjectsSection } from './components/FreelanceProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { TrackRecordSection } from './components/TrackRecordSection';
import { CodeArchiveSection } from './components/CodeArchiveSection';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { BookCallModal } from './components/BookCallModal';
import { ScrollProgressBar } from './components/MotionPrimitives';

export function App() {
  const [dark, setDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [bookCallState, setBookCallState] = useState({
    open: false,
    topicId: 'daily-task-audit',
  });

  const openBookCall = (topicId = 'daily-task-audit') => {
    setBookCallState({ open: true, topicId });
  };

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F3] text-[#0D1117] transition-colors dark:bg-[#05060B] dark:text-[#F4F5F8]">
        <ScrollProgressBar />
        <Navbar
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenBookCall={openBookCall}
        />
        <main>
          <Hero onOpenBookCall={openBookCall} />
          <MetricsStrip />
          <ServicesSection
            onSelectService={setSelectedService}
            onOpenBookCall={openBookCall}
          />
          <FreelanceProjectsSection />
          <ProcessSection />
          <TrackRecordSection />
          <CodeArchiveSection />
        </main>
        <ContactFooter
          preselectedService={selectedService}
          onOpenBookCall={openBookCall}
        />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenBookCall={openBookCall}
        />
        <BookCallModal
          open={bookCallState.open}
          initialTopicId={bookCallState.topicId}
          onClose={() => setBookCallState((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
