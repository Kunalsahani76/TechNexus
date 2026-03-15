import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { CircleUserRound, Menu, Moon, SunMedium, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navigationItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Courses', href: '/#courses' },
  { label: 'About', href: '/#about' },
  { label: 'Policy', href: '/#policy' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isActive = (href: string) => {
    const [pathname, hash = ''] = href.split('#');
    const normalizedHash = hash ? `#${hash}` : '';

    if (location.pathname !== pathname) {
      return false;
    }

    if (!normalizedHash) {
      return true;
    }

    return location.hash ? location.hash === normalizedHash : normalizedHash === '#home';
  };

  const navLinkClassName = (href: string) =>
    `text-base font-medium tracking-[-0.02em] transition-colors ${
      isActive(href) ? 'text-teal-500 dark:text-teal-400' : 'text-foreground/80 hover:text-foreground'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between px-6 lg:px-12">
        <Link
          to="/"
          className="text-[2rem] font-semibold tracking-[-0.045em] text-foreground transition-colors hover:text-foreground/85"
        >
          Elearning
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          <nav className="flex items-center gap-10">
            {navigationItems.map((item) => (
              <a key={item.label} href={item.href} className={navLinkClassName(item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-foreground transition-all hover:border-border hover:bg-foreground/5"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <Link
              to="/login"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-foreground transition-all hover:border-border hover:bg-foreground/5"
              aria-label="Account"
              title="Account"
            >
              <CircleUserRound className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-foreground transition-all hover:border-border hover:bg-foreground/5"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-foreground transition-all hover:border-border hover:bg-foreground/5"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border/80 px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-foreground/6 text-teal-500 dark:text-teal-400'
                    : 'text-foreground/80 hover:bg-foreground/5 hover:text-foreground'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <Link
              to="/login"
              className="mt-2 inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <CircleUserRound className="h-5 w-5" />
              Account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
