import Link from 'next/link';
import { ArrowRight, Sparkles, CheckCircle, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Inline SVG donut-chart illustration — matches the "Overall Readiness"
 *  ring in the Prep360 screenshot. Orange primary, lavender track. */
function ReadinessRing({ pct = 78 }: { pct?: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden>
      <circle cx="64" cy="64" r={r} fill="none" stroke="currentColor"
        strokeWidth="10" className="text-primary/15" />
      <circle cx="64" cy="64" r={r} fill="none" stroke="currentColor"
        strokeWidth="10" strokeLinecap="round"
        className="text-primary"
        strokeDasharray={`${dash} ${circ}`}
        transform="rotate(-90 64 64)" />
      <text x="64" y="60" textAnchor="middle"
        className="fill-foreground font-bold" fontSize="22" fontWeight="800"
        style={{ fontVariantNumeric: 'tabular-nums' }}>{pct}%</text>
      <text x="64" y="76" textAnchor="middle"
        className="fill-muted-foreground" fontSize="10" fontWeight="500">READY</text>
    </svg>
  );
}

/** Mini mock-up of the feedback card — floats on the right of the hero */
function AppPreview() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
      {/* Glow behind the preview */}
      <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/10 blur-3xl" />

      {/* Main preview card */}
      <div className="rounded-2xl bg-card card-shadow-lg overflow-hidden">
        {/* Card header strip */}
        <div className="flex items-center gap-2 border-b border-border/60 px-5 py-3.5">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="mx-auto flex items-center gap-1.5 rounded-md bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-primary/70" />
            InterviewAI — Practice Session
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Question tags */}
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              Behavioral
            </span>
            <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
              Medium
            </span>
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
              Leadership
            </span>
          </div>

          {/* Question text */}
          <p className="text-sm font-medium leading-snug">
            Tell me about a time when you led a team through an ambiguous challenge with a tight deadline.
          </p>

          {/* Score ring */}
          <div className="flex items-center gap-4 rounded-xl bg-muted/40 p-4">
            <div className="h-20 w-20 shrink-0">
              <ReadinessRing pct={82} />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Overall Score</p>
              <p className="text-lg font-bold text-primary">Strong</p>
              <p className="mt-0.5 text-xs text-muted-foreground">8.2 / 10</p>
            </div>
          </div>

          {/* Feedback snippets */}
          <div className="space-y-2">
            <div className="flex items-start gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2">
              <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <p className="text-xs text-emerald-800 dark:text-emerald-200">
                Clear Situation and quantified Result — great specificity.
              </p>
            </div>
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 px-3 py-2">
              <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              <p className="text-xs text-amber-800 dark:text-amber-200">
                Strengthen the Action section — use "I" not "we" throughout.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating stat chip — bottom-left */}
      <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 rounded-xl bg-card card-shadow px-4 py-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
          <span className="text-sm font-bold text-primary">42</span>
        </div>
        <div>
          <p className="text-xs font-semibold">Questions</p>
          <p className="text-[10px] text-muted-foreground">practiced</p>
        </div>
      </div>

      {/* Floating STAR chip — top-right */}
      <div className="absolute -right-4 -top-4 hidden sm:flex items-center gap-1.5 rounded-xl bg-card card-shadow px-3 py-2">
        <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center">
          <span className="text-[9px] font-black text-white">★</span>
        </div>
        <p className="text-xs font-semibold">STAR Method</p>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="px-4 pb-24 pt-16 lg:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy */}
          <div>
            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by Claude AI
            </div>

            {/* Headline */}
            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
              Ace Your Next Interview with{' '}
              <span className="text-primary">
                AI‑Powered Practice
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-lg text-balance text-lg text-muted-foreground">
              Generate personalized behavioral, case, and situational questions.
              Get instant AI feedback with STAR framework analysis, scores, and
              a tailored model answer.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/setup">
                <Button size="lg" className="gap-2 rounded-xl px-7 font-semibold shadow-sm">
                  Start Practicing
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl px-7 font-semibold"
                >
                  Set Up Profile
                </Button>
              </Link>
            </div>

            {/* Trust line */}
            <p className="mt-6 text-sm text-muted-foreground">
              Free to use · No account required · Results in seconds
            </p>
          </div>

          {/* Right — app preview illustration */}
          <div className="flex justify-center lg:justify-end">
            <AppPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
