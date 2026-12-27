import { Volume2, VolumeX } from 'lucide-react';

interface SoundControlProps {
  enabled: boolean;
  isPulsing: boolean;
  onToggle: () => void;
  idPrefix: string;
  compact?: boolean;
  onMasthead?: boolean;
}

export function SoundControl({
  enabled,
  isPulsing,
  onToggle,
  idPrefix,
  compact = false,
  onMasthead = false,
}: SoundControlProps) {
  const paletteClass = onMasthead
    ? enabled
      ? 'border-white/30 bg-white/15 text-white hover:bg-white/25 dark:border-[#5bc4a8]/40 dark:bg-[#1f3b32] dark:text-[#eaf1ee] dark:hover:bg-[#27483e]'
      : 'border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white dark:border-white/15 dark:text-[#9cb2a9] dark:hover:text-[#eaf1ee]'
    : enabled
      ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--ink-primary)]'
      : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]';

  const iconColor = onMasthead
    ? enabled
      ? 'text-white dark:text-[#5bc4a8]'
      : ''
    : enabled
      ? 'text-[var(--accent)]'
      : '';

  const barColor = onMasthead ? 'bg-white dark:bg-[#5bc4a8]' : 'bg-[var(--accent)]';

  return (
    <button
      id={`${idPrefix}-sound-toggle`}
      type="button"
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute interface sounds' : 'Enable interface sounds'}
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 rounded-lg border font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
        compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
      } ${paletteClass}`}
    >
      {enabled ? (
        <Volume2 className={`h-3.5 w-3.5 ${iconColor}`} aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span className={compact && onMasthead ? 'hidden sm:inline' : ''}>
        {enabled ? 'Sound On' : 'Muted'}
      </span>
      {enabled && (
        <span
          aria-hidden="true"
          className={`inline-flex h-3 items-end gap-[2px] ${
            isPulsing ? 'sound-bars-active' : ''
          }`}
        >
          <span className={`h-2 w-[2px] rounded-full ${barColor}`} />
          <span className={`h-3 w-[2px] rounded-full ${barColor}`} />
          <span className={`h-1.5 w-[2px] rounded-full ${barColor}`} />
        </span>
      )}
    </button>
  );
}
