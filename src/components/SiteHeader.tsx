import { useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/facultyData';
import { useScrollProgress } from '../hooks/useReveal';
import { ThemeMode } from '../types/faculty';
import { SoundControl } from './SoundControl';
import { ThemeSwitch } from './ThemeSwitch';

interface SiteHeaderProps {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundPulsing: boolean;
  onThemeChange: (next: ThemeMode) => void;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
  onUiClick: () => void;
}

const NAV_LINKS = [
  { href: '#appointment', label: 'Appointment' },
  { href: '#courses', label: 'Courses' },
  { href: '#archive', label: 'Archive' },
  { href: '#honors', label: 'Honors' },
];

export function SiteHeader({
  theme,
  soundEnabled,
  soundPulsing,
  onThemeChange,
  onToggleSound,
  onOpenOfficeHours,
  onUiClick,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progress = useScrollProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md">
      {/* Distinguished upper institutional masthead band */}
      <div className="bg-[var(--accent)] text-white dark:bg-[#132922] dark:text-[#eaf1ee] dark:border-b dark:border-[#234036]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2.5 sm:gap-4 px-4 py-2 sm:px-6 md:px-10">
          <div className="flex min-w-0 items-center gap-2">
            <GraduationCap
              className="h-4 w-4 shrink-0 text-white/90 dark:text-[#5bc4a8]"
              aria-hidden="true"
            />
            <p className="min-w-0 truncate text-[11px] sm:text-xs tracking-[0.01em]">
              <span className="hidden sm:inline font-semibold text-white dark:text-[#eaf1ee]">
                {FACULTY_PROFILE.institution}
              </span>
              <span className="sm:hidden font-semibold text-white dark:text-[#eaf1ee]">
                {FACULTY_PROFILE.shortInstitution}
              </span>
              <span className="hidden xl:inline mx-2 text-white/60 dark:text-[#849a91]" aria-hidden="true">
                ·
              </span>
              <span className="hidden xl:inline text-white/85 dark:text-[#b4c6be]">
                {FACULTY_PROFILE.campusLocation}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SoundControl
              enabled={soundEnabled}
              isPulsing={soundPulsing}
              onToggle={onToggleSound}
              idPrefix="header"
              compact
              onMasthead
            />
            <ThemeSwitch
              theme={theme}
              onChange={onThemeChange}
              idPrefix="header"
              compact
              onMasthead
            />
          </div>
        </div>
      </div>

      {/* Primary navigation row */}
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 py-3 sm:px-6 md:px-10 md:py-3.5">
        <a
          href="#top"
          onClick={onUiClick}
          className="font-display text-lg font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {FACULTY_PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onUiClick}
              className="hover:text-[var(--ink-primary)] underline-offset-8 hover:underline decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOfficeHours}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold tracking-wide text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Office Hours
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              onUiClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-2 text-[var(--ink-primary)] min-h-[40px] min-w-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll reading progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--surface)] px-6 py-4 animate-hero-enter">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  onUiClick();
                  setMobileMenuOpen(false);
                }}
                className="py-3 text-base font-medium text-[var(--ink-primary)] border-b border-[var(--border-hairline)] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOfficeHours();
              }}
              className="mt-4 w-full rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)] min-h-[44px] cursor-pointer"
            >
              Schedule Mentoring
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
