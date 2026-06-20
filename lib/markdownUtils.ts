import { SupportedFormat } from '@/types';
import { convertHtmlToMarkdown } from './htmlConverter';
import { convertDocxToMarkdown } from './docxParser';
import { convertCsvToMarkdown } from './csvConverter';
import { convertJsonToMarkdown } from './jsonConverter';
import { convertXlsxToMarkdown } from './xlsxConverter';

/**
 * Reads a File object as plain text.
 */
function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
    reader.readAsText(file);
  });
}

/**
 * Reads a File object as ArrayBuffer.
 */
function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(new Error(`Failed to read file binary: ${file.name}`));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Extracts and normalizes the extension from a filename.
 */
export function getFileExtension(filename: string): SupportedFormat | null {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex === -1) return null;
  const ext = filename.substring(dotIndex + 1).toLowerCase();
  
  const validExtensions: SupportedFormat[] = ['docx', 'txt', 'md', 'html', 'csv', 'json', 'xlsx'];
  if (validExtensions.includes(ext as SupportedFormat)) {
    return ext as SupportedFormat;
  }
  return null;
}

/**
 * Counts words in a string.
 */
export function getWordCount(text: string): number {
  if (!text) return 0;
  // Match non-whitespace character sequences
  const words = text.trim().match(/\S+/g);
  return words ? words.length : 0;
}

/**
 * Main orchestrator function that processes files based on their extension.
 */
export async function convertFileToMarkdown(file: File): Promise<string> {
  const ext = getFileExtension(file.name);
  if (!ext) {
    throw new Error(`Unsupported file format. Please upload one of: .docx, .txt, .md, .html, .csv, .json, .xlsx`);
  }

  if (file.size === 0) {
    throw new Error(`The file "${file.name}" is empty.`);
  }

  // Set a maximum file size limit of 10MB to prevent browser crash
  const MAX_SIZE = 10 * 1024 * 1024; // 10MB
  if (file.size > MAX_SIZE) {
    throw new Error(`The file "${file.name}" exceeds the maximum 10MB limit.`);
  }

  switch (ext) {
    case 'txt':
    case 'md': {
      const text = await readFileAsText(file);
      return text;
    }
    case 'html': {
      const htmlText = await readFileAsText(file);
      return convertHtmlToMarkdown(htmlText);
    }
    case 'csv': {
      const csvText = await readFileAsText(file);
      return convertCsvToMarkdown(csvText);
    }
    case 'json': {
      const jsonText = await readFileAsText(file);
      return convertJsonToMarkdown(jsonText);
    }
    case 'docx': {
      const buffer = await readFileAsArrayBuffer(file);
      return await convertDocxToMarkdown(buffer);
    }
    case 'xlsx': {
      const buffer = await readFileAsArrayBuffer(file);
      return convertXlsxToMarkdown(buffer);
    }
    default:
      throw new Error(`Unhandled file extension format: .${ext}`);
  }
}
