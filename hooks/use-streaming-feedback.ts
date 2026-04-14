'use client';

import { useState, useEffect, useRef } from 'react';
import type { AnalyzeAnswerRequest, QuestionFeedback, FeedbackStreamChunk } from '@/types';

export function useStreamingFeedback(
  request: AnalyzeAnswerRequest | null,
  questionId: string
) {
  const [feedback, setFeedback] = useState<QuestionFeedback | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (!request || requestedRef.current) return;
    requestedRef.current = true;

    const controller = new AbortController();
    abortRef.current = controller;
    let accumulated = '';

    setIsStreaming(true);
    setError(null);
    setFeedback(null);

    (async () => {
      try {
        const res = await fetch('/api/analyze-answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(request),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const errText = await res.text().catch(() => `HTTP ${res.status}`);
          throw new Error(errText || `HTTP ${res.status}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value, { stream: true });
          const lines = text.split('\n').filter((l) => l.startsWith('data: '));

          for (const line of lines) {
            let chunk: FeedbackStreamChunk;
            try {
              chunk = JSON.parse(line.slice(6));
            } catch {
              continue;
            }

            if (chunk.type === 'delta' && chunk.text) {
              accumulated += chunk.text;
            } else if (chunk.type === 'done') {
              try {
                const parsed = JSON.parse(accumulated) as Omit<QuestionFeedback, 'questionId' | 'generatedAt'>;
                setFeedback({
                  ...parsed,
                  questionId,
                  generatedAt: new Date().toISOString(),
                });
              } catch (parseErr) {
                throw new Error('Failed to parse feedback JSON: ' + String(parseErr));
              }
              setIsStreaming(false);
            } else if (chunk.type === 'error') {
              throw new Error(chunk.error ?? 'Stream error');
            }
          }
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsStreaming(false);
      }
    })();

    return () => {
      controller.abort();
    };
  }, [request, questionId]);

  return { feedback, isStreaming, error };
}
