'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { PenLine, ListChecks } from 'lucide-react';
import { MAX_ANSWER_LENGTH } from '@/lib/constants';
import type { AnswerMode } from '@/types';

interface AnswerInputProps {
  mode: AnswerMode;
  onModeChange: (mode: AnswerMode) => void;
  freeFormText: string;
  onFreeFormChange: (text: string) => void;
  selectedOption: number | null;
  onOptionSelect: (index: number) => void;
  options: string[];
}

export function AnswerInput({
  mode,
  onModeChange,
  freeFormText,
  onFreeFormChange,
  selectedOption,
  onOptionSelect,
  options,
}: AnswerInputProps) {
  return (
    <Tabs
      value={mode}
      onValueChange={(v) => onModeChange(v as AnswerMode)}
      className="w-full"
    >
      <TabsList className="w-full">
        <TabsTrigger value="free-form" className="flex-1 gap-2 text-xs sm:text-sm">
          <PenLine className="h-3.5 w-3.5" />
          Free-Form Answer
        </TabsTrigger>
        <TabsTrigger value="multiple-choice" className="flex-1 gap-2 text-xs sm:text-sm">
          <ListChecks className="h-3.5 w-3.5" />
          Multiple Choice
        </TabsTrigger>
      </TabsList>

      {/* Free-form */}
      <TabsContent value="free-form" className="mt-4">
        <div className="space-y-2">
          <Label htmlFor="free-form-answer" className="text-sm text-muted-foreground">
            Write your answer below. For behavioral questions, try using the STAR structure.
          </Label>
          <Textarea
            id="free-form-answer"
            placeholder="Type your answer here..."
            rows={8}
            maxLength={MAX_ANSWER_LENGTH}
            value={freeFormText}
            onChange={(e) => onFreeFormChange(e.target.value)}
            className="resize-none"
          />
          <p className="text-right text-xs text-muted-foreground">
            {freeFormText.length}/{MAX_ANSWER_LENGTH}
          </p>
        </div>
      </TabsContent>

      {/* Multiple choice */}
      <TabsContent value="multiple-choice" className="mt-4">
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">
            Select the best response:
          </Label>
          <RadioGroup
            value={selectedOption !== null ? String(selectedOption) : ''}
            onValueChange={(v) => onOptionSelect(parseInt(v, 10))}
            className="space-y-3"
          >
            {options.map((option, i) => {
              const letter = String.fromCharCode(65 + i); // A, B, C, D
              const isSelected = selectedOption === i;
              return (
                <label
                  key={i}
                  htmlFor={`option-${i}`}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-border/70 hover:bg-muted/50'
                  }`}
                >
                  <RadioGroupItem value={String(i)} id={`option-${i}`} className="mt-0.5 shrink-0" />
                  <div className="flex gap-2">
                    <span className="shrink-0 text-sm font-semibold text-muted-foreground">
                      {letter}.
                    </span>
                    <p className="text-sm leading-relaxed">{option}</p>
                  </div>
                </label>
              );
            })}
          </RadioGroup>
        </div>
      </TabsContent>
    </Tabs>
  );
}
