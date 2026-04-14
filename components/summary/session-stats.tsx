import { Trophy, Clock, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { SCORE_COLORS } from '@/lib/constants';
import type { InterviewSession, ScoreLabel } from '@/types';

function formatDuration(startedAt: string, completedAt?: string): string {
  const start = new Date(startedAt).getTime();
  const end = completedAt ? new Date(completedAt).getTime() : Date.now();
  const diffMs = end - start;
  const minutes = Math.floor(diffMs / 60000);
  const seconds = Math.floor((diffMs % 60000) / 1000);
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

interface SessionStatsProps {
  session: InterviewSession;
}

export function SessionStats({ session }: SessionStatsProps) {
  const entries = session.entries.filter((e) => e.feedback);
  const scores = entries.map((e) => e.feedback.overallScore);
  const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  const bestScore = scores.length > 0 ? Math.max(...scores) : 0;

  // Best category (highest avg score)
  const categoryScores: Record<string, number[]> = {};
  entries.forEach((e) => {
    const cat = e.question.category;
    if (!categoryScores[cat]) categoryScores[cat] = [];
    categoryScores[cat].push(e.feedback.overallScore);
  });
  const bestCategory = Object.entries(categoryScores).sort(
    ([, a], [, b]) =>
      b.reduce((x, y) => x + y, 0) / b.length - a.reduce((x, y) => x + y, 0) / a.length
  )[0]?.[0];

  const avgLabel: ScoreLabel =
    avgScore >= 9 ? 'Exceptional'
    : avgScore >= 7 ? 'Strong'
    : avgScore >= 5 ? 'Good'
    : avgScore >= 3 ? 'Needs Improvement'
    : 'Poor';

  const stats = [
    {
      icon: Trophy,
      label: 'Avg Score',
      value: avgScore.toFixed(1),
      sub: avgLabel,
      color: SCORE_COLORS[avgLabel],
    },
    {
      icon: Target,
      label: 'Questions',
      value: String(entries.length),
      sub: `${session.config.difficulty} · ${session.config.questionType.replace('-', ' ')}`,
      color: 'text-foreground',
    },
    {
      icon: TrendingUp,
      label: 'Best Score',
      value: String(bestScore),
      sub: 'out of 10',
      color: 'text-foreground',
    },
    {
      icon: Clock,
      label: 'Duration',
      value: formatDuration(session.startedAt, session.completedAt),
      sub: 'total session time',
      color: 'text-foreground',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(({ icon: Icon, label, value, sub, color }) => (
        <Card key={label}>
          <CardContent className="py-5 flex flex-col items-center text-center gap-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 mb-1">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className={`text-2xl font-extrabold tabular-nums ${color}`}>{value}</p>
            <p className="text-xs text-muted-foreground capitalize">{sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
