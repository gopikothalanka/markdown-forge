import React from 'react';
import { FileText, FileCode, Database, Sheet, Globe, FileUp } from 'lucide-react';
import { SupportedFormat } from '@/types';

interface FormatItem {
  extension: SupportedFormat;
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
  colorClass: string;
  badgeClass: string;
}

export default function SupportedFormats() {
  const formats: FormatItem[] = [
    {
      extension: 'docx',
      name: 'Microsoft Word (DOCX)',
      category: 'Document',
      description: 'Parses headings, structural bulleted/numbered lists, inline bold/italic details, and nested tables.',
      icon: FileText,
      colorClass: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20',
      badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    },
    {
      extension: 'txt',
      name: 'Plain Text (TXT)',
      category: 'Text',
      description: 'Reads raw contents directly, maintaining precise spacing, indent layouts, and simple text structures.',
      icon: FileUp,
      colorClass: 'text-slate-500 bg-slate-50 dark:bg-slate-500/10 border-slate-200 dark:border-slate-500/20',
      badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
    },
    {
      extension: 'md',
      name: 'Markdown (MD)',
      category: 'Text',
      description: 'Verifies files are already formatted as Markdown and displays contents instantly without overhead.',
      icon: FileCode,
      colorClass: 'text-violet-500 bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20',
      badgeClass: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400'
    },
    {
      extension: 'html',
      name: 'Web Document (HTML)',
      category: 'Web',
      description: 'Uses Turndown parser to strip scripts, styles, and convert DOM trees to rich Markdown notations.',
      icon: Globe,
      colorClass: 'text-orange-500 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20',
      badgeClass: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
    },
    {
      extension: 'csv',
      name: 'Comma Separated (CSV)',
      category: 'Data',
      description: 'Parses rows, escapes pipe characters, and wraps tabular datasets into structured Markdown grids.',
      icon: Database,
      colorClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
      badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
    },
    {
      extension: 'json',
      name: 'JSON Database (JSON)',
      category: 'Data',
      description: 'Validates JSON syntax, pretty-prints strings, and outputs code blocks with syntax highlighting.',
      icon: FileCode,
      colorClass: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20',
      badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
    },
    {
      extension: 'xlsx',
      name: 'Excel Spreadsheet (XLSX)',
      category: 'Data',
      description: 'Parses complex multi-sheet workbooks and writes tables representing cells for each active worksheet.',
      icon: Sheet,
      colorClass: 'text-green-500 bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20',
      badgeClass: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    }
  ];

  return (
    <section id="formats" className="py-20 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Supported Formats & Parsing Rules
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Convert any of these popular document formats into pristine, clean Markdown suited for ingestion or documentation workflows.
          </p>
        </div>

        {/* Formats Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {formats.map((format) => {
            const Icon = format.icon;
            return (
              <div
                key={format.extension}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 bg-white dark:bg-slate-900/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-300 dark:border-slate-800/80 dark:hover:border-slate-700`}
              >
                <div>
                  {/* File icon / Extension */}
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${format.colorClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`rounded-lg px-2.5 py-0.5 text-xs font-bold tracking-wider uppercase ${format.badgeClass}`}>
                      .{format.extension}
                    </span>
                  </div>

                  {/* Info */}
                  <h3 className="mt-6 text-base font-bold text-slate-900 dark:text-white">
                    {format.name}
                  </h3>
                  <span className="mt-1 inline-block text-[11px] font-semibold tracking-wider text-indigo-500 uppercase dark:text-indigo-400">
                    {format.category}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {format.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
