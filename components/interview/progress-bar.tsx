import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  completed: number;
  total: number;
}

export function SessionProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Session Progress</span>
        <span>
          {completed} question{completed !== 1 ? 's' : ''} completed
        </span>
      </div>
      <Progress value={percentage} className="h-1.5" />
    </div>
  );
}
