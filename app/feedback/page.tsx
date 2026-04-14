'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowRight, Flag, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { ScoreDisplay } from '@/components/feedback/score-display';
import { StarBreakdown } from '@/components/feedback/star-breakdown';
import { StrengthsList } from '@/components/feedback/strengths-list';
import { ImprovementsList } from '@/components/feedback/improvements-list';
import { SampleAnswer } from '@/components/feedback/sample-answer';
import { useStreamingFeedback } from '@/hooks/use-streaming-feedback';
import {
  getSession,
  saveFeedback,
  advanceQuestion,
  completeSession,
} from '@/hooks/use-session';
import type {
  InterviewSession,
  AnalyzeAnswerRequest,
  QuestionFeedback,
} from '@/types';

function FeedbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const qIndex = parseInt(searchParams.get('qIndex') ?? '0', 10);

  const [session, setSession] = useState<InterviewSession | null>(null);
  const [feedbackReq, setFeedbackReq] = useState<AnalyzeAnswerRequest | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<QuestionFeedback | null>(null);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      toast.error('Session not found');
      router.push('/setup');
      return;
    }
    setSession(s);

    const entry = s.entries[qIndex] as Partial<{ question: typeof s.entries[0]['question']; answer: typeof s.entries[0]['answer']; feedback: typeof s.entries[0]['feedback'] }>;

    // If feedback already exists (e.g., page refresh), show it directly
    if (entry?.feedback) {
      setSavedFeedback(entry.feedback);
      return;
    }

    if (!entry?.question || !entry?.answer) {
      toast.error('Question or answer not found');
      router.push('/interview');
      return;
    }

    setFeedbackReq({
      question: entry.question,
      answer: entry.answer,
      questionType: s.config.questionType,
      userProfile: s.userProfileSnapshot,
    });
  }, [qIndex, router]);

  const questionId = session?.entries[qIndex]?.question?.id ?? '';
  const { feedback: streamedFeedback, isStreaming, error } = useStreamingFeedback(
    savedFeedback ? null : feedbackReq,
    questionId
  );

  // Save feedback when streaming completes
  useEffect(() => {
    if (streamedFeedback && session && !savedFeedback) {
      saveFeedback(session.id, qIndex, streamedFeedback);
      setSavedFeedback(streamedFeedback);
    }
  }, [streamedFeedback, session, qIndex, savedFeedback]);

  const activeFeedback = savedFeedback ?? streamedFeedback;
  const showSkeleton = isStreaming || (!activeFeedback && !error && feedbackReq !== null);

  function handleNextQuestion() {
    if (!session) return;
    advanceQuestion(session.id);
    router.push('/interview');
  }

  function handleEndSession() {
    if (!session) return;
    completeSession(session.id);
    router.push('/summary');
  }

  const entry = session?.entries[qIndex];
  const question = (entry as Partial<typeof entry>)?.question;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Your Feedback</h1>
        {question && (
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {question.text}
          </p>
        )}
      </div>

      {/* Error state */}
      {error && (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardContent className="py-4">
            <p className="text-sm text-destructive">
              Failed to generate feedback: {error}
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => router.push('/interview')}
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Loading state */}
      {showSkeleton && !error && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing your answer...
          </div>
          {/* Score skeleton */}
          <Skeleton className="h-24 w-full rounded-xl" />
          {/* Lists skeleton */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      )}

      {/* Feedback content */}
      {activeFeedback && (
        <div className="space-y-6">
          {/* Score */}
          <ScoreDisplay
            score={activeFeedback.overallScore}
            label={activeFeedback.scoreLabel}
          />

          {/* STAR (behavioral only) */}
          {activeFeedback.starAnalysis && (
            <StarBreakdown analysis={activeFeedback.starAnalysis} />
          )}

          {/* Strengths */}
          <StrengthsList strengths={activeFeedback.strengths} />

          {/* Improvements */}
          <ImprovementsList improvements={activeFeedback.improvements} />

          {/* Detailed coaching */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Coach's Notes</h3>
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                {activeFeedback.detailedFeedback}
              </p>
            </div>
          </div>

          {/* Sample answer */}
          <SampleAnswer sampleAnswer={activeFeedback.sampleAnswer} />

          <Separator />

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground"
              onClick={handleEndSession}
            >
              <Flag className="h-4 w-4" />
              End Session
            </Button>

            <Button onClick={handleNextQuestion} className="gap-2">
              Next Question
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FeedbackPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    }>
      <FeedbackContent />
    </Suspense>
  );
}
