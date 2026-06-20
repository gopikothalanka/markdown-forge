'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, AlertCircle, X } from 'lucide-react';
import { getFileExtension } from '@/lib/markdownUtils';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
}

export default function FileUploader({ onFileSelect }: FileUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Accepted file extensions as list
  const acceptedExtensions = ['.docx', '.txt', '.md', '.html', '.csv', '.json', '.xlsx'];
  
  const validateAndProcessFile = (file: File) => {
    setError(null);

    // 1. Validate empty files
    if (file.size === 0) {
      setError(`The file "${file.name}" is empty.`);
      return;
    }

    // 2. Validate file size (10MB limit)
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      setError(`File size exceeds 10MB limit. "${file.name}" is ${(file.size / (1024 * 1024)).toFixed(2)}MB.`);
      return;
    }

    // 3. Validate format/extension
    const ext = getFileExtension(file.name);
    if (!ext) {
      setError(`Unsupported file format. Please upload: ${acceptedExtensions.join(', ')}`);
      return;
    }

    // Success - pass file to page handler
    onFileSelect(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };



  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={`group relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? 'border-indigo-600 bg-indigo-50/30 dark:border-indigo-500 dark:bg-indigo-950/20'
            : 'border-slate-300 bg-white/50 hover:border-indigo-500/60 hover:bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/30 dark:hover:border-indigo-500/40 dark:hover:bg-slate-950/20'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={acceptedExtensions.join(',')}
          onChange={handleChange}
        />

        {/* Upload icon container with bounce styling */}
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 transition duration-300 group-hover:scale-110 group-hover:bg-indigo-50 dark:bg-slate-800 dark:group-hover:bg-indigo-950/40 ${
          isDragActive ? 'scale-110 bg-indigo-50 dark:bg-indigo-950/40' : ''
        }`}>
          <UploadCloud className={`h-8 w-8 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 ${
            isDragActive ? 'text-indigo-600 dark:text-indigo-400 animate-pulse' : ''
          }`} />
        </div>

        <h3 className="mt-6 text-lg font-bold text-slate-800 dark:text-slate-200">
          Drag & drop your document here, or <span className="text-indigo-600 dark:text-indigo-400 font-semibold group-hover:underline">browse</span>
        </h3>
        
        <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          Supports Word, Excel, CSV, HTML, JSON, TXT, and Markdown (Max 10MB)
        </p>

        {/* Floating format badges wrapper */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {acceptedExtensions.map((ext) => (
            <span
              key={ext}
              className="rounded-lg bg-slate-100/80 px-2.5 py-1 text-[11px] font-bold text-slate-600 uppercase tracking-wider dark:bg-slate-800/80 dark:text-slate-400"
            >
              {ext.substring(1)}
            </span>
          ))}
        </div>
      </div>

      {/* Error Alert panel */}
      {error && (
        <div className="mt-4 flex items-center justify-between rounded-xl border border-red-200/60 bg-red-50/50 p-4 text-sm text-red-700 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400 animate-fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setError(null);
            }}
            className="rounded-lg p-1 hover:bg-red-100 dark:hover:bg-red-900/40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
