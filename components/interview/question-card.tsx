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
    <Card className="border-border/60">
      <CardHeader className="pb-4">
        {/* Metadata row */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Q{questionNumber}
          </Badge>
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
        <p className="mt-3 text-base font-medium leading-relaxed sm:text-lg">
          {question.text}
        </p>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Interviewer Tips */}
        <Collapsible open={tipsOpen} onOpenChange={setTipsOpen}>
          <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium">Interviewer Tips</span>
            <ChevronDown
              className={`ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                tipsOpen ? 'rotate-180' : ''
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-2 space-y-2 rounded-md border border-border/60 bg-muted/30 p-3">
              {question.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                  <span className="mt-0.5 shrink-0 font-semibold text-foreground/60">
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
