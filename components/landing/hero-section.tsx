import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-24 text-center">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        Powered by Claude AI
      </div>

      {/* Headline */}
      <h1 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Ace Your Next Interview with{' '}
        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          AI-Powered Practice
        </span>
      </h1>

      {/* Subheadline */}
      <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
        Generate personalized behavioral, case, and situational interview questions.
        Submit your answers and receive detailed AI feedback on your strengths and areas for
        improvement — including STAR framework analysis.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link href="/setup">
          <Button size="lg" className="gap-2 px-8">
            Start Practicing
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link href="/profile">
          <Button size="lg" variant="outline" className="px-8">
            Set Up Profile
          </Button>
        </Link>
      </div>

      {/* Social proof */}
      <p className="mt-8 text-sm text-muted-foreground">
        Free to use · No account required · Feedback in seconds
      </p>
    </section>
  );
}
