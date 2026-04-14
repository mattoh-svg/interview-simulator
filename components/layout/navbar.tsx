'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, User, Activity } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getActiveSession } from '@/hooks/use-session';
import { useEffect, useState } from 'react';

export function Navbar() {
  const pathname = usePathname();
  const [hasActiveSession, setHasActiveSession] = useState(false);

  useEffect(() => {
    setHasActiveSession(getActiveSession() !== null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <BrainCircuit className="h-5 w-5 text-primary" />
          <span>InterviewAI</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {hasActiveSession && pathname !== '/interview' && (
            <Link href="/interview">
              <Badge
                variant="secondary"
                className="cursor-pointer gap-1.5 px-2.5 py-1 text-xs font-medium hover:bg-secondary/80"
              >
                <Activity className="h-3 w-3 text-emerald-500" />
                Active Session
              </Badge>
            </Link>
          )}
          <Link href="/profile">
            <Button variant="ghost" size="sm" className="gap-1.5 text-sm">
              <User className="h-4 w-4" />
              Profile
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
