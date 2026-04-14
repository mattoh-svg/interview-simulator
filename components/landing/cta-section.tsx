import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground card-shadow-lg">
          {/* Decorative rings */}
          <div className="pointer-events-none absolute inset-0 opacity-15">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white" />
            <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border-[32px] border-white" />
          </div>

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium">
              Start free today — no sign-up required
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to level up your interview game?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
              Set up your profile once and get unlimited personalized practice sessions.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/setup">
                <Button
                  size="lg"
                  className="rounded-xl gap-2 bg-white px-8 font-bold text-primary hover:bg-white/90 shadow-lg"
                >
                  Start Practicing
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-white/30 px-8 font-semibold text-white hover:bg-white/10"
                >
                  Set Up Profile First
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
