'use client';

import React, { useState } from 'react';
import { FileCode, Eye, BarChart3, Copy, Check } from 'lucide-react';

interface MarkdownViewerProps {
  markdown: string;
  wordCount: number;
  charCount: number;
  onCopy: () => void;
  isCopied: boolean;
}

export default function MarkdownViewer({
  markdown,
  wordCount,
  charCount,
  onCopy,
  isCopied,
}: MarkdownViewerProps) {
  const [activeTab, setActiveTab] = useState<'source' | 'preview'>('source');

  // Split markdown into lines for line number display
  const lines = markdown.split('\n');

  // Basic markdown compiler for rich text preview
  const renderMarkdownPreview = (mdText: string) => {
    if (!mdText) return <p className="text-slate-400 italic">No content available</p>;

    const linesArr = mdText.split('\n');


    return linesArr.map((line, idx) => {
      const trimmed = line.trim();

      // Heading 1
      if (trimmed.startsWith('# ')) {
        return (
          <h1 key={idx} className="text-2xl font-extrabold text-slate-900 dark:text-white mt-6 mb-3 border-b pb-1 dark:border-slate-800">
            {trimmed.substring(2)}
          </h1>
        );
      }
      // Heading 2
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-xl font-bold text-slate-900 dark:text-white mt-5 mb-2.5">
            {trimmed.substring(3)}
          </h2>
        );
      }
      // Heading 3
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">
            {trimmed.substring(4)}
          </h3>
        );
      }
      // Horizontal Rule
      if (trimmed === '---' || trimmed === '***') {
        return <hr key={idx} className="my-6 border-slate-200 dark:border-slate-800" />;
      }
      // Bullet list
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <ul key={idx} className="list-disc pl-6 my-2 text-slate-700 dark:text-slate-300">
            <li>{trimmed.substring(2)}</li>
          </ul>
        );
      }
      // Number list
      if (/^\d+\.\s/.test(trimmed)) {
        const dotIdx = trimmed.indexOf('.');
        return (
          <ol key={idx} className="list-decimal pl-6 my-2 text-slate-700 dark:text-slate-300">
            <li>{trimmed.substring(dotIdx + 2)}</li>
          </ol>
        );
      }
      // Blockquote
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={idx} className="border-l-4 border-indigo-500 pl-4 py-1 my-3 bg-slate-50 dark:bg-slate-900/30 text-slate-600 dark:text-slate-400 italic rounded-r-lg">
            {trimmed.substring(2)}
          </blockquote>
        );
      }
      // Code blocks
      if (trimmed.startsWith('```')) {
        return null; // For simplicity in preview, skip the marker
      }
      // Simple Markdown tables parsing
      if (trimmed.startsWith('|')) {
        const cells = trimmed
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
        
        // Skip separator row |---|---|
        if (cells.every(c => /^:-*-*:*$/.test(c) || c === '---' || c.replace(/-/g, '') === '')) {
          return null;
        }

        return (
          <div key={idx} className="overflow-x-auto my-3">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 border dark:border-slate-800 rounded-lg">
              <tbody className="bg-slate-50/50 dark:bg-slate-900/10">
                <tr className="divide-x dark:divide-slate-800">
                  {cells.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {cell}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        );
      }

      // Empty Line
      if (!trimmed) {
        return <div key={idx} className="h-4" />;
      }

      // Paragraph
      return (
        <p key={idx} className="my-2.5 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl border border-slate-200/60 bg-white shadow-xl dark:border-slate-800/60 dark:bg-slate-950/60 overflow-hidden">
      
      {/* Editor Header / Tab bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200/60 bg-slate-50/50 px-6 py-3 dark:border-slate-800/60 dark:bg-slate-900/30">
        <div className="flex items-center gap-2">
          {/* Tabs */}
          <button
            onClick={() => setActiveTab('source')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
              activeTab === 'source'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <FileCode className="h-4 w-4" />
            <span>Source Code</span>
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
              activeTab === 'preview'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>Rich Preview</span>
          </button>
        </div>

        {/* Action button & Stats info */}
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          {/* File stats info */}
          <div className="hidden sm:flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" />
              {wordCount.toLocaleString()} Words
            </span>
            <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" />
            <span>{charCount.toLocaleString()} Characters</span>
          </div>

          {/* Copy Action button */}
          <button
            onClick={onCopy}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Raw</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="relative">
        
        {/* Source Code tab display */}
        {activeTab === 'source' && (
          <div className="flex h-[450px] overflow-auto font-mono text-sm leading-relaxed bg-slate-950 text-slate-300">
            {/* Gutter Line Numbers */}
            <div className="sticky left-0 z-10 select-none bg-slate-900 text-right text-slate-600 px-4 py-4 border-r border-slate-800 text-xs w-12 shrink-0">
              {lines.map((_, index) => (
                <div key={index} className="h-5">
                  {index + 1}
                </div>
              ))}
            </div>
            
            {/* Raw Markdown Area */}
            <pre className="flex-1 p-4 whitespace-pre text-xs select-text focus:outline-none">
              <code>
                {lines.map((line, index) => (
                  <div key={index} className="h-5">
                    {/* Add syntax styling color highlights for elements */}
                    <span className={
                      line.startsWith('#') ? 'text-indigo-400 font-bold' :
                      line.startsWith('-') || line.startsWith('*') ? 'text-blue-400' :
                      line.startsWith('|') ? 'text-emerald-400' :
                      line.startsWith('>') ? 'text-amber-400 italic' :
                      'text-slate-300'
                    }>
                      {line || ' '}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}

        {/* Preview Tab Display */}
        {activeTab === 'preview' && (
          <div className="h-[450px] overflow-auto px-8 py-6 prose dark:prose-invert max-w-none bg-white dark:bg-slate-950">
            {renderMarkdownPreview(markdown)}
          </div>
        )}

      </div>

      {/* Responsive mobile statistics display bar */}
      <div className="sm:hidden flex items-center justify-around border-t border-slate-200/60 bg-slate-50/50 px-4 py-2.5 dark:border-slate-800/60 dark:bg-slate-900/30 text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>{wordCount.toLocaleString()} Words</span>
        <span className="h-3 w-px bg-slate-300 dark:bg-slate-700" />
        <span>{charCount.toLocaleString()} Characters</span>
      </div>
    </div>
  );
}
