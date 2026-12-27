import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { ARCHIVE_PLATES } from '../data/facultyData';
import { ArchivePlate } from '../types/faculty';
import { SafeImage } from './SafeImage';

interface StudioArchiveSectionProps {
  onOpenPlateSound: () => void;
  onClosePlateSound: () => void;
}

export function StudioArchiveSection({
  onOpenPlateSound,
  onClosePlateSound,
}: StudioArchiveSectionProps) {
  const [activePlate, setActivePlate] = useState<ArchivePlate | null>(null);

  useEffect(() => {
    if (!activePlate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePlate(null);
        onClosePlateSound();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activePlate, onClosePlateSound]);

  const [featuredPlate, ...secondaryPlates] = ARCHIVE_PLATES;

  return (
    <section
      id="archive"
      className="scroll-mt-20 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            03. Teaching Archive
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
            Classrooms, Chalkboards &amp; Study Spaces
          </h2>
        </div>

        <p className="text-sm text-[var(--ink-muted)] max-w-xs">
          Select any photograph to open the full-resolution studio view.
        </p>
      </div>

      {/* Balanced asymmetric Bento gallery: lead 16:9 plate + 3 aligned secondary 4:3 plates */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        {featuredPlate && (
          <button
            type="button"
            onClick={() => {
              setActivePlate(featuredPlate);
              onOpenPlateSound();
            }}
            aria-label={`Open full view: ${featuredPlate.title}`}
            className="group relative lg:col-span-12 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden">
              <SafeImage
                src={featuredPlate.imageUrl}
                alt={featuredPlate.imageAlt}
                title={featuredPlate.title}
                loading="lazy"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8 text-white">
                <div className="max-w-xl">
                  <p className="text-xs font-mono-data text-white/80">
                    <span>{featuredPlate.courseTag}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{featuredPlate.location}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{featuredPlate.year}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-medium tracking-tight">
                    {featuredPlate.title}
                  </h3>
                  <p className="mt-2 hidden sm:block text-sm leading-relaxed text-white/85">
                    {featuredPlate.caption}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        )}

        {secondaryPlates.map((plate) => (
          <button
            key={plate.id}
            type="button"
            onClick={() => {
              setActivePlate(plate);
              onOpenPlateSound();
            }}
            aria-label={`Open full view: ${plate.title}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-left lg:col-span-4 transition-colors hover:border-[var(--accent)]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SafeImage
                src={plate.imageUrl}
                alt={plate.imageAlt}
                title={plate.title}
                loading="lazy"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-xs font-mono-data text-[var(--ink-muted)]">
                  <span>{plate.courseTag}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{plate.year}</span>
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {plate.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {plate.caption}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>{plate.location}</span>
                <span className="font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                  View
                </span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePlate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => {
            setActivePlate(null);
            onClosePlateSound();
          }}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="archive-lightbox-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-enter relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)]"
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <SafeImage
                src={activePlate.imageUrl}
                alt={activePlate.imageAlt}
                title={activePlate.title}
                loading="eager"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Close studio photograph"
                onClick={() => {
                  setActivePlate(null);
                  onClosePlateSound();
                }}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-black/55 text-white backdrop-blur-sm hover:bg-black/75 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2 p-6 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <p className="font-mono-data text-xs text-[var(--accent)]">
                  <span>{activePlate.courseTag}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activePlate.location}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activePlate.year}</span>
                </p>
                <h3
                  id="archive-lightbox-title"
                  className="mt-1 font-display text-2xl font-medium text-[var(--ink-primary)]"
                >
                  {activePlate.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activePlate.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActivePlate(null);
                  onClosePlateSound();
                }}
                className="self-start md:self-auto rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
