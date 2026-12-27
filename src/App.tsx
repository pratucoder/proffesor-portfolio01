import { useCallback, useEffect, useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { CourseMasterySection } from './components/CourseMasterySection';
import { HeroSpotlight } from './components/HeroSpotlight';
import { HonorsSection } from './components/HonorsSection';
import { MentoringModal } from './components/MentoringModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { StudioArchiveSection } from './components/StudioArchiveSection';
import { MARQUEE_ITEMS } from './data/facultyData';
import { useReveal } from './hooks/useReveal';
import { MentoringInquiry, ThemeMode } from './types/faculty';
import {
  INQUIRIES_STORAGE_KEY,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
} from './utils/advisingLogic';
import {
  playChime,
  resolveInitialSound,
  SOUND_STORAGE_KEY,
} from './utils/audioChimes';

function RevealBlock({ children }: { children: React.ReactNode }) {
  const { ref, visible } = useReveal(0.08);
  return (
    <div ref={ref} className={`reveal-block ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'paper';
    }
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return resolveInitialSound(localStorage.getItem(SOUND_STORAGE_KEY));
    } catch {
      return true;
    }
  });

  const [soundPulsing, setSoundPulsing] = useState(false);
  const [mentoringOpen, setMentoringOpen] = useState(false);

  const [inquiries, setInquiries] = useState<MentoringInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage errors
    }
  }, [inquiries]);

  const pulseBars = useCallback(() => {
    setSoundPulsing(true);
    window.setTimeout(() => setSoundPulsing(false), 680);
  }, []);

  const triggerChime = useCallback(
    (effect: Parameters<typeof playChime>[0]) => {
      if (!soundEnabled) return;
      playChime(effect, true);
      pulseBars();
    },
    [soundEnabled, pulseBars]
  );

  const handleThemeChange = (next: ThemeMode) => {
    if (next === theme) return;
    setTheme(next);
    if (soundEnabled) {
      playChime(next === 'paper' ? 'theme-paper' : 'theme-dark', true);
      pulseBars();
    }
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playChime('theme-paper', true);
      pulseBars();
    }
  };

  const handleOpenOfficeHours = () => {
    setMentoringOpen(true);
    triggerChime('modal-open');
  };

  const handleCloseOfficeHours = () => {
    setMentoringOpen(false);
    triggerChime('modal-close');
  };

  const handleAddInquiry = (record: MentoringInquiry) => {
    setInquiries((prev) => [record, ...prev]);
    triggerChime('success');
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <SiteHeader
        theme={theme}
        soundEnabled={soundEnabled}
        soundPulsing={soundPulsing}
        onThemeChange={handleThemeChange}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={handleOpenOfficeHours}
        onUiClick={() => triggerChime('click')}
      />

      <main>
        <HeroSpotlight
          onOpenOfficeHours={handleOpenOfficeHours}
          onUiClick={() => triggerChime('click')}
        />

        {/* Editorial marquee divider ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface)] py-3.5"
        >
          <div className="animate-marquee flex items-center gap-8 text-xs font-medium text-[var(--ink-muted)] tracking-wide">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{item}</span>
                <span>·</span>
              </span>
            ))}
          </div>
        </div>

        <RevealBlock>
          <AppointmentSection onUiClick={() => triggerChime('tab')} />
        </RevealBlock>

        <RevealBlock>
          <CourseMasterySection
            soundEnabled={soundEnabled}
            onTriggerPulseFeedback={pulseBars}
          />
        </RevealBlock>

        <RevealBlock>
          <StudioArchiveSection
            onOpenPlateSound={() => triggerChime('modal-open')}
            onClosePlateSound={() => triggerChime('modal-close')}
          />
        </RevealBlock>

        <RevealBlock>
          <HonorsSection
            onOpenHonorSound={() => triggerChime('modal-open')}
            onCloseHonorSound={() => triggerChime('modal-close')}
          />
        </RevealBlock>
      </main>

      <SiteFooter
        theme={theme}
        soundEnabled={soundEnabled}
        soundPulsing={soundPulsing}
        onThemeChange={handleThemeChange}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={handleOpenOfficeHours}
      />

      <MentoringModal
        open={mentoringOpen}
        onClose={handleCloseOfficeHours}
        inquiries={inquiries}
        onAddInquiry={handleAddInquiry}
        onDeleteInquiry={(id) => {
          setInquiries((prev) => prev.filter((item) => item.id !== id));
          triggerChime('click');
        }}
      />
    </div>
  );
}
