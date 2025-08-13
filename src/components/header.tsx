'use client';

import Link from 'next/link';
import { BookOpen, CheckCircle, GraduationCap, BookMarked, HelpCircle, ClipboardCheck, Star } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { useGamification } from '@/hooks/use-gamification';
import { useEffect } from 'react';

const navLinks = [
  { href: '/lessons', label: 'Lessons', icon: BookOpen },
  { href: '/quizzes', label: 'Quizzes', icon: CheckCircle },
  { href: '/dictionary', label: 'Dictionary', icon: BookMarked },
  { href: '/question-bank', label: 'Question Bank', icon: HelpCircle },
  { href: '/final-exams', label: 'Final Exams', icon: ClipboardCheck },
];

export default function Header() {
  const pathname = usePathname();
  const { userData, ready } = useGamification();

  if (!ready) {
    return (
     <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
            <div className="h-6 w-24 rounded-md animate-pulse bg-muted" />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-bold">IsoEn</span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2 transition-colors hover:text-primary',
                pathname.startsWith(href) ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-2 text-primary font-bold">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-500" />
                <span>{userData.totalPoints}</span>
            </div>
            <ThemeToggle />
        </div>
      </div>
    </header>
  );
}