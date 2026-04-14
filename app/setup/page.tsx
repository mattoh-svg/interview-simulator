'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowRight, Loader2, Link2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getProfile } from '@/hooks/use-profile';
import { initSession } from '@/hooks/use-session';
import { QUESTION_TYPES, DIFFICULTIES, MAX_JD_LENGTH } from '@/lib/constants';
import type { SessionConfig, QuestionType, Difficulty, UserProfile } from '@/types';

export default function SetupPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [questionType, setQuestionType] = useState<QuestionType>('behavioral');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [jdText, setJdText] = useState('');
  const [jdUrl, setJdUrl] = useState('');
  const [jdTab, setJdTab] = useState<'text' | 'url'>('text');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);

  useEffect(() => {
    const p = getProfile();
    if (!p) {
      toast.error('Please set up your profile first');
      router.push('/profile');
      return;
    }
    setProfile(p);
  }, [router]);

  async function handleFetchUrl() {
    if (!jdUrl.trim()) return;
    setIsFetchingUrl(true);
    try {
      const res = await fetch('/api/fetch-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: jdUrl }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        toast.error(data.error ?? 'Failed to fetch job description');
        return;
      }
      setJdText(data.text);
      setJdTab('text');
      toast.success('Job description loaded');
    } catch {
      toast.error('Failed to fetch URL. Try pasting the text directly.');
    } finally {
      setIsFetchingUrl(false);
    }
  }

  function handleStart() {
    if (!profile) return;

    const jobDescription = jdText.trim().slice(0, MAX_JD_LENGTH);
    const config: SessionConfig = {
      questionType,
      difficulty,
      jobDescription,
      jobDescriptionSource: jobDescription ? 'text' : 'none',
    };

    initSession(config, profile);
    router.push('/interview');
  }

  if (!profile) return null;

  const selectedType = QUESTION_TYPES.find((t) => t.value === questionType);
  const selectedDiff = DIFFICULTIES.find((d) => d.value === difficulty);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Configure Your Interview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose the type and difficulty, then optionally add a job description for tailored
          questions.
        </p>
      </div>

      {/* Profile preview */}
      <Card className="mb-6 bg-muted/40">
        <CardContent className="flex items-center justify-between py-4">
          <div>
            <p className="text-sm font-medium">{profile.name}</p>
            <p className="text-xs text-muted-foreground">
              {profile.currentRole} → {profile.targetRole}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => router.push('/profile')}>
            Edit Profile
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {/* Question type */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Question Type</CardTitle>
            <CardDescription>What kind of question do you want to practice?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {QUESTION_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setQuestionType(type.value)}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    questionType === type.value
                      ? 'border-primary bg-primary/5 shadow-sm'
                      : 'border-border hover:border-primary/30 hover:bg-muted/50'
                  }`}
                >
                  <div
                    className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 ${
                      questionType === type.value
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground/40'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium">{type.label}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{type.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Difficulty */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Difficulty Level</CardTitle>
            <CardDescription>How challenging should the question be?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3">
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff.value}
                  onClick={() => setDifficulty(diff.value)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    difficulty === diff.value
                      ? 'border-primary bg-primary/5 shadow-sm'
                      : 'border-border hover:border-primary/30 hover:bg-muted/50'
                  }`}
                >
                  <p className="text-sm font-medium">{diff.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{diff.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Job description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Job Description</CardTitle>
            <CardDescription>
              Optional — paste a job description to get role-specific questions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={jdTab} onValueChange={(v) => setJdTab(v as 'text' | 'url')}>
              <TabsList className="mb-4 w-full">
                <TabsTrigger value="text" className="flex-1 gap-2">
                  <FileText className="h-3.5 w-3.5" />
                  Paste Text
                </TabsTrigger>
                <TabsTrigger value="url" className="flex-1 gap-2">
                  <Link2 className="h-3.5 w-3.5" />
                  Enter URL
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text">
                <Textarea
                  placeholder="Paste the job description here..."
                  rows={6}
                  maxLength={MAX_JD_LENGTH}
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                />
                <p className="mt-1.5 text-right text-xs text-muted-foreground">
                  {jdText.length}/{MAX_JD_LENGTH}
                </p>
              </TabsContent>

              <TabsContent value="url">
                <div className="flex gap-2">
                  <Input
                    placeholder="https://..."
                    value={jdUrl}
                    onChange={(e) => setJdUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleFetchUrl();
                    }}
                  />
                  <Button
                    variant="outline"
                    onClick={handleFetchUrl}
                    disabled={!jdUrl.trim() || isFetchingUrl}
                    className="shrink-0"
                  >
                    {isFetchingUrl ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Fetch'
                    )}
                  </Button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Note: Some job boards block automated fetching. If it fails, paste the text
                  directly.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Separator />

        {/* Summary + Start */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {selectedType?.label}
            </span>
            {' · '}
            <span className="font-medium text-foreground">{selectedDiff?.label}</span>
            {jdText.trim() && (
              <>
                {' · '}
                <Badge variant="secondary" className="text-xs">JD Loaded</Badge>
              </>
            )}
          </div>
          <Button onClick={handleStart} className="gap-2">
            Start Interview
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
