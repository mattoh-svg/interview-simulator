import { Lightbulb, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { QUESTION_TYPE_LABELS, DIFFICULTY_COLORS, DIFFICULTY_LABELS } from '@/lib/constants';
import type { GeneratedQuestion } from '@/types';
import { useState } from 'react';

interface QuestionCardProps {
  question: GeneratedQuestion;
  questionNumber: number;
}

export function QuestionCard({ question, questionNumber }: QuestionCardProps) {
  const [tipsOpen, setTipsOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="pb-4">
        {/* Metadata row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            Q{questionNumber}
          </span>
          <Badge variant="secondary" className="text-xs">
            {QUESTION_TYPE_LABELS[question.questionType]}
          </Badge>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_COLORS[question.difficulty]}`}
          >
            {DIFFICULTY_LABELS[question.difficulty]}
          </span>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            {question.category}
          </Badge>
        </div>

        {/* Question text */}
        <p className="mt-3 text-base font-semibold leading-relaxed sm:text-lg">
          {question.text}
        </p>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Interviewer Tips */}
        <Collapsible open={tipsOpen} onOpenChange={setTipsOpen}>
          <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-xl bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <Lightbulb className="h-3.5 w-3.5 shrink-0 text-primary/70" />
            <span className="font-semibold">Interviewer Tips</span>
            <ChevronDown
              className={`ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                tipsOpen ? 'rotate-180' : ''
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-2 space-y-2 rounded-xl bg-muted/40 p-3">
              {question.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                  <span className="mt-0.5 shrink-0 font-bold text-primary/60">
                    {i + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
