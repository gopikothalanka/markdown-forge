'use client';

import { ArrowRight, FileText, CheckCircle2, RefreshCw } from 'lucide-react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-40 dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.950),theme(colors.slate.950))] dark:opacity-60" />
      
      {/* Visual background grids */}
      <div className="absolute top-0 left-1/2 -z-10 h-[64rem] w-[80rem] -translate-x-1/2 stroke-slate-200/50 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)] dark:stroke-slate-800/40">
        <svg aria-hidden="true" className="h-full w-full">
          <defs>
            <pattern id="grid-pattern" width="80" height="80" patternUnits="userSpaceOnUse" x="50%">
              <path d="M.5 80V.5H80" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 lg:items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/50 px-3.5 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-800/30 dark:bg-violet-950/30 dark:text-violet-400">
              <span className="flex h-1.5 w-1.5 rounded-full bg-violet-600 dark:bg-violet-400 animate-pulse" />
              Convert Documents into AI-Ready Markdown
            </div>

            {/* Title */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white leading-[1.15]">
              Convert Any Document{' '}
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-400 dark:to-blue-400">
                Into Markdown
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
              Transform Word documents, spreadsheets, HTML pages, JSON files, and more into clean Markdown in seconds. Optimized for AI training, RAG pipelines, and developer documentation.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
              <button
                onClick={() => handleScroll('converter-section')}
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition duration-200 hover:bg-violet-500 dark:shadow-violet-600/10"
              >
                <span>Upload Document</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => handleScroll('formats')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur-sm transition duration-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-950"
              >
                <span>View Supported Formats</span>
              </button>
            </div>

            {/* Quick stats / features */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                100% Client-Side Parsing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                AI & RAG Optimized
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Secure & Fast
              </span>
            </div>
          </div>

          {/* Hero Visual Mockup */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[400px] h-[360px] rounded-3xl border border-slate-200/60 bg-white/60 p-6 shadow-2xl backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-900/60 dark:shadow-indigo-500/5">
              
              {/* File flow animation representation */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6">
                
                {/* File input bubbles */}
                <div className="flex gap-3 justify-center w-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-500 dark:bg-blue-500/20 shadow-md">
                    <span className="text-[10px] font-bold">DOCX</span>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 border border-green-500/30 text-green-500 dark:bg-green-500/20 shadow-md">
                    <span className="text-[10px] font-bold">XLSX</span>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 dark:bg-amber-500/20 shadow-md">
                    <span className="text-[10px] font-bold">HTML</span>
                  </div>
                </div>

                {/* Conversion central core */}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg animate-pulse">
                  <RefreshCw className="h-8 w-8 animate-spin" style={{ animationDuration: '6s' }} />
                  <div className="absolute -inset-1.5 rounded-full bg-indigo-500/20 blur" />
                </div>

                {/* Output bubble */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-16 w-32 items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/30 dark:shadow-indigo-600/10">
                    <FileText className="h-5 w-5" />
                    <span>clean.md</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ready for LLMs & RAG</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
