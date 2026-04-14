'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';
import { Loader2, Send, StopCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { QuestionCard } from '@/components/interview/question-card';
import { AnswerInput } from '@/components/interview/answer-input';
import { SessionProgressBar } from '@/components/interview/progress-bar';
import {
  getActiveSession,
  saveQuestion,
  saveAnswer,
  advanceQuestion,
  completeSession,
} from '@/hooks/use-session';
import type {
  InterviewSession,
  GeneratedQuestion,
  AnswerMode,
  GenerateQuestionRequest,
  GenerateQuestionResponse,
} from '@/types';

// Fisher-Yates shuffle with index tracking so we can map back to original option
function shuffleWithIndices(options: string[]): { text: string; originalIndex: number }[] {
  const arr = options.map((text, i) => ({ text, originalIndex: i }));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function InterviewPage() {
  const router = useRouter();
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<{ text: string; originalIndex: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answerMode, setAnswerMode] = useState<AnswerMode>('free-form');
  const [freeFormText, setFreeFormText] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | null>(null); // shuffled index

  const loadSession = useCallback(() => {
    const s = getActiveSession();
    if (!s) {
      toast.error('No active session found');
      router.push('/setup');
      return null;
    }
    setSession(s);
    return s;
  }, [router]);

  const generateQuestion = useCallback(
    async (s: InterviewSession) => {
      setIsLoading(true);
      setQuestion(null);
      setFreeFormText('');
      setSelectedOption(null);
      setAnswerMode('free-form');

      try {
        const previousQuestions = s.entries
          .map((e) => e.question?.text)
          .filter(Boolean) as string[];

        const reqBody: GenerateQuestionRequest = {
          userProfile: s.userProfileSnapshot,
          questionType: s.config.questionType,
          difficulty: s.config.difficulty,
          jobDescription: s.config.jobDescription,
          previousQuestions,
        };

        const res = await fetch('/api/generate-question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reqBody),
        });

        const data: GenerateQuestionResponse & { error?: string } = await res.json();

        if (!res.ok || data.error) {
          throw new Error(data.error ?? 'Failed to generate question');
        }

        const q: GeneratedQuestion = {
          id: uuidv4(),
          text: data.question,
          category: data.category,
          questionType: s.config.questionType,
          difficulty: s.config.difficulty,
          multipleChoiceOptions: data.multipleChoiceOptions,
          tips: data.tips,
        };

        saveQuestion(s.id, q);
        setQuestion(q);
        setShuffledOptions(shuffleWithIndices(q.multipleChoiceOptions));
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to generate question');
        router.push('/setup');
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const s = loadSession();
    if (s) {
      // Check if we already have a question for this index (e.g., page refresh)
      const existingEntry = s.entries[s.currentQuestionIndex];
      if (existingEntry?.question) {
        const q = existingEntry.question;
        setQuestion(q);
        setShuffledOptions(shuffleWithIndices(q.multipleChoiceOptions));
        setIsLoading(false);
      } else {
        generateQuestion(s);
      }
    }
  }, [loadSession, generateQuestion]);

  function getAnswerText(): string {
    if (answerMode === 'free-form') return freeFormText.trim();
    if (selectedOption !== null) return shuffledOptions[selectedOption].text;
    return '';
  }

  function isAnswerProvided(): boolean {
    if (answerMode === 'free-form') return freeFormText.trim().length > 0;
    return selectedOption !== null;
  }

  async function handleSubmit() {
    if (!session || !question || !isAnswerProvided()) return;
    setIsSubmitting(true);

    const answerText = getAnswerText();
    const originalIndex =
      answerMode === 'multiple-choice' && selectedOption !== null
        ? shuffledOptions[selectedOption].originalIndex
        : undefined;

    const answer = {
      questionId: question.id,
      mode: answerMode,
      text: answerText,
      selectedOptionIndex: originalIndex,
      submittedAt: new Date().toISOString(),
    };

    saveAnswer(session.id, answer);
    const qIndex = session.currentQuestionIndex;
    router.push(`/feedback?qIndex=${qIndex}`);
  }

  function handleEndSession() {
    if (!session) return;
    if (!confirm('End this session? You can review all completed questions in the summary.')) return;

    const completed = session.entries.filter((e) => e.feedback).length;
    if (completed === 0) {
      toast.error('Complete at least one question before ending the session');
      return;
    }

    completeSession(session.id);
    router.push('/summary');
  }

  const completedCount = session?.entries.filter((e) => e.feedback).length ?? 0;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Progress */}
      <div className="mb-6">
        <SessionProgressBar completed={completedCount} total={completedCount + 1} />
      </div>

      {/* Question */}
      {isLoading ? (
        <div className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-16" />
          </div>
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-4/5" />
          <Skeleton className="h-6 w-3/5" />
        </div>
      ) : question ? (
        <QuestionCard
          question={question}
          questionNumber={completedCount + 1}
        />
      ) : null}

      {/* Answer input */}
      {!isLoading && question && (
        <>
          <Separator className="my-6" />
          <AnswerInput
            mode={answerMode}
            onModeChange={setAnswerMode}
            freeFormText={freeFormText}
            onFreeFormChange={setFreeFormText}
            selectedOption={selectedOption}
            onOptionSelect={setSelectedOption}
            options={shuffledOptions.map((o) => o.text)}
          />

          {/* Actions */}
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground"
              onClick={handleEndSession}
            >
              <StopCircle className="h-4 w-4" />
              End Session
            </Button>

            <Button
              onClick={handleSubmit}
              disabled={!isAnswerProvided() || isSubmitting}
              className="gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Answer
                  <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
