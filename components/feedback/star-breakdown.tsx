import { CheckCircle2, XCircle, ChevronDown } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import type { STARAnalysis } from '@/types';
import { useState } from 'react';

interface StarBreakdownProps {
  analysis: STARAnalysis;
}

const STAR_COMPONENTS = [
  { key: 'situation' as const, label: 'Situation', description: 'Context setting' },
  { key: 'task' as const, label: 'Task', description: 'Your role/responsibility' },
  { key: 'action' as const, label: 'Action', description: 'Steps you personally took' },
  { key: 'result' as const, label: 'Result', description: 'Measurable impact' },
];

export function StarBreakdown({ analysis }: StarBreakdownProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  function toggle(key: string) {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold">STAR Framework Analysis</h3>
      <div className="divide-y divide-border/60 rounded-lg border border-border/60 overflow-hidden">
        {STAR_COMPONENTS.map(({ key, label, description }) => {
          const component = analysis[key];
          const isOpen = openItems.has(key);
          const qualityPercent = (component.quality / 10) * 100;

          return (
            <Collapsible
              key={key}
              open={isOpen}
              onOpenChange={() => toggle(key)}
            >
              <CollapsibleTrigger className="flex w-full items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors text-left">
                {/* Present indicator */}
                {component.present ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                )}

                {/* Label + description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{label}</span>
                    <span className="text-xs text-muted-foreground">{description}</span>
                  </div>
                  {/* Quality bar */}
                  <div className="mt-1.5 flex items-center gap-2">
                    <Progress value={qualityPercent} className="h-1.5 flex-1" />
                    <span className="shrink-0 text-xs text-muted-foreground w-8 text-right">
                      {component.quality}/10
                    </span>
                  </div>
                </div>

                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </CollapsibleTrigger>

              <CollapsibleContent>
                <p className="px-4 pb-3 pt-0 text-xs text-muted-foreground bg-muted/20 border-t border-border/40">
                  {component.feedback}
                </p>
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </div>
    </div>
  );
}
