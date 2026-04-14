import { CheckCircle2 } from 'lucide-react';

interface StrengthsListProps {
  strengths: string[];
}

export function StrengthsList({ strengths }: StrengthsListProps) {
  if (strengths.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
        What You Did Well
      </h3>
      <ul className="space-y-2">
        {strengths.map((strength, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 px-3 py-2.5"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm text-emerald-900 dark:text-emerald-100">{strength}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
