'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { personalInfo } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/lib/theme-provider';

const navItems = [
  { href: '/', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href.replace('/#', '/'));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-md -z-10" />
      <Container>
        <nav className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-base font-medium text-foreground hover:text-accent transition-colors"
          >
            {personalInfo.name}
          </Link>

          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm transition-colors',
                  isActive(item.href)
                    ? 'text-foreground'
                    : 'text-foreground-muted hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}

            <a
              href="/Uzair_Sultan_CV.pdf"
              target="_blank"
              className="text-sm text-foreground-muted hover:text-foreground transition-colors"
            >
              Resume
            </a>

            <button
              onClick={toggleTheme}
              className="p-1.5 text-foreground-muted hover:text-foreground transition-colors rounded-md hover:bg-[var(--button-bg-hover)]"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}
