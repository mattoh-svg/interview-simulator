import { TrendingUp } from 'lucide-react';

interface ImprovementsListProps {
  improvements: string[];
}

export function ImprovementsList({ improvements }: ImprovementsListProps) {
  if (improvements.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-amber-700 dark:text-amber-400">
        Areas for Improvement
      </h3>
      <ul className="space-y-2">
        {improvements.map((improvement, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 px-3 py-2.5"
          >
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <p className="text-sm text-amber-900 dark:text-amber-100">{improvement}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
