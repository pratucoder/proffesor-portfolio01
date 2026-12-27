export type ThemeMode = 'paper' | 'dark';

export type OrbitMode = 'all' | 'dial' | 'pulse' | 'orbits' | 'sweep';

export interface FacultyMetric {
  label: string;
  numeric: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface FacultyProfile {
  name: string;
  fullTitle: string;
  role: string;
  department: string;
  institution: string;
  shortInstitution: string;
  campusLocation: string;
  office: string;
  cabinShort: string;
  email: string;
  portraitUrl: string;
  portraitAlt: string;
  headline: string;
  bio: string;
  metrics: FacultyMetric[];
}

export interface AppointmentTab {
  id: 'role' | 'duties' | 'department';
  label: string;
  heading: string;
  summary: string;
  details: { label: string; value: string }[];
}

export interface CoreCourse {
  id: string;
  code: string;
  name: string;
  semester: string;
  clarityPercent: number;
  passRate: string;
  batchesTaught: number;
  toneHz: number;
  highlightMetric: string;
  approach: string;
  focusAreas: string[];
}

export interface ArchivePlate {
  id: string;
  title: string;
  courseTag: string;
  year: string;
  location: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface FacultyHonor {
  id: string;
  index: string;
  year: string;
  title: string;
  category: string;
  issuer: string;
  metricLabel: string;
  summary: string;
  details: { label: string; value: string }[];
  icon: 'award' | 'badge' | 'graduation' | 'book';
}

export interface MentoringSlot {
  id: string;
  day: string;
  dateLabel: string;
  time: string;
  format: 'In-Person · Block C' | 'Online Video';
}

export interface MentoringInquiry {
  id: string;
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  slotId: string;
  slotSummary: string;
  notes: string;
  submittedAt: string;
}
