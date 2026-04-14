import type { ScoreLabel } from '@/types';

interface ScoreDisplayProps {
  score: number;
  label: ScoreLabel;
}

const RING_COLORS: Record<ScoreLabel, string> = {
  Exceptional: '#F05430',  // brand orange
  Strong:      '#3b82f6',
  Good:        '#0ea5e9',
  'Needs Improvement': '#f59e0b',
  Poor:        '#ef4444',
};

const LABEL_COLORS: Record<ScoreLabel, string> = {
  Exceptional:        'text-primary',
  Strong:             'text-blue-600 dark:text-blue-400',
  Good:               'text-sky-600 dark:text-sky-400',
  'Needs Improvement':'text-amber-600 dark:text-amber-400',
  Poor:               'text-red-600 dark:text-red-400',
};

const CARD_COLORS: Record<ScoreLabel, string> = {
  Exceptional:        'bg-primary/8 border-primary/20',
  Strong:             'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
  Good:               'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800',
  'Needs Improvement':'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800',
  Poor:               'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
};

const DESCRIPTIONS: Record<ScoreLabel, string> = {
  Exceptional:        'Outstanding — memorable, specific, and well-structured.',
  Strong:             'Solid answer with clear structure and concrete examples.',
  Good:               'Covers the basics but could use more specificity.',
  'Needs Improvement':'Key elements missing — review the model answer below.',
  Poor:               'Significant gaps — study the model answer carefully.',
};

export function ScoreDisplay({ score, label }: ScoreDisplayProps) {
  const radius = 38;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;
  const ringColor = RING_COLORS[label];

  return (
    <div className={`flex items-center gap-5 rounded-2xl border p-5 ${CARD_COLORS[label]}`}>
      {/* SVG Ring */}
      <div className="relative shrink-0">
        <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
          {/* Track */}
          <circle
            cx="48" cy="48" r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-black/8 dark:text-white/10"
          />
          {/* Progress */}
          <circle
            cx="48" cy="48" r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${progress} ${circumference}`}
            style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold leading-none tabular-nums">{score}</span>
          <span className="text-[10px] font-medium text-muted-foreground leading-none mt-0.5">/10</span>
        </div>
      </div>

      {/* Label + description */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Overall Score
        </p>
        <p className={`mt-0.5 text-xl font-extrabold ${LABEL_COLORS[label]}`}>{label}</p>
        <p className="mt-1.5 text-sm text-muted-foreground max-w-xs">
          {DESCRIPTIONS[label]}
        </p>
      </div>
    </div>
  );
}
