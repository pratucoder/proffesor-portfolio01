import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../types/faculty';

interface ThemeSwitchProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
  idPrefix: string;
  compact?: boolean;
  onMasthead?: boolean;
}

export function ThemeSwitch({
  theme,
  onChange,
  idPrefix,
  compact = false,
  onMasthead = false,
}: ThemeSwitchProps) {
  const wrapperClass = onMasthead
    ? 'border-white/25 bg-black/15 dark:border-[#2c443c] dark:bg-[#0d1814]'
    : 'border-[var(--border-hairline)] bg-[var(--surface)]';

  const getBtnClass = (active: boolean) => {
    if (onMasthead) {
      return active
        ? 'bg-white text-[#144337] dark:bg-[#5bc4a8] dark:text-[#0d1311]'
        : 'text-white/85 hover:text-white hover:bg-white/10 dark:text-[#9cb2a9] dark:hover:text-[#eaf1ee] dark:hover:bg-white/5';
    }
    return active
      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]';
  };

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center rounded-lg border p-0.5 text-xs ${wrapperClass}`}
    >
      <button
        id={`${idPrefix}-theme-paper`}
        type="button"
        aria-pressed={theme === 'paper'}
        onClick={() => onChange('paper')}
        className={`inline-flex items-center gap-1.5 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
          compact ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        } ${getBtnClass(theme === 'paper')}`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Paper</span>
      </button>

      <button
        id={`${idPrefix}-theme-dark`}
        type="button"
        aria-pressed={theme === 'dark'}
        onClick={() => onChange('dark')}
        className={`inline-flex items-center gap-1.5 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
          compact ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        } ${getBtnClass(theme === 'dark')}`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
