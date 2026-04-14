'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Activity } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getActiveSession } from '@/hooks/use-session';
import { useEffect, useState } from 'react';

/** Orange circle logomark — matches the Prep360-style brand identity */
function LogoMark() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary shadow-sm">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4"
        aria-hidden="true"
      >
        {/* Stylised "I" / brain spark shape */}
        <path
          d="M10 3.5C10 3.5 6 5.5 6 9.5C6 12.5 8 14.5 10 15.5C12 14.5 14 12.5 14 9.5C14 5.5 10 3.5 10 3.5Z"
          fill="white"
          fillOpacity="0.95"
        />
        <circle cx="10" cy="9.5" r="2" fill="white" fillOpacity="0.5" />
      </svg>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hasActiveSession, setHasActiveSession] = useState(false);

  useEffect(() => {
    setHasActiveSession(getActiveSession() !== null);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Dashboard' },
    { href: '/setup', label: 'Practice Lab' },
    { href: '/profile', label: 'Profile' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-card card-shadow">
      <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-base font-bold tracking-tight text-foreground">
            InterviewAI
          </span>
        </Link>

        {/* Centre nav links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {hasActiveSession && !pathname.startsWith('/interview') && (
            <Link href="/interview">
              <Badge
                variant="default"
                className="cursor-pointer gap-1.5 px-2.5 py-1 text-xs font-semibold"
              >
                <Activity className="h-3 w-3" />
                Active Session
              </Badge>
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
