'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Terminal } from 'lucide-react';

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check local storage or system preferences for dark mode
    const storedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const shouldBeDark = storedTheme === 'dark' || (!storedTheme && systemPrefersDark);

    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-md transition-all duration-300 dark:border-slate-800/50 dark:bg-slate-950/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/10">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-xl font-bold tracking-tight text-transparent dark:from-white dark:to-slate-300">
              Markdown
            </span>
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              Forge
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('features')}
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            Why Markdown
          </button>
          <button
            onClick={() => scrollToSection('formats')}
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            Supported Formats
          </button>
          <button
            onClick={() => scrollToSection('converter-section')}
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            Convert Now
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/60 bg-slate-50/50 text-slate-700 transition duration-200 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800/60 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-950"
          >
            <div className="transition-transform duration-300 ease-out">
              {isDark ? (
                <Sun className="h-[1.1rem] w-[1.1rem] text-amber-500 animate-spin-slow" />
              ) : (
                <Moon className="h-[1.1rem] w-[1.1rem] text-indigo-600" />
              )}
            </div>
          </button>

          {/* Core CTAs 
          <button
            onClick={() => scrollToSection('converter-section')}
            className="relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition duration-200 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
          >
            <Sparkles className="h-4 w-4 text-violet-500 dark:text-violet-600" />
            <span>Launch App</span>
          </button>*/}
        </div>
      </div>
    </header>
  );
}
