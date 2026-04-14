'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SCORE_COLORS, DIFFICULTY_COLORS, DIFFICULTY_LABELS, QUESTION_TYPE_LABELS } from '@/lib/constants';
import { StrengthsList } from '@/components/feedback/strengths-list';
import { ImprovementsList } from '@/components/feedback/improvements-list';
import type { SessionEntry } from '@/types';

interface QAPairCardProps {
  entry: SessionEntry;
  index: number;
}

export function QAPairCard({ entry, index }: QAPairCardProps) {
  const [open, setOpen] = useState(false);
  const { question, answer, feedback } = entry;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full items-start gap-3 rounded-lg border border-border/60 bg-card p-4 text-left transition-colors hover:bg-muted/30">
        {/* Score badge */}
        <div className="shrink-0 flex flex-col items-center gap-0.5 min-w-[40px]">
          <span className={`text-xl font-bold ${SCORE_COLORS[feedback.scoreLabel]}`}>
            {feedback.overallScore}
          </span>
          <span className="text-xs text-muted-foreground">/10</span>
        </div>

        <Separator orientation="vertical" className="h-auto self-stretch mx-1" />

        {/* Question info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            <Badge variant="outline" className="text-xs shrink-0">Q{index + 1}</Badge>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium shrink-0 ${DIFFICULTY_COLORS[question.difficulty]}`}
            >
              {DIFFICULTY_LABELS[question.difficulty]}
            </span>
            <Badge variant="secondary" className="text-xs shrink-0">
              {question.category}
            </Badge>
          </div>
          <p className="text-sm font-medium line-clamp-2">{question.text}</p>
          <p className="mt-1 text-xs text-muted-foreground truncate">
            Mode: {answer.mode === 'multiple-choice' ? 'Multiple Choice' : 'Free Form'} ·{' '}
            {feedback.scoreLabel}
          </p>
        </div>

        <ChevronDown
          className={`shrink-0 h-4 w-4 text-muted-foreground transition-transform duration-200 mt-1 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className="mt-1 rounded-lg border border-border/60 border-t-0 rounded-t-none bg-muted/10 p-4 space-y-4">
          {/* Answer */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
              Your Answer
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">{answer.text}</p>
          </div>

          <Separator />

          {/* Feedback */}
          <StrengthsList strengths={feedback.strengths} />
          <ImprovementsList improvements={feedback.improvements} />

          {feedback.detailedFeedback && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                Coach&apos;s Notes
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feedback.detailedFeedback}
              </p>
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
