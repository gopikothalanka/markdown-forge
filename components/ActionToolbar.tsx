'use client';

import React from 'react';
import { Copy, Download, Trash2, ArrowUpCircle, Check, AlertCircle } from 'lucide-react';

interface ActionToolbarProps {
  onCopy: () => void;
  onDownload: () => void;
  onClear: () => void;
  isCopied: boolean;
  toastMessage: string | null;
}

export default function ActionToolbar({
  onCopy,
  onDownload,
  onClear,
  isCopied,
  toastMessage
}: ActionToolbarProps) {
  return (
    <div className="w-full max-w-5xl mx-auto mt-6 flex flex-col items-center gap-4">
      {/* Buttons Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-100/80 p-2.5 rounded-2xl border border-slate-200/50 backdrop-blur-sm dark:bg-slate-900/50 dark:border-slate-800/50">
        
        {/* Copy Button */}
        <button
          onClick={onCopy}
          className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-200 ${
            isCopied
              ? 'bg-emerald-600 text-white shadow-emerald-500/10'
              : 'bg-white text-slate-800 border border-slate-200/80 hover:bg-slate-50 dark:bg-slate-950 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-900'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="h-4.5 w-4.5" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" />
              <span>Copy Markdown</span>
            </>
          )}
        </button>

        {/* Download Button */}
        <button
          onClick={onDownload}
          className="flex items-center gap-2 rounded-xl bg-violet-600 text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:bg-violet-500 shadow-violet-500/10"
        >
          <Download className="h-4.5 w-4.5" />
          <span>Download .md File</span>
        </button>

        {/* Separator line */}
        <span className="hidden sm:inline h-6 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

        {/* Re-upload / Upload another file */}
        <button
          onClick={onClear}
          className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-700 px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          <ArrowUpCircle className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" />
          <span>Upload Another</span>
        </button>

        {/* Reset / Clear Button */}
        <button
          onClick={onClear}
          className="flex items-center gap-2 rounded-xl bg-red-50 text-red-700 border border-red-200/50 px-4 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:bg-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30 dark:hover:bg-red-950/40"
        >
          <Trash2 className="h-4.5 w-4.5" />
          <span>Clear All</span>
        </button>

      </div>

      {/* Floating Dynamic Action Toast */}
      {toastMessage && (
        <div className="flex items-center gap-2 rounded-full bg-slate-900 text-white text-xs font-semibold px-4 py-2 shadow-lg dark:bg-white dark:text-slate-950 animate-bounce">
          <AlertCircle className="h-3.5 w-3.5 text-violet-500 dark:text-violet-600" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
