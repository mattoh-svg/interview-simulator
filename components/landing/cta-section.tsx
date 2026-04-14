import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 text-center text-primary-foreground">
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
          </div>

          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to level up your interview game?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg opacity-90">
            Set up your profile once and get unlimited personalized practice sessions — completely
            free.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/setup">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 px-8 font-semibold"
              >
                Start Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/profile">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 px-8 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Set Up Profile First
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
