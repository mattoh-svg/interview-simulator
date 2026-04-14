import { SCORE_COLORS, SCORE_BG_COLORS } from '@/lib/constants';
import type { ScoreLabel } from '@/types';

interface ScoreDisplayProps {
  score: number;
  label: ScoreLabel;
}

const SCORE_RING_COLORS: Record<ScoreLabel, string> = {
  Exceptional: '#10b981',
  Strong: '#3b82f6',
  Good: '#0ea5e9',
  'Needs Improvement': '#f59e0b',
  Poor: '#ef4444',
};

export function ScoreDisplay({ score, label }: ScoreDisplayProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;
  const strokeColor = SCORE_RING_COLORS[label];

  return (
    <div
      className={`flex items-center gap-4 rounded-xl border p-4 ${SCORE_BG_COLORS[label]}`}
    >
      {/* SVG Ring */}
      <div className="relative shrink-0">
        <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
          {/* Track */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-border"
          />
          {/* Progress */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${progress} ${circumference}`}
            style={{ transition: 'stroke-dasharray 0.8s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold leading-none">{score}</span>
          <span className="text-xs text-muted-foreground leading-none">/10</span>
        </div>
      </div>

      {/* Label */}
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
          Overall Score
        </p>
        <p className={`text-lg font-bold ${SCORE_COLORS[label]}`}>{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {label === 'Exceptional' && 'Outstanding — memorable and well-structured answer'}
          {label === 'Strong' && 'Solid answer with clear structure and examples'}
          {label === 'Good' && 'Covers the basics but could be more specific'}
          {label === 'Needs Improvement' && 'Key elements missing — review the model answer'}
          {label === 'Poor' && 'Significant gaps — study the model answer carefully'}
        </p>
      </div>
    </div>
  );
}
