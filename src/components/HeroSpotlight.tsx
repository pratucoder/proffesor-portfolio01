import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { FACULTY_PROFILE } from '../data/facultyData';
import { useAnimatedCounter } from '../hooks/useReveal';
import { OrbitMode } from '../types/faculty';
import { getOrbitLayerFlags } from '../utils/portfolioMath';
import { SafeImage } from './SafeImage';

interface HeroSpotlightProps {
  onOpenOfficeHours: () => void;
  onUiClick: () => void;
}

function MetricStat({
  label,
  numeric,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  label: string;
  numeric: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const display = useAnimatedCounter(numeric, 900, decimals);
  return (
    <div>
      <p className="font-display tabular-nums text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-1 text-xs md:text-sm text-[var(--ink-muted)]">{label}</p>
    </div>
  );
}

const DEGREE_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

const ORBIT_MODES: { id: OrbitMode; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dial', label: 'Dial' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'orbits', label: 'Orbits' },
  { id: 'sweep', label: 'Sweep' },
];

export function HeroSpotlight({
  onOpenOfficeHours,
  onUiClick,
}: HeroSpotlightProps) {
  const [orbitMode, setOrbitMode] = useState<OrbitMode>('all');
  const { showDial, showPulse, showOrbits, showSweep } = getOrbitLayerFlags(orbitMode);

  return (
    <section
      id="top"
      className="mx-auto max-w-[1240px] px-6 pt-8 pb-8 md:px-10 md:pt-11 md:pb-10"
    >
      {/* Split-screen editorial hero */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Circular Portrait Stage First (left on desktop, top on mobile) */}
        <div className="flex flex-col items-center justify-center lg:col-span-5 animate-hero-enter">
          <div
            className="portrait-stage relative flex h-[320px] w-[320px] sm:h-[388px] sm:w-[388px] items-center justify-center"
            data-orbit-mode={orbitMode}
          >
            {showPulse && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/45 animate-pulse-ring" />
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/35 animate-pulse-ring-delay-1" />
                <span className="absolute h-[290px] w-[290px] sm:h-[346px] sm:w-[346px] rounded-full border border-[var(--accent)]/25 animate-pulse-ring-delay-2" />
              </div>
            )}

            {(showSweep || showPulse) && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[258px] w-[258px] sm:h-[306px] sm:w-[306px] rounded-[54%_46%_48%_52%/48%_54%_46%_52%] border border-[var(--accent)]/35 animate-morph-ring"
              />
            )}

            <svg
              viewBox="0 0 420 420"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full text-[var(--border-hairline)] overflow-visible"
            >
              {showDial && (
                <g className="animate-orbit-slow">
                  <circle
                    cx="210"
                    cy="210"
                    r="192"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 8"
                  />
                  {DEGREE_TICKS.map((deg) => {
                    const isMajor = deg % 90 === 0;
                    const isMid = deg % 30 === 0 && !isMajor;
                    const rad = (deg * Math.PI) / 180;
                    const r1 = isMajor ? 174 : isMid ? 179 : 184;
                    const r2 = 192;
                    return (
                      <line
                        key={deg}
                        x1={210 + r1 * Math.cos(rad)}
                        y1={210 + r1 * Math.sin(rad)}
                        x2={210 + r2 * Math.cos(rad)}
                        y2={210 + r2 * Math.sin(rad)}
                        stroke={isMajor ? 'var(--accent)' : 'currentColor'}
                        strokeWidth={isMajor ? 2 : 1}
                        strokeOpacity={isMajor ? 0.9 : isMid ? 0.75 : 0.45}
                      />
                    );
                  })}
                </g>
              )}

              {showDial && (
                <g className="animate-orbit-reverse">
                  <circle
                    cx="210"
                    cy="210"
                    r="164"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.4"
                    strokeWidth="1.4"
                    strokeDasharray="76 140 38 96 18 82"
                    strokeLinecap="round"
                  />
                  <circle cx="210" cy="46" r="3.5" fill="var(--accent)" />
                  <circle
                    cx="374"
                    cy="210"
                    r="2.8"
                    fill="var(--surface)"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                  />
                  <circle cx="210" cy="374" r="3.5" fill="var(--accent)" fillOpacity="0.7" />
                </g>
              )}

              {showSweep && (
                <g className="animate-orbit-sweep">
                  <circle
                    cx="210"
                    cy="210"
                    r="150"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeDasharray="135 810"
                    strokeOpacity="0.88"
                  />
                </g>
              )}

              {showOrbits && (
                <>
                  <g transform="rotate(-22 210 210)">
                    <ellipse
                      cx="210"
                      cy="210"
                      rx="188"
                      ry="136"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.24"
                      strokeWidth="1.1"
                      strokeDasharray="4 6"
                    />
                  </g>

                  <g transform="rotate(26 210 210)">
                    <ellipse
                      cx="210"
                      cy="210"
                      rx="186"
                      ry="128"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                  </g>

                  <g className="animate-orbit-fast">
                    <circle cx="210" cy="30" r="5" fill="var(--accent)" />
                    <circle
                      cx="210"
                      cy="30"
                      r="9.5"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <circle
                      cx="382"
                      cy="262"
                      r="3.2"
                      fill="var(--surface)"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                    />
                  </g>

                  <g className="animate-orbit-reverse">
                    <circle
                      cx="56"
                      cy="128"
                      r="4"
                      fill="var(--accent)"
                      className="animate-particle-twinkle"
                    />
                    <circle
                      cx="346"
                      cy="332"
                      r="3.2"
                      fill="var(--ink-primary)"
                      fillOpacity="0.65"
                      className="animate-particle-twinkle"
                    />
                  </g>
                </>
              )}
            </svg>

            {/* Subtle floating credential callouts on sm+ screens */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/95 px-3 py-2 text-xs text-[var(--ink-primary)] backdrop-blur-sm absolute left-0 top-11 animate-badge-float-a z-10"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
              <span className="font-medium whitespace-nowrap">
                {FACULTY_PROFILE.shortInstitution}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/95 px-3 py-2 text-xs text-[var(--ink-primary)] backdrop-blur-sm absolute right-0 bottom-12 animate-badge-float-b z-10"
            >
              <Award className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
              <span className="font-medium whitespace-nowrap">SWAYAM Gold</span>
            </div>

            {/* Circular portrait scaled slightly inside mask so outer white vignette vanishes cleanly */}
            <figure className="relative h-[228px] w-[228px] sm:h-[268px] sm:w-[268px] overflow-hidden rounded-full border-2 border-[var(--border-hairline)] bg-[var(--surface)] ring-8 ring-[var(--surface)]/75 animate-float-gentle transition-transform duration-500 hover:scale-[1.03]">
              <SafeImage
                src={FACULTY_PROFILE.portraitUrl}
                alt={FACULTY_PROFILE.portraitAlt}
                title={FACULTY_PROFILE.fullTitle}
                loading="eager"
                className="h-full w-full rounded-full"
                imgClassName="h-full w-full object-cover object-center scale-[1.14]"
              />
            </figure>
          </div>

          <div className="mt-1 text-center">
            <p className="font-display text-base font-medium text-[var(--ink-primary)]">
              {FACULTY_PROFILE.fullTitle}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              <span>Associate Professor</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{FACULTY_PROFILE.cabinShort}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{FACULTY_PROFILE.shortInstitution}</span>
            </p>

            <div
              role="tablist"
              aria-label="Choose circular portrait animation style"
              className="mt-2.5 inline-flex items-center gap-3 text-xs"
            >
              <span className="text-[var(--ink-muted)] hidden sm:inline">Orbit:</span>
              {ORBIT_MODES.map((mode) => {
                const isActive = orbitMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setOrbitMode(mode.id);
                      onUiClick();
                    }}
                    className={`cursor-pointer pb-0.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'font-semibold text-[var(--accent)] border-b border-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border-b border-transparent'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Remaining Editorial Intro & CTAs (right on desktop, below on mobile) */}
        <div className="flex flex-col justify-between lg:col-span-7 animate-hero-enter-delayed text-center lg:text-left items-center lg:items-start">
          <div>
            <p className="text-sm font-medium text-[var(--accent)] mb-3">
              {FACULTY_PROFILE.role}
            </p>
            <h1 className="font-display text-balance text-[clamp(2.35rem,4.3vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
              {FACULTY_PROFILE.headline}
            </h1>
            <p className="mt-5 max-w-[56ch] text-base leading-[1.68] text-[var(--ink-secondary)] mx-auto lg:mx-0">
              {FACULTY_PROFILE.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <a
              href="#appointment"
              onClick={onUiClick}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>View Role &amp; Courses</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] underline underline-offset-4 decoration-[var(--border-hairline)] hover:decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span>Schedule Mentoring</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width 4-column animated KPI strip below hero split */}
      <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[var(--border-hairline)] py-5 md:grid-cols-4">
        {FACULTY_PROFILE.metrics.map((metric) => (
          <MetricStat
            key={metric.label}
            label={metric.label}
            numeric={metric.numeric}
            prefix={metric.prefix}
            suffix={metric.suffix}
            decimals={metric.decimals}
          />
        ))}
      </div>
    </section>
  );
}
