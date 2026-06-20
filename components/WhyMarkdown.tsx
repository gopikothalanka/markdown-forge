import React from 'react';
import { Cpu, Database, GitBranch, BookOpen, Layers, Globe, FileSpreadsheet } from 'lucide-react';

interface Benefit {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

export default function WhyMarkdown() {
  const benefits: Benefit[] = [
    {
      title: 'AI Applications',
      description: 'Markdown is the preferred input format for Large Language Models (LLMs) due to its text-based structure and low token overhead.',
      icon: Cpu,
      color: 'from-violet-500 to-indigo-500'
    },
    {
      title: 'RAG Pipelines',
      description: 'Chunking algorithms work significantly better on Markdown, as headings, lists, and tables preserve semantic relationships.',
      icon: Layers,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Vector Databases',
      description: 'Metadata extraction and semantic indexing are highly reliable when processing cleanly formatted Markdown elements.',
      icon: Database,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'GitHub Repositories',
      description: 'Maintain documentation alongside source code. Fully compatible with GitHub Pages, Wiki, and README standards.',
      icon: GitBranch,
      color: 'from-slate-700 to-slate-900 dark:from-slate-600 dark:to-slate-800'
    },
    {
      title: 'Documentation Platforms',
      description: 'Power developer guides, product manuals, and api references with markdown files that sync directly with version control.',
      icon: BookOpen,
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Static Websites',
      description: 'Effortlessly feed static site generators like Nextra, Astro, Jekyll, Hugo, and Docusaurus to build blazing fast portals.',
      icon: Globe,
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Knowledge Bases',
      description: 'Consolidate multiple legacy formats into a single, vendor-neutral standard for note-taking apps like Obsidian and Notion.',
      icon: FileSpreadsheet,
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50/50 transition-colors duration-300 dark:bg-slate-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Why Clean Markdown?
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Markdown serves as the universal bridging format between human documentation and computational workflows. Here is why it is critical:
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/20 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/60 dark:hover:border-violet-500/30"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${benefit.color} text-white shadow-sm transition group-hover:scale-110`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="mt-6 text-base font-bold text-slate-900 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {benefit.description}
                  </p>
                </div>

                {/* Subtle border effect */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 transition duration-300 group-hover:opacity-100" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
