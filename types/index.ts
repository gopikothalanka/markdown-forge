export type SupportedFormat = 'docx' | 'txt' | 'md' | 'html' | 'csv' | 'json' | 'xlsx';

export type ConversionStatus = 'idle' | 'uploading' | 'converting' | 'success' | 'error';

export interface FileState {
  name: string;
  size: number;
  type: string;
  extension: SupportedFormat;
}

export interface ConversionResult {
  markdown: string;
  wordCount: number;
  charCount: number;
  error?: string;
}

export interface FormatConfig {
  extension: SupportedFormat;
  name: string;
  description: string;
  color: string; // Tailwind class color accent
}
