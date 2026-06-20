import mammoth from 'mammoth';
import { convertHtmlToMarkdown } from './htmlConverter';

/**
 * Converts a DOCX file's ArrayBuffer into Markdown.
 * Works in both browser and Node.js environments.
 */
export async function convertDocxToMarkdown(arrayBuffer: ArrayBuffer): Promise<string> {
  try {
    const result = await mammoth.convertToHtml({ arrayBuffer });
    const html = result.value; // The generated HTML from mammoth
    
    // Convert HTML to Markdown
    return convertHtmlToMarkdown(html);
  } catch (error: unknown) {
    console.error('DOCX conversion error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to parse DOCX file. Please make sure it is a valid Word document.';
    throw new Error(msg);
  }
}

export default convertDocxToMarkdown;
