'use client';

import { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface SampleAnswerProps {
  sampleAnswer: string;
}

export function SampleAnswer({ sampleAnswer }: SampleAnswerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-left transition-colors hover:bg-muted/50">
        <BookOpen className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="flex-1 text-sm font-medium">
          {open ? 'Hide Model Answer' : 'Reveal Model Answer'}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-2 rounded-lg border border-border/60 bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Example strong answer
          </p>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{sampleAnswer}</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
