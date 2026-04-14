'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { RotateCcw, User, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { SessionStats } from '@/components/summary/session-stats';
import { QAPairCard } from '@/components/summary/qa-pair-card';
import { getSession } from '@/hooks/use-session';
import type { InterviewSession } from '@/types';

export default function SummaryPage() {
  const router = useRouter();
  const [session, setSession] = useState<InterviewSession | null>(null);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      toast.error('No session found');
      router.push('/setup');
      return;
    }
    if (s.status !== 'completed') {
      // If they navigated here while still active, complete it
      setSession({ ...s, status: 'completed' });
      return;
    }
    setSession(s);
  }, [router]);

  const completedEntries = session?.entries.filter((e) => e.feedback) ?? [];

  if (!session) return null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Trophy className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Session Complete</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s a summary of your performance across {completedEntries.length} question
            {completedEntries.length !== 1 ? 's' : ''}.
          </p>
        </div>
      </div>

      {/* Stats */}
      {completedEntries.length > 0 && (
        <div className="mb-8">
          <SessionStats session={{ ...session, entries: completedEntries }} />
        </div>
      )}

      {/* Q&A list */}
      {completedEntries.length > 0 ? (
        <>
          <h2 className="mb-4 text-base font-semibold">Question Review</h2>
          <ScrollArea className="max-h-[60vh]">
            <div className="space-y-3 pr-1">
              {completedEntries.map((entry, i) => (
                <QAPairCard key={entry.question.id} entry={entry} index={i} />
              ))}
            </div>
          </ScrollArea>
        </>
      ) : (
        <div className="rounded-lg border border-border/60 bg-muted/30 p-8 text-center">
          <p className="text-muted-foreground">No completed questions in this session.</p>
        </div>
      )}

      <Separator className="my-8" />

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={() => router.push('/setup')}
          className="flex-1 gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Practice Again
        </Button>
        <Button
          variant="outline"
          onClick={() => router.push('/profile')}
          className="flex-1 gap-2"
        >
          <User className="h-4 w-4" />
          Edit Profile
        </Button>
      </div>
    </div>
  );
}
