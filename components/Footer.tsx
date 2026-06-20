"use client";

import { Terminal, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-slate-200/50 bg-white/50 dark:border-slate-800/50 dark:bg-slate-950/20 py-12 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="font-bold text-slate-800 dark:text-white">
                MarkdownForge
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              An advanced, client-side powered document utility designed to
              transform files into clean, AI-ready Markdown formatted pages.
            </p>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <button
                  onClick={() => handleScroll("features")}
                  className="text-sm text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Why Markdown
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("formats")}
                  className="text-sm text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Supported Formats
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("converter-section")}
                  className="text-sm text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Convert Now
                </button>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Platform
            </h4>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <a
                  href="https://github.com/gopikothalanka/markdown-forge.git"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  GitHub Repository
                </a>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                <span>Privacy & Security</span>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                <span>Vercel Deployable</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 border-t border-slate-200/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 dark:border-slate-800/50">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            &copy; {currentYear} MarkdownForge. All rights reserved. Files are
            processed locally.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>using Next.js 15 & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
