import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { CORE_COURSES } from '../data/facultyData';
import { playCourseTone } from '../utils/audioChimes';
import { computeArcDashoffset } from '../utils/portfolioMath';

interface CourseMasterySectionProps {
  soundEnabled: boolean;
  onTriggerPulseFeedback: () => void;
}

const GAUGE_RADIUS = 74;
const GAUGE_CIRC = 2 * Math.PI * GAUGE_RADIUS;

export function CourseMasterySection({
  soundEnabled,
  onTriggerPulseFeedback,
}: CourseMasterySectionProps) {
  const [selectedId, setSelectedId] = useState(CORE_COURSES[0].id);
  const active = CORE_COURSES.find((c) => c.id === selectedId) ?? CORE_COURSES[0];

  const dashOffset = computeArcDashoffset(active.clarityPercent, GAUGE_RADIUS);

  const handleSelect = (id: string, toneHz: number) => {
    setSelectedId(id);
    if (soundEnabled) {
      playCourseTone(toneHz, true);
      onTriggerPulseFeedback();
    }
  };

  return (
    <section
      id="courses"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--surface)]/55"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              02. Core Courses
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl md:text-4xl font-medium tracking-tight text-[var(--ink-primary)]">
              Computing Foundations Taught With Clarity
            </h2>
          </div>

          <p className="text-sm text-[var(--ink-muted)] max-w-xs">
            Select a course card to animate its clarity gauge and hear its chime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* 2x2 interactive course selector cards */}
          <div
            role="tablist"
            aria-label="Choose core course"
            className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {CORE_COURSES.map((course, idx) => {
              const isSelected = course.id === active.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(course.id, course.toneHz)}
                  className={`sheen-card group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--surface)] -translate-y-0.5'
                      : 'border-[var(--border-hairline)] bg-[var(--canvas)]/70 hover:border-[var(--accent)]/60 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-data text-[var(--accent)] font-medium">
                      0{idx + 1} · {course.code}
                    </span>
                    <Volume2
                      className={`h-3.5 w-3.5 transition-opacity ${
                        isSelected
                          ? 'text-[var(--accent)] opacity-100'
                          : 'text-[var(--ink-muted)] opacity-0 group-hover:opacity-70'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-medium text-[var(--ink-primary)]">
                    {course.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {course.semester}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
                    <span className="text-[var(--ink-secondary)]">Pass Rate</span>
                    <span className="font-mono-data font-semibold text-[var(--accent)]">
                      {course.passRate}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated radial SVG Clarity Index gauge & spotlight */}
          <div className="lg:col-span-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 180 180"
                  aria-label={`${active.name} clarity index ${active.clarityPercent} percent`}
                  className="h-full w-full -rotate-90"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={GAUGE_CIRC}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="58"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                    className="animate-orbit-slow"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-3xl font-medium tabular-nums text-[var(--ink-primary)]">
                    {active.clarityPercent}%
                  </span>
                  <span className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                    Clarity Index
                  </span>
                </div>
              </div>

              <div key={active.id} className="flex-1 text-center sm:text-left animate-panel-enter">
                <p className="font-mono-data text-xs text-[var(--accent)]">
                  {active.highlightMetric}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-[var(--ink-primary)]">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {active.approach}
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-3">
              {active.focusAreas.map((topic) => (
                <div
                  key={topic}
                  className="rounded-lg bg-[var(--canvas)]/75 px-3 py-2 text-xs text-[var(--ink-primary)] text-center sm:text-left"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
