import type { QuestionType, Difficulty, ScoreLabel } from '@/types';

export const QUESTION_TYPES: { value: QuestionType; label: string; description: string }[] = [
  {
    value: 'behavioral',
    label: 'Behavioral (STAR)',
    description: 'Tell me about a time when... — evaluated against the STAR framework',
  },
  {
    value: 'open-ended-case',
    label: 'Open-Ended Case',
    description: 'How would you approach... — realistic business scenario requiring structured analysis',
  },
  {
    value: 'situational',
    label: 'Situational Judgment',
    description: 'What would you do if... — hypothetical future scenarios',
  },
];

export const DIFFICULTIES: { value: Difficulty; label: string; description: string }[] = [
  {
    value: 'easy',
    label: 'Easy',
    description: 'Clear scenario, 1–2 competencies, explicit context',
  },
  {
    value: 'medium',
    label: 'Medium',
    description: 'Ambiguous elements, competing priorities, cross-functional challenges',
  },
  {
    value: 'hard',
    label: 'Hard',
    description: 'High-stakes, ethical dimensions, incomplete information',
  },
];

export const INDUSTRIES = [
  'Technology',
  'Finance & Banking',
  'Consulting',
  'Healthcare',
  'Marketing & Advertising',
  'Retail & E-commerce',
  'Manufacturing',
  'Education',
  'Government & Non-profit',
  'Real Estate',
  'Media & Entertainment',
  'Legal',
  'Energy & Utilities',
  'Logistics & Supply Chain',
  'Other',
];

export const SCORE_COLORS: Record<ScoreLabel, string> = {
  Exceptional: 'text-emerald-600 dark:text-emerald-400',
  Strong: 'text-blue-600 dark:text-blue-400',
  Good: 'text-sky-600 dark:text-sky-400',
  'Needs Improvement': 'text-amber-600 dark:text-amber-400',
  Poor: 'text-red-600 dark:text-red-400',
};

export const SCORE_BG_COLORS: Record<ScoreLabel, string> = {
  Exceptional: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
  Strong: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
  Good: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800',
  'Needs Improvement': 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800',
  Poor: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
};

export function scoreToLabel(score: number): ScoreLabel {
  if (score >= 9) return 'Exceptional';
  if (score >= 7) return 'Strong';
  if (score >= 5) return 'Good';
  if (score >= 3) return 'Needs Improvement';
  return 'Poor';
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  behavioral: 'Behavioral',
  'open-ended-case': 'Case',
  situational: 'Situational',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  hard: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
};

export const MAX_SESSIONS_HISTORY = 20;
export const MAX_SKILLS = 10;
export const MAX_CAREER_GOALS_LENGTH = 500;
export const MAX_ANSWER_LENGTH = 2000;
export const MAX_JD_LENGTH = 3000;
