'use client';

import React, { useEffect, useState } from 'react';
import { FileText, Loader2, Sparkles } from 'lucide-react';

interface ConversionProgressProps {
  fileName: string;
  fileSize: number;
}

export default function ConversionProgress({ fileName, fileSize }: ConversionProgressProps) {
  const [progress, setProgress] = useState(10);
  const [statusMessage, setStatusMessage] = useState('Initializing conversion...');

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90; // Hold at 90 until complete
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 400);

    const messageTimer = setTimeout(() => {
      setStatusMessage('Reading file buffer and parsing structure...');
    }, 1200);

    const messageTimer2 = setTimeout(() => {
      setStatusMessage('Forging clean Markdown layout elements...');
    }, 2800);

    const messageTimer3 = setTimeout(() => {
      setStatusMessage('Optimizing tables, code blocks and lists...');
    }, 4500);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(messageTimer);
      clearTimeout(messageTimer2);
      clearTimeout(messageTimer3);
    };
  }, []);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl border border-slate-200/50 bg-white/70 p-8 shadow-xl backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-900/70">
      <div className="flex items-start gap-4">
        {/* Animated File Icon */}
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
          <FileText className="h-7 w-7 animate-pulse" />
          <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white">
            <Loader2 className="h-2.5 w-2.5 animate-spin" />
          </div>
        </div>

        {/* File Metadata & Status */}
        <div className="flex-1 min-w-0">
          <h4 className="truncate text-base font-bold text-slate-800 dark:text-slate-200">
            {fileName}
          </h4>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Size: {formatBytes(fileSize)}
          </p>
          
          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-4 w-4 animate-bounce" />
            <span>{statusMessage}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="mt-6">
        <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
          <span>Processing Content</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
