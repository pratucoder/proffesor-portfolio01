import { MentoringInquiry, ThemeMode } from '../types/faculty';

export const THEME_STORAGE_KEY = 'mk-portfolio-theme';
export const INQUIRIES_STORAGE_KEY = 'mk-portfolio-inquiries';

export interface AdvisingFormInput {
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  slotId: string;
  notes: string;
}

export interface AdvisingValidationErrors {
  name?: string;
  email?: string;
  affiliation?: string;
  slotId?: string;
  notes?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAdvisingForm(input: AdvisingFormInput): AdvisingValidationErrors {
  const errors: AdvisingValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.affiliation.trim()) {
    errors.affiliation = 'Please enter your branch, year, or institution.';
  }

  if (!input.slotId.trim()) {
    errors.slotId = 'Please select a mentoring slot.';
  }

  if (!input.notes.trim()) {
    errors.notes = 'Please briefly describe your question or topic.';
  } else if (input.notes.trim().length < 10) {
    errors.notes = 'Please provide at least 10 characters so Prof. Kulkarni can prepare.';
  }

  return errors;
}

export function createMentoringRecord(
  input: AdvisingFormInput,
  slotSummary: string,
  now: Date = new Date()
): MentoringInquiry {
  return {
    id: `mtg-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    affiliation: input.affiliation.trim(),
    topic: input.topic.trim(),
    slotId: input.slotId,
    slotSummary,
    notes: input.notes.trim(),
    submittedAt: now.toISOString(),
  };
}

export function resolveInitialTheme(rawValue: string | null | undefined): ThemeMode {
  return rawValue === 'dark' ? 'dark' : 'paper';
}
