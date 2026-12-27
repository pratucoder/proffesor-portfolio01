import { FACULTY_PROFILE } from '../data/facultyData';
import { ThemeMode } from '../types/faculty';
import { SoundControl } from './SoundControl';
import { ThemeSwitch } from './ThemeSwitch';

interface SiteFooterProps {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundPulsing: boolean;
  onThemeChange: (next: ThemeMode) => void;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
}

export function SiteFooter({
  theme,
  soundEnabled,
  soundPulsing,
  onThemeChange,
  onToggleSound,
  onOpenOfficeHours,
}: SiteFooterProps) {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium text-[var(--ink-primary)]">
              {FACULTY_PROFILE.fullTitle}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)] max-w-sm">
              {FACULTY_PROFILE.role} · {FACULTY_PROFILE.campusLocation}
            </p>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              {FACULTY_PROFILE.office}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--ink-secondary)]">
            <a href="#appointment" className="hover:text-[var(--ink-primary)] transition-colors">
              Appointment
            </a>
            <a href="#courses" className="hover:text-[var(--ink-primary)] transition-colors">
              Courses
            </a>
            <a href="#archive" className="hover:text-[var(--ink-primary)] transition-colors">
              Archive
            </a>
            <a href="#honors" className="hover:text-[var(--ink-primary)] transition-colors">
              Honors
            </a>
            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Office Hours
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-2.5">
            <span className="text-xs text-[var(--ink-muted)]">Preferences</span>
            <div className="flex flex-wrap items-center gap-2">
              <SoundControl
                enabled={soundEnabled}
                isPulsing={soundPulsing}
                onToggle={onToggleSound}
                idPrefix="footer"
              />
              <ThemeSwitch theme={theme} onChange={onThemeChange} idPrefix="footer" compact />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {FACULTY_PROFILE.fullTitle} · {FACULTY_PROFILE.shortInstitution}</p>
          <p>{FACULTY_PROFILE.email}</p>
        </div>
      </div>
    </footer>
  );
}
