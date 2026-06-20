'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhyMarkdown from '@/components/WhyMarkdown';
import SupportedFormats from '@/components/SupportedFormats';
import FileUploader from '@/components/FileUploader';
import ConversionProgress from '@/components/ConversionProgress';
import MarkdownViewer from '@/components/MarkdownViewer';
import ActionToolbar from '@/components/ActionToolbar';
import Footer from '@/components/Footer';

import { ConversionStatus, ConversionResult } from '@/types';
import { convertFileToMarkdown, getWordCount } from '@/lib/markdownUtils';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';

export default function Home() {
  const [status, setStatus] = useState<ConversionStatus>('idle');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);
  
  const [isCopied, setIsCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setStatus('converting');
    
    try {
      // Small simulated delay to allow layout animations to render nicely
      await new Promise((resolve) => setTimeout(resolve, 800));

      const markdown = await convertFileToMarkdown(file);
      
      const result: ConversionResult = {
        markdown: markdown,
        wordCount: getWordCount(markdown),
        charCount: markdown.length,
      };

      setConversionResult(result);
      setStatus('success');
      showToast('Document parsed successfully!');
    } catch (err: unknown) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected conversion error occurred.';
      setStatus('error');
      setConversionResult({
        markdown: '',
        wordCount: 0,
        charCount: 0,
        error: errorMessage,
      });
      showToast('Conversion failed.');
    }
  };

  const handleCopy = async () => {
    if (!conversionResult) return;
    try {
      await navigator.clipboard.writeText(conversionResult.markdown);
      setIsCopied(true);
      showToast('Copied to clipboard!');
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      showToast('Failed to copy text.');
    }
  };

  const handleDownload = () => {
    if (!conversionResult || !selectedFile) return;

    // Formulate markdown download filename
    const originalName = selectedFile.name;
    const dotIndex = originalName.lastIndexOf('.');
    const baseName = dotIndex !== -1 ? originalName.substring(0, dotIndex) : originalName;
    const downloadName = `${baseName}.md`;

    // Create anchor trigger
    const blob = new Blob([conversionResult.markdown], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', downloadName);
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Downloaded .md file!');
  };

  const handleReset = () => {
    setStatus('idle');
    setSelectedFile(null);
    setConversionResult(null);
    setIsCopied(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 flex flex-col justify-between">
      <div>
        {/* Universal Header */}
        <Header />

        {/* Dynamic Display Panels */}
        {status === 'idle' && (
          <>
            <Hero />
            
            {/* Core Drag & Drop Section */}
            <div id="converter-section" className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-slate-100/50 dark:to-slate-900/10">
              <div className="max-w-3xl mx-auto text-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Upload Document to Convert
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Select a document file. Files are converted securely.
                </p>
              </div>
              <FileUploader onFileSelect={handleFileSelect} />
            </div>

            <WhyMarkdown />
            <SupportedFormats />
          </>
        )}

        {status === 'converting' && selectedFile && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[60vh]">
            <ConversionProgress fileName={selectedFile.name} fileSize={selectedFile.size} />
          </div>
        )}

        {status === 'success' && conversionResult && (
          <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fade-in">
            {/* Header info */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 max-w-5xl mx-auto">
              <div>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 uppercase tracking-wider transition"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Upload another document</span>
                </button>
                <h2 className="mt-2 text-xl font-extrabold sm:text-2xl text-slate-900 dark:text-white">
                  Markdown Output Forged
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Converted from: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedFile?.name}</span>
                </p>
              </div>
            </div>

            {/* Viewer Component */}
            <MarkdownViewer
              markdown={conversionResult.markdown}
              wordCount={conversionResult.wordCount}
              charCount={conversionResult.charCount}
              onCopy={handleCopy}
              isCopied={isCopied}
            />

            {/* Action Bar */}
            <ActionToolbar
              onCopy={handleCopy}
              onDownload={handleDownload}
              onClear={handleReset}
              isCopied={isCopied}
              toastMessage={toastMessage}
            />
          </div>
        )}

        {status === 'error' && conversionResult && (
          <div className="py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[65vh]">
            <div className="w-full max-w-xl rounded-3xl border border-red-200 bg-white p-8 shadow-xl dark:border-red-900/30 dark:bg-slate-900/60 text-center animate-fade-in">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400">
                <AlertCircle className="h-7 w-7" />
              </div>
              
              <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                Conversion Failed
              </h3>
              
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {conversionResult.error}
              </p>

              {selectedFile && (
                <div className="mt-4 inline-block bg-slate-50 dark:bg-slate-950 rounded-xl px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/50">
                  File: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                </div>
              )}

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => selectedFile && handleFileSelect(selectedFile)}
                  className="flex items-center gap-1.5 rounded-xl bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 w-full sm:w-auto justify-center"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Retry Conversion</span>
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 w-full sm:w-auto justify-center"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Upload</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
